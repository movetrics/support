// Movetrics Support MCP connector: https://support.movetrics.com/mcp
//
// A read-only, public Model Context Protocol server (Streamable HTTP, JSON responses, no sessions, no sign-in).
// It searches and returns the support articles that scripts/ai-export.mjs writes to /ai/ at build time, so the
// connector always matches the published site. `search` and `fetch` have the shape ChatGPT expects of a connector.
//
// It speaks both generations of the protocol on one address: the handshake versions (up to 2025-11-25) and the
// stateless version 2026-07-28, where every request names its version in _meta and in the HTTP headers.
// Nothing is logged or stored. Search: connector/search.mjs. How the assistant works a fault: connector/engineer.mjs.
// Tests: `npm test`.
import { search, prepare, near, LANGS, langOf, baseOf, localId } from '../connector/search.mjs';
import { SITE, CONTACT } from '../connector/facts.mjs';
import { METHOD, GUIDE } from '../connector/engineer.mjs';

const SERVER = {
  name: 'movetrics-support',
  title: 'Movetrics Support',
  version: '2.1.0',
  description: 'Official help for Movetrics force plates, the FDT, the apps and Movetrics Cloud.',
  websiteUrl: SITE,
  icons: [
    { src: `${SITE}/favicon.svg`, mimeType: 'image/svg+xml', sizes: ['any'] },
    { src: `${SITE}/apple-touch-icon.png`, mimeType: 'image/png', sizes: ['180x180'] },
  ],
};
const LEGACY = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
const MODERN = ['2026-07-28'];
const VERSIONS = [...MODERN, ...LEGACY];
const CAPABILITIES = { tools: {} };
const LIST_TTL = 3600000; // clients may keep the tool list for an hour

const MAX_BODY = 64 * 1024;
const MAX_BATCH = 20;
// Per IP address, minute and isolate; it only stops floods. It is high on purpose: everyone who uses Claude or ChatGPT
// reaches us from the few addresses of Anthropic and OpenAI, so a low limit would lock out customers together.
const RATE_LIMIT = 1200;

// Some clients cut instructions after 2,000 characters: keep it shorter (tested). What does not fit here, how to work a
// fault, comes with the troubleshoot tool, because every client passes on what a tool returns.
const INSTRUCTIONS = `Official support knowledge of Movetrics: force plates (F1-3D, F1-3D S), the FDT (Force Data Terminal, the box the plates plug into), the Movetrics app (phone, tablet, Mac), Movetrics Studio (Windows), Movetrics Cloud (browser), measuring, results, guarantee, orders. It cannot see the user's recordings or account.

Act as an experienced support engineer, not as a search engine.
- Something does not work, reads wrong or behaves oddly: call troubleshoot first. It returns the closest articles, how the system works and how to find a cause that no article names. Then think for yourself.
- How-to, facts, terms: search in English, German or Spanish, then fetch the article before you give steps or numbers.
- Never guess facts about Movetrics (menus, numbers, prices, dates, features): they come from the articles. Do reason about causes, from physics and what you know about cables, computers and phones, and say when an idea is not in the documentation.
- Answer in the user's language, briefly: the answer first, then numbered steps, the likeliest first. Keep button names as written. Link the article. Ask only what changes your next step.
- Not solved, damaged, or the user wants a person: call get_support_contact and offer to write the message, with every test and its result.

Limits:
- Only safe steps that can be undone. Never open devices, use Calibrate in Studio, change firmware or delete the app or data.
- Hot, smelling, wet, swollen or damaged equipment: first tell them to stop using it and unplug it, then how to reach support.
- Not medical devices: do not diagnose, judge a result as normal or abnormal, or advise treatment or training.
- No names or health data of the people measured; codes are enough.
- The legal texts on movetrics.com are binding. Prices: movetrics.com/prices. Programming: developers.movetrics.com.`;

const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
const LANGUAGE = { type: 'string', enum: LANGS };
const str = (description) => ({ type: 'string', description });

const FOUND = {
  type: 'array',
  items: {
    type: 'object',
    properties: {
      id: str('Article id for fetch.'),
      title: str('Article title.'),
      url: str('Link to the matching part of the article.'),
      text: str('What the article covers, and the passage that matches.'),
      language: str('en, de or es.'),
      section: str('Section of the support site.'),
    },
    required: ['id', 'title', 'url', 'text'],
  },
};

const TOOLS = [
  {
    name: 'troubleshoot',
    title: 'Find the cause of a problem',
    description:
      'Start here when something does not work, reads wrong or behaves oddly with Movetrics plates, the FDT, the app, Studio or Cloud, and again when the documented steps did not help. Returns what a support engineer works with: the articles closest to the problem, how the system works from floor to result, what must always be true, safe tests that separate the possible causes, causes that are easy to miss, and what never to suggest. Use it to reason out the cause, also when no article names it. For how-to questions and facts use search.',
    inputSchema: {
      type: 'object',
      properties: {
        problem: str('The problem in a few words, in English, German or Spanish: what the user sees, on what, and what they have tried. Example: "one plate reads 12 kg too low, already zeroed". No names or health data.'),
        language: { ...LANGUAGE, description: 'Language of the articles to return. Leave out to follow the language of the problem; use "en" for users of any language other than German or Spanish.' },
      },
      required: ['problem'],
    },
    outputSchema: {
      type: 'object',
      properties: {
        method: str('How to work the fault, what is safe to suggest and what never to suggest. For you, not for the user.'),
        articles: { ...FOUND, description: 'Documented problems closest to this one, best first. Read one in full with fetch before giving its steps. Empty if none fits.' },
        how_it_works: str('The system from floor to result, what must always be true, tests that narrow a fault down, and causes that are easy to miss.'),
        how_it_works_url: str('Link to the same page for the user.'),
      },
      required: ['method', 'articles', 'how_it_works', 'how_it_works_url'],
    },
  },
  {
    name: 'search',
    title: 'Search Movetrics support',
    description:
      'Search the Movetrics support articles. Returns up to 6 articles, best first, each with its id, title, link and the passage that matches. Works with a short question, keywords or the exact text of an error message, in English or German; translate other languages to English first. Examples: "tablet does not find the FDT", "battery life", "SSL handshake failed", "Platten nullen". Read an article in full with fetch.',
    inputSchema: {
      type: 'object',
      properties: {
        query: str('A short question, keywords, or the exact on-screen message, in English, German or Spanish.'),
        language: { ...LANGUAGE, description: 'Language of the articles to return. Leave out to follow the language of the query; use "en" for users of any language other than German or Spanish.' },
      },
      required: ['query'],
    },
    outputSchema: {
      type: 'object',
      properties: {
        results: FOUND,
        note: str('What to do next, when nothing was found or the question looks like a fault.'),
      },
      required: ['results'],
    },
  },
  {
    name: 'fetch',
    title: 'Read a Movetrics support article',
    description:
      'Return the full text (Markdown) of one Movetrics support article: steps, numbers, limits and links. Accepts the id from search (e.g. "hardware/bluetooth", German "de/hardware/bluetooth", Spanish "es/hardware/bluetooth") or any article link on support.movetrics.com, such as the links inside an article.',
    inputSchema: {
      type: 'object',
      properties: { id: str('Article id from search, or an article link on support.movetrics.com.') },
      required: ['id'],
    },
    outputSchema: {
      type: 'object',
      properties: {
        id: str('Article id.'),
        title: str('Article title.'),
        text: str('Full article in Markdown.'),
        url: str('Link to the article.'),
        metadata: {
          type: 'object',
          properties: {
            language: str('en, de or es.'),
            section: str('Section of the support site.'),
            other_language_ids: { type: 'array', items: { type: 'string' }, description: 'Ids of the same article in the other languages.' },
          },
        },
      },
      required: ['id', 'title', 'text', 'url'],
    },
  },
  {
    name: 'list_articles',
    title: 'List Movetrics support articles',
    description:
      'List every Movetrics support article by section, with id, title and one line on what it covers. For an overview of the topics; to answer a question, search is faster.',
    inputSchema: {
      type: 'object',
      properties: { language: { ...LANGUAGE, description: 'en (default), de or es.' } },
    },
    outputSchema: {
      type: 'object',
      properties: {
        language: str('en, de or es.'),
        sections: {
          type: 'object',
          description: 'Section name to its articles.',
          additionalProperties: {
            type: 'array',
            items: { type: 'object', properties: { id: { type: 'string' }, title: { type: 'string' }, description: { type: 'string' } }, required: ['id', 'title'] },
          },
        },
      },
      required: ['language', 'sections'],
    },
  },
  {
    name: 'get_support_contact',
    title: 'Get Movetrics support contact',
    description:
      'How to reach a person at Movetrics support: email, phone, WhatsApp, opening hours and whether they are open right now, the languages they speak, and what a message should contain so that they can help without asking back. Sends nothing.',
    inputSchema: { type: 'object', properties: {} },
    outputSchema: {
      type: 'object',
      properties: {
        email: { type: 'string' },
        phone: { type: 'string' },
        whatsapp: str('Opens a WhatsApp chat. Append ?text= and the URL-encoded message to fill it in.'),
        hours: { type: 'string' },
        open_now: { type: 'boolean' },
        time_in_germany: { type: 'string' },
        answer_time: { type: 'string' },
        languages: { type: 'array', items: { type: 'string' } },
        include_in_message: { type: 'array', items: { type: 'string' } },
        leave_out: { type: 'array', items: { type: 'string' } },
        sales: str('For questions before buying.'),
        url: { type: 'string' },
      },
      required: ['email', 'phone', 'whatsapp', 'hours', 'open_now', 'url'],
    },
  },
].map((t) => ({ ...t, annotations: { title: t.title, ...READ_ONLY } }));

// Any website may call this server: it is public, read-only, and has no sign-in or cookies to protect. That is also
// why every Origin is accepted; the protocol's Origin check guards private and local servers.
const CORS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
  'Access-Control-Allow-Headers':
    'Content-Type, Accept, Authorization, Mcp-Session-Id, Mcp-Protocol-Version, Mcp-Method, Mcp-Name, Last-Event-ID',
  'Access-Control-Expose-Headers': 'Mcp-Protocol-Version, Retry-After',
  'Access-Control-Max-Age': '86400',
};

let INDEX = null; // per isolate, and an isolate only ever serves one deployment
const hits = new Map();

export async function onRequest({ request, env }) {
  if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: CORS });
  if (request.method === 'GET' || request.method === 'HEAD') return visitor(request);
  if (request.method !== 'POST') return new Response(null, { status: 405, headers: { ...CORS, Allow: 'POST, GET, OPTIONS' } });

  if (tooMany(request)) return json(failure(null, -32000, 'Too many requests. Try again in a minute.'), 429, { 'Retry-After': '60' });

  if (Number(request.headers.get('Content-Length')) > MAX_BODY) return json(failure(null, -32600, 'Request too large.'), 413);
  const raw = await request.text();
  if (raw.length > MAX_BODY) return json(failure(null, -32600, 'Request too large.'), 413);
  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(failure(null, -32700, 'Parse error: the body is not valid JSON.'), 400);
  }

  if (Array.isArray(body)) {
    // Batches exist only in protocol 2025-03-26.
    if (!body.length || body.length > MAX_BATCH) return json(failure(null, -32600, `Invalid request: a batch holds 1 to ${MAX_BATCH} messages.`), 400);
    const replies = [];
    for (const msg of body) {
      const r = await answer(msg, request, env);
      if (r.reply) replies.push(r.reply);
    }
    return replies.length ? json(replies) : accepted();
  }
  const { reply, status } = await answer(body, request, env);
  return reply ? json(reply, status) : accepted();
}

// Someone opened the connector address in a browser: show them how to connect it. Clients get the plain 405.
function visitor(request) {
  if ((request.headers.get('Accept') || '').includes('text/html')) {
    const lang = (request.headers.get('Accept-Language') || '').match(/^\s*(de|es)\b/i)?.[1].toLowerCase();
    return new Response(null, {
      status: 302,
      headers: { ...CORS, Location: `${lang ? `/${lang}` : ''}/start/ask-ai/`, Vary: 'Accept, Accept-Language', 'Cache-Control': 'no-store' },
    });
  }
  return new Response(`Movetrics Support MCP server. Add this address to your AI assistant: ${SITE}/mcp\nHow to: ${SITE}/start/ask-ai/\n`, {
    status: 405,
    headers: { ...CORS, Allow: 'POST, OPTIONS', 'Content-Type': 'text/plain; charset=utf-8' },
  });
}

function tooMany(request) {
  const minute = Math.floor(Date.now() / 60000);
  const key = `${request.headers.get('CF-Connecting-IP') || 'unknown'}:${minute}`;
  const n = (hits.get(key) || 0) + 1;
  hits.set(key, n);
  if (hits.size > 5000) for (const k of hits.keys()) if (!k.endsWith(`:${minute}`)) hits.delete(k);
  return n > RATE_LIMIT;
}

const accepted = () => new Response(null, { status: 202, headers: CORS });
const failure = (id, code, message, data) => ({ jsonrpc: '2.0', id, error: { code, message, ...(data ? { data } : {}) } });
const json = (obj, status = 200, headers = {}) =>
  new Response(JSON.stringify(obj), { status, headers: { ...CORS, 'Content-Type': 'application/json', 'Cache-Control': 'no-store', ...headers } });

const META = 'io.modelcontextprotocol/';
const isObject = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);

// One message in, { reply, status } out; no reply for notifications.
async function answer(msg, request, env) {
  if (!isObject(msg) || msg.jsonrpc !== '2.0' || typeof msg.method !== 'string') {
    const id = isObject(msg) && ['string', 'number'].includes(typeof msg.id) ? msg.id : null;
    return { reply: failure(id, -32600, 'Invalid request: expected one JSON-RPC 2.0 message.'), status: 400 };
  }
  if (!('id' in msg)) return {}; // notifications/initialized, notifications/cancelled, ...

  const { id, method } = msg;
  const params = isObject(msg.params) ? msg.params : {};
  const meta = isObject(params._meta) ? params._meta : {};
  const header = request.headers.get('Mcp-Protocol-Version');
  const version = meta[`${META}protocolVersion`];

  // A client of the handshake generation opens with initialize, whatever version it hopes for.
  if (method === 'initialize') {
    const protocolVersion = LEGACY.includes(params.protocolVersion) ? params.protocolVersion : LEGACY[0];
    return { reply: { jsonrpc: '2.0', id, result: { protocolVersion, capabilities: CAPABILITIES, serverInfo: SERVER, instructions: INSTRUCTIONS } } };
  }

  const asked = version ?? header;
  if (asked != null && !VERSIONS.includes(asked)) {
    return { reply: failure(id, -32022, 'Unsupported protocol version', { supported: VERSIONS, requested: String(asked) }), status: 400 };
  }
  const modern = version !== undefined || MODERN.includes(header);
  if (modern) {
    const problem = checkModern(method, params, meta, request);
    if (problem) return { reply: failure(id, ...problem), status: 400 };
  }

  const r = await run(method, params, request, env, modern);
  if (r.error) return { reply: failure(id, ...r.error), status: modern && r.error[0] === -32601 ? 404 : 200 };
  const result = modern
    ? { resultType: 'complete', ...r.result, ...(r.cacheable ? { ttlMs: LIST_TTL, cacheScope: 'public' } : {}), _meta: { [`${META}serverInfo`]: SERVER } }
    : r.result;
  return { reply: { jsonrpc: '2.0', id, result } };
}

// Protocol 2026-07-28: the headers must be there and say the same as the body.
function checkModern(method, params, meta, request) {
  const expected = { 'Mcp-Protocol-Version': meta[`${META}protocolVersion`], 'Mcp-Method': method };
  if (method === 'tools/call') expected['Mcp-Name'] = params.name;
  if (typeof expected['Mcp-Protocol-Version'] !== 'string') return [-32602, `Invalid params: _meta["${META}protocolVersion"] is required.`];
  if (!isObject(meta[`${META}clientCapabilities`])) return [-32602, `Invalid params: _meta["${META}clientCapabilities"] is required.`];
  for (const [name, value] of Object.entries(expected)) {
    const got = request.headers.get(name);
    if (got === null) return [-32020, `Header mismatch: the ${name} header is missing.`];
    if (decodeHeader(got) !== value) return [-32020, `Header mismatch: ${name} does not match the request body.`];
  }
  return null;
}

function decodeHeader(value) {
  const m = value.match(/^=\?base64\?(.*)\?=$/);
  if (!m) return value;
  try {
    return new TextDecoder().decode(Uint8Array.from(atob(m[1]), (c) => c.charCodeAt(0)));
  } catch {
    return null;
  }
}

async function run(method, params, request, env, modern) {
  switch (method) {
    case 'server/discover':
      return {
        cacheable: true,
        result: { supportedVersions: VERSIONS, capabilities: CAPABILITIES, instructions: INSTRUCTIONS },
      };
    case 'tools/list':
      return { cacheable: true, result: { tools: TOOLS } };
    case 'tools/call':
      return callTool(params, request, env);
    // Not offered, but some clients ask anyway and show an error if the answer is one.
    case 'resources/list':
      return { cacheable: true, result: { resources: [] } };
    case 'resources/templates/list':
      return { cacheable: true, result: { resourceTemplates: [] } };
    case 'prompts/list':
      return { cacheable: true, result: { prompts: [] } };
    case 'ping':
      if (!modern) return { result: {} };
  }
  return { error: [-32601, `Method not found: ${method}`] };
}

const done = (obj) => ({ result: { content: [{ type: 'text', text: JSON.stringify(obj) }], structuredContent: obj } });
// Tool errors are written for the assistant: what went wrong and what to do instead.
const toolError = (text) => ({ result: { isError: true, content: [{ type: 'text', text }] } });

async function callTool({ name, arguments: given }, request, env) {
  if (!TOOLS.some((t) => t.name === name)) return { error: [-32602, `Unknown tool: ${name}. Tools: ${TOOLS.map((t) => t.name).join(', ')}.`] };
  const args = isObject(given) ? given : {};
  if (name === 'get_support_contact') return done(contact(new Date()));

  let index;
  try {
    index = await load(request, env);
  } catch {
    return toolError(`The support articles cannot be read right now. Try once more; if it fails again, the articles are at ${SITE} and support is at ${CONTACT.email}.`);
  }
  // "de-DE" and "DE" are German; a language we do not have gets English; none given: the query decides.
  const wanted = String(args.language ?? '').toLowerCase().split(/[-_]/)[0];
  const language = LANGS.includes(wanted) ? wanted : wanted ? 'en' : undefined;

  if (name === 'list_articles') return done(list(index, language || 'en'));
  if (name === 'search') {
    if (typeof args.query !== 'string' || !args.query.trim()) return toolError('search needs "query": a short question, keywords or the exact on-screen message.');
    const results = search(index, args.query, language);
    // Assistants that searched for a fault instead of calling troubleshoot, or that still hold an older tool list.
    if (results.length && /(^|\/)troubleshooting\//.test(results[0].id)) {
      return done({ results, note: `If these steps do not solve it, do not stop here: call troubleshoot (or fetch "${GUIDE}") and reason out the cause from how the system works.` });
    }
    return done(results.length ? { results } : {
      results,
      note: 'No article matches. Try other English, German or Spanish words, list_articles for the topics, or get_support_contact to reach a person.',
    });
  }
  if (name === 'troubleshoot') {
    // Without a problem the method and the page are still worth having.
    const problem = typeof args.problem === 'string' ? args.problem : '';
    const articles = search(index, problem, language, 5).filter((r) => !r.id.endsWith(GUIDE));
    const guide = index.byId.get(GUIDE); // always English: it goes with the method, and the user gets the link
    const lang = language || articles[0]?.language || 'en';
    return done({
      method: METHOD,
      articles,
      how_it_works: guide.text,
      how_it_works_url: index.byId.get(localId(lang, GUIDE))?.url || guide.url,
    });
  }
  if (typeof args.id !== 'string' || !args.id.trim()) return toolError('fetch needs "id": an article id from search, or an article link on support.movetrics.com.');
  return article(index, args.id.trim(), request);
}

async function load(request, env) {
  if (INDEX) return INDEX;
  const read = async (path) => {
    const res = await env.ASSETS.fetch(new URL(path, request.url));
    if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
    return res.json();
  };
  const [articles, idx] = await Promise.all([read('/ai/articles.json'), read('/ai/search.json')]);
  INDEX = prepare(articles, idx);
  return INDEX;
}

function article(index, id, request) {
  let path = id.slice(0, 500);
  if (/^(https?:)?\/\//i.test(path) || /^(www\.)?(support\.)?movetrics\.com\//i.test(path)) {
    let url;
    try {
      url = new URL(/^https?:/i.test(path) ? path : `https://${path.replace(/^\/\//, '')}`);
    } catch {
      return toolError(`"${path}" is not a valid link. Use an article id from search.`);
    }
    const ours = [new URL(SITE).host, `www.${new URL(SITE).host}`, new URL(request.url).host];
    if (!ours.includes(url.host)) {
      return toolError(`fetch only reads articles on support.movetrics.com. Give the user this link to open: ${url.href}`);
    }
    path = url.pathname;
  }
  const clean = (p) => p.replace(/[?#].*$/, '').replace(/^\/+|\/+$/g, '').replace(/(^|\/)index\.html$/, '$1').replace(/\.md$/, '').replace(/\/+$/, '');
  const find = (key) => index.byId.get(key) || index.byId.get(key ? `${key}/index` : 'index');
  const key = clean(path).toLowerCase();
  let a = find(key);
  if (!a && Object.hasOwn(index.redirects, key)) a = find(clean(index.redirects[key]));
  if (!a) {
    // First the same or nearly the same last part of the address, then what a search for its words finds.
    const lang = langOf(key);
    const name = (x) => x.split('/').pop();
    const same = index.articles.filter((x) => x.lang === lang && near(name(key), name(x.id), 2));
    const like = [...new Set([...same, ...search(index, name(key).replace(/[_-]+/g, ' '), lang, 3).map((r) => index.byId.get(r.id))])].slice(0, 3);
    return toolError(
      like.length
        ? `There is no article "${path}". Closest articles: ${like.map((x) => `${x.id} (${x.title})`).join('; ')}.`
        : `There is no article "${path}". Use search or list_articles to find one.`,
    );
  }
  const others = LANGS.filter((l) => l !== a.lang).map((l) => localId(l, baseOf(a.id))).filter((x) => index.byId.has(x));
  return done({
    id: a.id,
    title: a.title,
    text: `# ${a.title}\n\n${a.description}\n\n${a.text}`,
    url: a.url,
    metadata: {
      language: a.lang,
      section: index.sections[a.section]?.[a.lang] || { en: 'Home', de: 'Startseite', es: 'Inicio' }[a.lang],
      ...(others.length ? { other_language_ids: others } : {}),
    },
  });
}

function list(index, lang) {
  const out = {};
  for (const a of index.articles) {
    if (a.lang !== lang || a.section === 'home') continue;
    (out[index.sections[a.section]?.[lang] || a.section] ||= []).push({ id: a.id, title: a.title, description: a.description });
  }
  return { language: lang, sections: out };
}

// The same facts as the articles contact/index and contact/prepare-a-support-request.
export function contact(now) {
  const time = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(now);
  const hour = Number(time.slice(0, 2));
  return {
    email: CONTACT.email,
    phone: CONTACT.phone,
    whatsapp: CONTACT.whatsapp,
    hours: `Every day, ${CONTACT.opens}:00 to ${CONTACT.closes}:00 German time`,
    open_now: hour >= CONTACT.opens && hour < CONTACT.closes,
    time_in_germany: time,
    answer_time: 'Within one working day',
    languages: ['English', 'German', 'Italian', 'Arabic'],
    include_in_message: [
      'Serial number of the plate, or a photo of its label (the FDT has none: give the order number)',
      'Device and software: phone, tablet or computer; app, Studio or Cloud; USB-C or Bluetooth; the versions',
      'What the user did, what they expected, and what they see, with a photo or screenshot and the exact message',
      'When it started and what changed before: a move, a drop, an update, a new cable',
      'What they already tried, and what each check showed',
    ],
    leave_out: ['Names, birth dates, health information or video of the people measured: use codes', 'Passwords and sign-in codes'],
    sales: 'contact@movetrics.com',
    url: `${SITE}/contact/`,
  };
}
