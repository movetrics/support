// Checks the built site (run `npm run build` first): every internal link and image points to a page or file that exists,
// either directly or through public/_redirects, and every #anchor on a page exists on that page.
// Run with `npm run check`. Exits 1 on any broken link or anchor.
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
process.exit(broken ? 1 : 0);
