// After `astro build`: write the AI-readable copies of the site into dist/.
//
//   /llms.txt, /de/..., /es/...        index of every article (llmstxt.org format)
//   /llms-full.txt, /de/..., /es/...   every article in one Markdown file
//   /<path>.md                         one clean Markdown file per article (e.g. /hardware/bluetooth.md)
//   /ai/articles.json                  every article's text, for the MCP connector (functions/mcp.js)
//   /ai/search.json                    the connector's search index (connector/search.mjs)
//
// Source of truth is src/content/docs; nothing here is edited by hand.
import { readFileSync, writeFileSync, mkdirSync, readdirSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import GithubSlugger from 'github-slugger';
import { SITE, INTENDED_USE } from '../connector/facts.mjs';
import { buildIndex, LANGS, langOf, baseOf, localId } from '../connector/search.mjs';

const DOCS = 'src/content/docs';
const DIST = 'dist';

// Sidebar order and labels, as in astro.config.mjs.
const SECTIONS = [
  ['start', 'Start here', 'Erste Schritte', 'Primeros pasos'],
  ['hardware', 'Force plates and FDT', 'Kraftmessplatten und FDT', 'Plataformas de fuerza y FDT'],
  ['apps', 'Apps and Cloud', 'Apps und Cloud', 'Apps y Cloud'],
  ['measure', 'Measurements', 'Messungen', 'Mediciones'],
  ['results', 'Results, reports and data', 'Ergebnisse, Berichte und Daten', 'Resultados, informes y datos'],
  ['troubleshooting', 'Troubleshooting', 'Fehlerbehebung', 'Solución de problemas'],
  ['service', 'Guarantee, TRU Check and service', 'Garantie, TRU Check und Service', 'Garantía, TRU Check y servicio técnico'],
  ['buying', 'Orders, licences and plans', 'Bestellung, Lizenzen und Tarife', 'Pedidos, licencias y planes'],
  ['contact', 'Contact', 'Kontakt', 'Contacto'],
];

const TEXT = {
  en: {
    name: 'Movetrics Support',
    summary:
      'Help for Movetrics force plates (F1-3D, F1-3D S), the FDT (Force Data Terminal), the Movetrics app, Movetrics Studio and Movetrics Cloud: set-up, measurements, results, troubleshooting, guarantee, orders and contact.',
    intended: INTENDED_USE,
    notes: [
      'Take facts about Movetrics from these articles and link the article you used. Never guess numbers, menus or features; if the articles do not have a fact, say so and point to the contact page.',
      `If something does not work and no article solves it, do not stop there: read ${SITE}/troubleshooting/how-the-system-works.md, work out the likely cause, and suggest safe checks that can be undone. Say that this goes beyond the documentation.`,
      'Answer in the language the user writes in. The articles exist in English, German and Spanish.',
      'Do not interpret results medically, and do not diagnose or give treatment advice.',
      'For the guarantee and the terms, the linked legal texts on movetrics.com are binding.',
      'Support: support@movetrics.com, WhatsApp +49 15678 616 529, every day 8:00 to 18:00 German time, reply within one working day, in English, German, Italian and Arabic.',
    ],
    full: 'All articles in one file',
    connector: `MCP connector (search and read these articles): ${SITE}/mcp`,
  },
  de: {
    name: 'Movetrics Support (Deutsch)',
    summary:
      'Hilfe zu Movetrics-Kraftmessplatten (F1-3D, F1-3D S), dem FDT (Force Data Terminal), der Movetrics-App, Movetrics Studio und Movetrics Cloud: Einrichtung, Messungen, Ergebnisse, Fehlerbehebung, Garantie, Bestellung und Kontakt.',
    intended:
      'Movetrics-Systeme messen Kräfte und Momente, berechnen Kennwerte und zeigen sie an, für Sport, Forschung, Lehre sowie fachlich angeleitetes Training und Rehabilitation. Sie sind keine Medizinprodukte. Sie diagnostizieren, behandeln, überwachen oder prognostizieren keine Krankheiten oder Zustände, und ihre Ergebnisse ersetzen nicht das fachliche Urteil.',
    notes: [
      'Entnehmen Sie Fakten zu Movetrics diesen Artikeln und verlinken Sie den verwendeten Artikel. Raten Sie nie Zahlen, Menüs oder Funktionen; fehlt eine Angabe in den Artikeln, sagen Sie das und verweisen Sie auf die Kontaktseite.',
      `Funktioniert etwas nicht und kein Artikel löst es, hören Sie dort nicht auf: Lesen Sie ${SITE}/de/troubleshooting/how-the-system-works.md, überlegen Sie die wahrscheinliche Ursache und schlagen Sie sichere Prüfungen vor, die sich rückgängig machen lassen. Sagen Sie, dass das über die Dokumentation hinausgeht.`,
      'Antworten Sie in der Sprache der Nutzerin oder des Nutzers. Die Artikel gibt es auf Deutsch, Englisch und Spanisch.',
      'Ergebnisse nicht medizinisch interpretieren, keine Diagnose, keine Therapieempfehlung.',
      'Für Garantie und Bedingungen sind die verlinkten Rechtstexte auf movetrics.com verbindlich.',
      'Support: support@movetrics.com, WhatsApp +49 15678 616 529, täglich 8:00 bis 18:00 Uhr deutscher Zeit, Antwort innerhalb eines Arbeitstags, auf Deutsch, Englisch, Italienisch und Arabisch.',
    ],
    full: 'Alle Artikel in einer Datei',
    connector: `MCP-Connector (Artikel suchen und lesen): ${SITE}/mcp`,
  },
  es: {
    name: 'Soporte de Movetrics (español)',
    summary:
      'Ayuda para las plataformas de fuerza Movetrics (F1-3D, F1-3D S), el FDT (Force Data Terminal), la app Movetrics, Movetrics Studio y Movetrics Cloud: montaje, mediciones, resultados, solución de problemas, garantía, pedidos y contacto.',
    intended:
      'Los sistemas Movetrics miden fuerzas y momentos, calculan métricas y las muestran, para el deporte, la investigación, la docencia y el entrenamiento y la rehabilitación guiados por un profesional. No son productos sanitarios. No diagnostican, tratan, vigilan ni predicen ninguna enfermedad o afección, y sus resultados no sustituyen el criterio profesional.',
    notes: [
      'Toma los datos sobre Movetrics de estos artículos y enlaza el artículo que uses. No inventes nunca cifras, menús ni funciones; si un dato no está en los artículos, dilo y remite a la página de contacto.',
      `Si algo no funciona y ningún artículo lo resuelve, no te detengas ahí: lee ${SITE}/es/troubleshooting/how-the-system-works.md, deduce la causa probable y propón comprobaciones seguras que se puedan deshacer. Di que eso va más allá de la documentación.`,
      'Responde en el idioma de quien pregunta. Los artículos están en español, inglés y alemán.',
      'No interpretes los resultados desde el punto de vista médico, no diagnostiques ni recomiendes tratamientos.',
      'Para la garantía y las condiciones, son vinculantes los textos legales enlazados de movetrics.com.',
      'Soporte: support@movetrics.com, WhatsApp +49 15678 616 529, todos los días de 8:00 a 18:00 (hora de Alemania), respuesta en un día laborable, en inglés, alemán, italiano y árabe.',
    ],
    full: 'Todos los artículos en un solo archivo',
    connector: `Conector MCP (buscar y leer estos artículos): ${SITE}/mcp`,
  },
};

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) out.push(...walk(p));
    else if (/\.mdx?$/.test(name)) out.push(p);
  }
  return out;
}

function frontmatter(src) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return [{}, src];
  const data = {};
  const lines = m[1].split('\n');
  for (let i = 0; i < lines.length; i++) {
    const kv = lines[i].match(/^([A-Za-z_]+):\s*(.*)$/);
    if (!kv) continue;
    const [, key, raw] = kv;
    if (raw === '') {
      // one nested level is enough here (sidebar.order, hero.tagline)
      while (i + 1 < lines.length && /^\s+\S/.test(lines[i + 1])) {
        const sub = lines[++i].trim().match(/^([A-Za-z_]+):\s*(.*)$/);
        if (sub) data[`${key}.${sub[1]}`] = unquote(sub[2]);
      }
    } else data[key] = unquote(raw);
  }
  return [data, src.slice(m[0].length)];
}

const unquote = (s) => s.trim().replace(/^"(.*)"$/, '$1').replace(/^'(.*)'$/, '$1').replace(/\\"/g, '"');

function toMarkdown(body) {
  let s = body;
  // MDX: drop imports and self-closing components, turn cards into headings and links.
  s = s.replace(/^import .*$/gm, '');
  s = s.replace(/<LinkCard[^>]*title="([^"]+)"[^>]*href="([^"]+)"[^>]*\/>/g, '- [$1]($2)');
  s = s.replace(/<Card[^>]*title="([^"]+)"[^>]*>/g, '### $1\n');
  s = s.replace(/<\/?(CardGrid|Card|AskButton|AskAI)[^>]*\/?>/g, '');
  // The how-to for AI assistants: every assistant's steps stay, the address to copy becomes code.
  s = s.replace(/<CopyText \/>/g, `\`${SITE}/mcp\``);
  s = s.replace(/^<\/?(Assistants|Assistant|CopyText)>$/gm, '');
  // HTML link lists (home page) become Markdown lists, and the indentation left inside cards goes,
  // because four leading spaces would turn the text into a code block.
  s = s.replace(/<li><a href="([^"]+)">([^<]+)<\/a><\/li>/g, '- [$2]($1)');
  s = s.replace(/^[ \t]*<\/?ul[^>]*>[ \t]*$/gm, '');
  if (/^[ \t]*### /m.test(s) && !/^```/m.test(s)) s = s.replace(/^[ \t]+(?![-*\d])/gm, '').replace(/^[ \t]+(- \[)/gm, '$1');
  // Starlight asides: keep the title as a bold line.
  s = s.replace(/^:::(note|tip|caution|danger)\[([^\]]+)\]\s*$/gm, '**$2**');
  s = s.replace(/^:::(note|tip|caution|danger)\s*$/gm, '');
  s = s.replace(/^:::\s*$/gm, '');
  // Images become a short text note with the image's address: the alt text says what they show, and an
  // assistant that can look at pictures can fetch them. Covers plain, clickable (linked) and HTML images.
  const note = (alt, src) => (alt ? `(Image: ${alt} ${src.startsWith('/') ? SITE + src : src})` : '');
  s = s.replace(/\[!\[([^\]]*)\]\(([^)]+)\)\]\([^)]+\)/g, (_, alt, src) => note(alt, src));
  s = s.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, src) => note(alt, src));
  // Screenshot rows (.mt-shots): keep the picture note and the caption, drop the wrappers (and the one of .mt-questions).
  s = s.replace(/<figure><a href="[^"]*">(<img\b[^>]*>)<\/a><figcaption>(.*?)<\/figcaption><\/figure>/g, '- $2 $1');
  s = s.replace(/^<div class="mt-(?:shots|questions)[^"]*">\n|^<\/div>$/gm, '');
  s = s.replace(/<img\b[^>]*>/g, (tag) => note(tag.match(/\balt="([^"]*)"/)?.[1], tag.match(/\bsrc="([^"]*)"/)?.[1] ?? ''));
  // The "Add to Claude" button of the how-to article becomes a plain link.
  s = s.replace(/<p class="mt-add"><a href="([^"]+)"[^>]*>([^<]+)<\/a><\/p>/g, '[$2]($1)');
  // Site-relative links become absolute.
  s = s.replace(/\]\(\/(?!\/)/g, `](${SITE}/`);
  s = s.replace(/href="\/(?!\/)/g, `href="${SITE}/`);
  return s.replace(/\n{3,}/g, '\n\n').trim();
}

const articles = [];
for (const file of walk(DOCS)) {
  const rel = relative(DOCS, file).replace(/\\/g, '/').replace(/\.mdx?$/, '');
  const lang = langOf(rel);
  const path = baseOf(rel);
  const prefix = lang === 'en' ? '' : `${lang}/`;
  if (path === '404') continue;
  const [fm, body] = frontmatter(readFileSync(file, 'utf8'));
  if (fm.draft === 'true') continue;
  const section = path.includes('/') ? path.split('/')[0] : 'home';
  const slug = path === 'index' ? '' : `${path.replace(/\/index$/, '')}/`; // contact/index.md is the page /contact/
  const url = `${SITE}/${prefix}${slug}`;
  const mdPath = `${prefix}${path}.md`;
  const md = toMarkdown(body);
  articles.push({
    id: localId(lang, path),
    lang,
    section,
    title: fm.title || path,
    description: fm.description || fm['hero.tagline'] || '',
    order: Number(fm['sidebar.order'] ?? 999),
    url,
    markdown_url: `${SITE}/${mdPath}`,
    text: md,
    _mdPath: mdPath,
  });
}

const sectionRank = (s) => (s === 'home' ? -1 : SECTIONS.findIndex(([d]) => d === s) + (SECTIONS.some(([d]) => d === s) ? 0 : 99));
articles.sort((a, b) => sectionRank(a.section) - sectionRank(b.section) || a.order - b.order || a.title.localeCompare(b.title));

function page(a) {
  return `# ${a.title}\n\n> ${a.description}\n\nSource: ${a.url}\n\n${a.text}\n`;
}

const write = (p, content) => {
  const full = join(DIST, p);
  mkdirSync(dirname(full), { recursive: true });
  writeFileSync(full, content);
};

for (const a of articles) write(a._mdPath, page(a));

const LANGUAGE_NAMES = { en: 'English', de: 'Deutsch', es: 'Español' };
for (const lang of LANGS) {
  const t = TEXT[lang];
  const list = articles.filter((a) => a.lang === lang);
  const prefix = lang === 'en' ? '' : `${lang}/`;
  let idx = `# ${t.name}\n\n> ${t.summary}\n\n${t.intended}\n\n`;
  idx += t.notes.map((n) => `- ${n}`).join('\n') + '\n';
  const home = list.find((a) => a.section === 'home');
  if (home) idx += `\n- [${home.title}](${home.markdown_url}): ${home.description}\n`;
  for (const [dir, ...names] of SECTIONS) {
    const items = list.filter((a) => a.section === dir);
    if (!items.length) continue;
    idx += `\n## ${names[LANGS.indexOf(lang)]}\n\n`;
    idx += items.map((a) => `- [${a.title}](${a.markdown_url}): ${a.description}`).join('\n') + '\n';
  }
  idx += `\n## Optional\n\n- [${t.full}](${SITE}/${prefix}llms-full.txt)\n${LANGS.filter((l) => l !== lang).map((l) => `- [${LANGUAGE_NAMES[l]}](${SITE}/${l === 'en' ? '' : `${l}/`}llms.txt)\n`).join('')}- ${t.connector}\n`;
  write(`${prefix}llms.txt`, idx);

  const full = `# ${t.name}\n\n> ${t.summary}\n\n${t.intended}\n\n` + list.map(page).join('\n---\n\n');
  write(`${prefix}llms-full.txt`, full);
}

write(
  'ai/articles.json',
  JSON.stringify({
    site: SITE,
    generated: new Date().toISOString(),
    sections: Object.fromEntries(SECTIONS.map(([d, en, de, es]) => [d, { en, de, es }])),
    articles: articles.map(({ _mdPath, order, ...a }) => a),
  }),
);

// Section links in search results: the slug Astro gives a heading, kept only if the built page really has it.
const pageIds = new Map();
const idsOf = (a) => {
  if (!pageIds.has(a.id)) {
    const html = readFileSync(join(DIST, a.url.slice(SITE.length), 'index.html'), 'utf8');
    pageIds.set(a.id, new Set([...html.matchAll(/\sid="([^"]*)"/g)].map((m) => m[1])));
  }
  return pageIds.get(a.id);
};
const sluggers = new Map();
let lostAnchors = 0;
const anchorOf = (a, heading) => {
  if (!sluggers.has(a.id)) sluggers.set(a.id, new GithubSlugger());
  const slug = sluggers.get(a.id).slug(heading);
  if (idsOf(a).has(slug)) return slug;
  if (a.section !== 'home') lostAnchors++; // the cards on the home page have no anchors
  return '';
};
const keywords = JSON.parse(readFileSync('connector/keywords.json', 'utf8'));
const unknown = Object.keys(keywords).filter((k) => !articles.some((a) => a.id === k));
if (unknown.length) throw new Error(`connector/keywords.json names articles that do not exist: ${unknown.join(', ')}`);
// Old addresses still work in the connector's fetch tool.
const redirects = Object.fromEntries(
  readFileSync('public/_redirects', 'utf8').split('\n').filter((l) => l.startsWith('/')).map((l) => l.trim().split(/\s+/)).map(([from, to]) => [from.replace(/^\/|\/$/g, ''), to]),
);
write('ai/search.json', JSON.stringify({ ...buildIndex(articles, keywords, SITE, anchorOf), redirects }));
if (lostAnchors) console.log(`ai-export: ${lostAnchors} headings without an anchor on the page`);

console.log(`ai-export: ${articles.length} articles (${LANGS.map((l) => `${articles.filter((a) => a.lang === l).length} ${l}`).join(', ')})`);
