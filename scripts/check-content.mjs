// Checks the built site (run `npm run build` first): every internal link and image points to a page or file that exists,
// either directly or through public/_redirects, and every #anchor on a page exists on that page.
// It also checks that the ChatGPT buttons and the text to copy carry the same request, in every language.
// Run with `npm run check`. Exits 1 on any broken link, anchor or request that differs.
import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const dist = 'dist';
const redirects = new Set(
  readFileSync('public/_redirects', 'utf8').split('\n').filter((l) => l && !l.startsWith('#')).map((l) => l.split(/\s+/)[0])
);
const files = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); statSync(p).isDirectory() ? walk(p) : p.endsWith('.html') && files.push(p); });
walk(dist);

const exists = (url) => {
  const path = decodeURI(url.split('#')[0].split('?')[0]);
  if (!path || redirects.has(path)) return true;
  const p = join(dist, path);
  return existsSync(p) && (statSync(p).isFile() || existsSync(join(p, 'index.html')));
};

const ids = new Map();
const idsOf = (file) => {
  if (!ids.has(file)) ids.set(file, new Set([...readFileSync(file, 'utf8').matchAll(/\sid="([^"]*)"/g)].map((m) => m[1])));
  return ids.get(file);
};
const anchorMissing = (from, url) => {
  const [path, fragment] = url.split('#');
  const id = decodeURIComponent(fragment ?? '');
  if (!id || id === '_top' || redirects.has(path)) return false;
  const target = path ? join(dist, decodeURI(path.split('?')[0]), 'index.html') : from;
  return existsSync(target) && !idsOf(target).has(id);
};

let broken = 0;
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    if (url.startsWith('//') || url.startsWith('/_astro/') || url.startsWith('/pagefind/')) continue;
    if (!exists(url)) { console.log(`BROKEN ${f}: ${url}`); broken++; }
  }
  for (const [, url] of html.matchAll(/href="((?:\/[^"#]*)?#[^"]*)"/g)) {
    if (url.startsWith('//')) continue;
    if (anchorMissing(f, url)) { console.log(`NO ANCHOR ${f}: ${url}`); broken++; }
  }
}
console.log(`${files.length} pages checked, ${broken} broken links or anchors`);

// The ready-made request stands in three places per language: the home page, the how-to's button and its text to copy.
for (const lang of ['', 'de/', 'es/']) {
  const requestIn = (html) => new URL(html.match(/href="(https:\/\/chatgpt\.com\/\?q=[^"]+)"/)?.[1] ?? 'x:').searchParams.get('q')?.trim();
  const home = requestIn(readFileSync(join(dist, lang, 'index.html'), 'utf8'));
  const button = requestIn(readFileSync(join(dist, lang, 'start/ask-ai/index.html'), 'utf8'));
  const copy = readFileSync(`src/content/docs/${lang}start/ask-ai.mdx`, 'utf8').match(/```text wrap\n(.*)\n```/)?.[1];
  if (!copy || home !== copy || button !== copy) { console.log(`REQUEST DIFFERS /${lang}start/ask-ai/`); broken++; }
}
process.exit(broken ? 1 : 0);
