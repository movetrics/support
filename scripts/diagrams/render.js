// Render diagram SVGs the way the site shows them: an <img> in the content column,
// framed like `.sl-markdown-content img`. 720 px on the light page, 360 px on the dark page.
// usage: node render.js out_dir file.svg [file.svg ...]
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

(async () => {
  const [outDir, ...files] = process.argv.slice(2);
  fs.mkdirSync(outDir, { recursive: true });
  const browser = await chromium.launch();
  const variants = [
    { w: 720, dpr: 1, bg: '#F5F7F8', tag: '720' },
    { w: 360, dpr: 2, bg: '#0E1728', tag: '360' },
  ];
  const html = path.resolve(outDir, '_frame.html');
  for (const v of variants) {
    const page = await browser.newPage({ viewport: { width: v.w + 32, height: 800 }, deviceScaleFactor: v.dpr });
    for (const file of files) {
      const url = 'file://' + path.resolve(file);
      fs.writeFileSync(html, `<!doctype html><html><body style="margin:0;padding:16px;background:${v.bg}">
        <img id="i" src="${url}" style="display:block;width:${v.w}px;max-width:100%;height:auto;border:1px solid #D6DEE5;border-radius:6px;background:#fff">
        </body></html>`);
      await page.goto('file://' + html);
      await page.waitForFunction(() => { const i = document.getElementById('i'); return i.complete && i.naturalWidth > 0; });
      await page.waitForTimeout(100);
      const name = path.basename(file, '.svg');
      await (await page.$('body')).screenshot({ path: path.join(outDir, `${name}-${v.tag}.png`) });
    }
    await page.close();
  }
  await browser.close();
})();
