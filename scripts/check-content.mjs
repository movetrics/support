// Checks the built site (run `npm run build` first): every internal link and image points to a page or file that exists,
// either directly or through public/_redirects. Run with `npm run check`. Exits 1 on any broken link.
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

let broken = 0;
for (const f of files) {
  const html = readFileSync(f, 'utf8');
  for (const [, url] of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)) {
    if (url.startsWith('//') || url.startsWith('/_astro/') || url.startsWith('/pagefind/')) continue;
    if (!exists(url)) { console.log(`BROKEN ${f}: ${url}`); broken++; }
  }
}
console.log(`${files.length} pages checked, ${broken} broken links`);
process.exit(broken ? 1 : 0);
