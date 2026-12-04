// Movetrics Support MCP connector: https://support.movetrics.com/mcp
//
// A read-only, public Model Context Protocol server (Streamable HTTP, JSON responses, no sessions, no auth).
// It searches and returns the support articles that scripts/ai-export.mjs writes to /ai/articles.json at build time,
// so the connector always matches the published site. Tools follow the `search` / `fetch` shape that ChatGPT
// connectors expect and that Claude uses as is.

const SERVER = { name: 'movetrics-support', title: 'Movetrics Support', version: '1.0.0' };
const PROTOCOLS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const RATE_LIMIT = 120; // requests per minute per IP and isolate; the content is public, this only stops floods

const INSTRUCTIONS = `You can search and read the Movetrics support site (support.movetrics.com): force plates (F1-3D, F1-3D S), the FDT (Force Data Terminal), the Movetrics app, Movetrics Studio, Movetrics Cloud, measurements, results, troubleshooting, guarantee, orders and contact.
- Use \`search\` with a few English or German keywords (translate the user's question if needed), then \`fetch\` the best article before answering.
- Answer in the user's language, from the article text, and give the article URL.
- If the articles do not answer the question, say so and point to support: support@movetrics.com, WhatsApp +49 15678 616 529, every day 8:00 to 18:00 German time. Do not guess numbers, features or prices.
- Movetrics systems measure forces and moments, calculate metrics and display them. They are not medical devices: do not diagnose, interpret results medically or give treatment advice.
- For the guarantee and the terms, the legal texts on movetrics.com are binding.`;

const TOOLS = [
  {
    name: 'search',
    title: 'Search Movetrics support articles',
    description:
      'Search the Movetrics support articles (English and German). Returns matching articles with id, title, URL and a short snippet. Use English or German keywords, e.g. "bluetooth pairing", "zero plates", "battery charge", "export CSV", "Garantie". Then call fetch with an id to read the article.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'Keywords or a short question.' },
        language: { type: 'string', enum: ['en', 'de'], description: 'Optional: only English (en) or German (de) articles. Omit to search both.' },
      },
      required: ['query'],
    },
    annotations: { readOnlyHint: true, openWorldHint: false, title: 'Search Movetrics support articles' },
  },
  {
    name: 'fetch',
    title: 'Read a Movetrics support article',
    description:
      'Return the full text (Markdown) of one Movetrics support article, by the id from search (e.g. "hardware/bluetooth" or "de/hardware/bluetooth") or by its URL on support.movetrics.com.',
    inputSchema: {
      type: 'object',
      properties: { id: { type: 'string', description: 'Article id from search, or the article URL.' } },
      required: ['id'],
    },
    annotations: { readOnlyHint: true, openWorldHint: false, title: 'Read a Movetrics support article' },
  },
  {
    name: 'list_articles',
    title: 'List all Movetrics support articles',
    description: 'List every support article by section, with id, title and one-line description. Useful to browse what exists.',
    inputSchema: {
      type: 'object',
      properties: { language: { type: 'string', enum: ['en', 'de'], description: 'en (default) or de.' } },
    },
    annotations: { readOnlyHint: true, openWorldHint: false, title: 'List all Movetrics support articles' },
  },
];

const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type, Accept, Authorization, Mcp-Session-Id, Mcp-Protocol-Version, Last-Event-ID',
  'Access-Control-Expose-Headers': 'Mcp-Session-Id, Mcp-Protocol-Version',
  'Access-Control-Max-Age': '86400',
};

let INDEX = null; // cached per isolate
const hits = new Map();

export async function onRequest({ request, env }) {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  if (request.method === 'GET') {
    return new Response(
      'Movetrics Support MCP server. Add this URL as a custom connector in Claude or ChatGPT: https://support.movetrics.com/mcp\nHow to: https://support.movetrics.com/start/ask-ai/\n',
      { status: 405, headers: { ...CORS, Allow: 'POST, OPTIONS', 'Content-Type': 'text/plain; charset=utf-8' } },
    );
  }
  if (request.method !== 'POST') return new Response(null, { status: 405, headers: { ...CORS, Allow: 'POST, GET, OPTIONS' } });

  const ip = request.headers.get('CF-Connecting-IP') || 'unknown';
  const minute = Math.floor(Date.now() / 60000);
  const key = `${ip}:${minute}`;
  const n = (hits.get(key) || 0) + 1;
  hits.set(key, n);
  if (hits.size > 5000) for (const k of hits.keys()) if (!k.endsWith(`:${minute}`)) hits.delete(k);
  if (n > RATE_LIMIT) return json({ jsonrpc: '2.0', id: null, error: { code: -32000, message: 'Too many requests; try again in a minute.' } }, 429);

  let body;
  try {
    body = await request.json();
  } catch {
    return json({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } }, 400);
  }

  const batch = Array.isArray(body);
  const replies = [];
  for (const msg of batch ? body : [body]) {
    const reply = await handle(msg, request, env);
    if (reply) replies.push(reply);
  }
  if (!replies.length) return new Response(null, { status: 202, headers: CORS });
  return json(batch ? replies : replies[0]);
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });
}

async function handle(msg, request, env) {
  if (!msg || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') {
    return msg && 'id' in msg ? { jsonrpc: '2.0', id: msg.id ?? null, error: { code: -32600, message: 'Invalid request' } } : null;
  }
  const isNotification = !('id' in msg);
  const ok = (result) => (isNotification ? null : { jsonrpc: '2.0', id: msg.id, result });
  const fail = (code, message) => (isNotification ? null : { jsonrpc: '2.0', id: msg.id, error: { code, message } });

  switch (msg.method) {
    case 'initialize': {
      const asked = msg.params?.protocolVersion;
      return ok({
        protocolVersion: PROTOCOLS.includes(asked) ? asked : PROTOCOLS[0],
        capabilities: { tools: { listChanged: false } },
        serverInfo: SERVER,
        instructions: INSTRUCTIONS,
      });
    }
    case 'ping':
      return ok({});
    case 'tools/list':
      return ok({ tools: TOOLS });
    case 'tools/call': {
      const name = msg.params?.name;
      const args = msg.params?.arguments || {};
      try {
        const index = await load(request, env);
        if (name === 'search') return ok(result(search(index, String(args.query || ''), args.language)));
        if (name === 'fetch') {
          const doc = fetchDoc(index, String(args.id || ''));
          if (!doc) return ok({ isError: true, content: [{ type: 'text', text: `No article found for "${args.id}". Use search first.` }] });
          return ok(result(doc));
        }
        if (name === 'list_articles') return ok(result(list(index, args.language === 'de' ? 'de' : 'en')));
        return fail(-32602, `Unknown tool: ${name}`);
      } catch (e) {
        return ok({ isError: true, content: [{ type: 'text', text: `The support index could not be loaded: ${e.message}` }] });
      }
    }
    case 'resources/list':
      return ok({ resources: [] });
    case 'prompts/list':
      return ok({ prompts: [] });
    default:
      if (isNotification) return null; // notifications/initialized, notifications/cancelled, ...
      return fail(-32601, `Method not found: ${msg.method}`);
  }
}

function result(obj) {
  return { content: [{ type: 'text', text: JSON.stringify(obj) }], structuredContent: obj };
}

async function load(request, env) {
  if (INDEX) return INDEX;
  const res = await env.ASSETS.fetch(new URL('/ai/articles.json', request.url));
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  for (const a of data.articles) {
    a._title = tokens(a.title);
    a._desc = tokens(a.description);
    a._body = tokens(a.text);
    a._tf = new Map();
    for (const t of a._body) a._tf.set(t, (a._tf.get(t) || 0) + 1);
    a._flat = norm(`${a.title} ${a.description} ${a.text}`);
  }
  data.avgLen = data.articles.reduce((s, a) => s + a._body.length, 0) / data.articles.length;
  INDEX = data;
  return data;
}

const STOP = new Set(
  'the a an and or of to in on for is are be with my how what why when do does can i it this that not from at by as your you was der die das und oder ein eine ist sind wie was warum wann mit von zu im in auf für nicht ich es den dem des bei kann'.split(' '),
);

function norm(s) {
  return s
    .toLowerCase()
    .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
    .normalize('NFKD').replace(/[̀-ͯ]/g, '');
}

function tokens(s) {
  return norm(s).split(/[^a-z0-9]+/).filter((t) => t.length > 1 && !STOP.has(t));
}

function search(index, query, language) {
  const q = [...new Set(tokens(query))];
  if (!q.length) return { results: [] };
  // The connector how-to quotes sample questions in several languages; keep it out of
  // answers unless the user asks about AI assistants or the connector itself.
  const aboutAi = q.some((t) => /^(ai|ki|claude|chatgpt|openai|anthropic|mcp|connector|llms?)$/.test(t));
  const pool = index.articles.filter(
    (a) => (!language || a.lang === language) && (aboutAi || !/(^|\/)start\/ask-ai$/.test(a.id)),
  );
  const N = pool.length;
  const df = new Map(q.map((t) => [t, pool.filter((a) => a._tf.has(t) || a._flat.includes(t)).length]));
  const scored = [];
  for (const a of pool) {
    let score = 0;
    for (const t of q) {
      const idf = Math.log(1 + (N - df.get(t) + 0.5) / (df.get(t) + 0.5));
      const tf = a._tf.get(t) || 0;
      const k = 1.2, b = 0.75;
      score += idf * ((tf * (k + 1)) / (tf + k * (1 - b + (b * a._body.length) / index.avgLen)));
      if (a._title.includes(t)) score += 3 * idf;
      else if (t.length >= 4 && a._title.some((w) => w.includes(t))) score += 2 * idf; // German compounds
      if (a._desc.includes(t)) score += 1.5 * idf;
      if (!tf && t.length >= 4 && a._flat.includes(t)) score += 0.5 * idf;
    }
    if (score > 0) scored.push([score, a]);
  }
  scored.sort((x, y) => y[0] - x[0]);
  // Without a language filter, show each article once (in whichever language matched best).
  const seen = new Set();
  const top = [];
  for (const s of scored) {
    const base = s[1].id.replace(/^de\//, '');
    if (!language && seen.has(base)) continue;
    seen.add(base);
    top.push(s);
    if (top.length === 8) break;
  }
  return {
    results: top.map(([, a]) => ({
      id: a.id,
      title: a.title,
      url: a.url,
      language: a.lang,
      section: index.sections[a.section]?.[a.lang] || a.section,
      text: snippet(a, q),
    })),
  };
}

function snippet(a, q) {
  const plain = a.text.replace(/[#*>`_[\]]/g, '').replace(/\(https?:[^)]+\)/g, '').replace(/\s+/g, ' ');
  const low = norm(plain);
  let at = -1;
  for (const t of q) {
    at = low.indexOf(t);
    if (at >= 0) break;
  }
  if (at < 0) return a.description;
  const start = Math.max(0, at - 80);
  return `${a.description} … ${start > 0 ? '…' : ''}${plain.slice(start, start + 260).trim()}…`;
}

function fetchDoc(index, id) {
  let key = id.trim();
  const m = key.match(/^https?:\/\/[^/]+\/(.*)$/);
  if (m) key = m[1];
  key = key.replace(/\.md$/, '').replace(/^\/+|\/+$/g, '') || 'index';
  if (key === 'de') key = 'de/index';
  const a = index.articles.find((x) => x.id === key);
  if (!a) return null;
  const other = index.articles.find((x) => x.lang !== a.lang && x.id.replace(/^de\//, '') === a.id.replace(/^de\//, ''));
  return {
    id: a.id,
    title: a.title,
    url: a.url,
    text: `# ${a.title}\n\n${a.description}\n\n${a.text}`,
    metadata: { language: a.lang, section: index.sections[a.section]?.[a.lang] || a.section, markdown_url: a.markdown_url, ...(other ? { other_language_id: other.id } : {}) },
  };
}

function list(index, lang) {
  const out = {};
  for (const a of index.articles.filter((x) => x.lang === lang)) {
    const s = index.sections[a.section]?.[lang] || (lang === 'de' ? 'Start' : 'Home');
    (out[s] ||= []).push({ id: a.id, title: a.title, description: a.description });
  }
  return { language: lang, sections: out };
}
