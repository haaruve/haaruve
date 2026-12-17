// node audit/qa/transitions-preview.mjs -> audit/transitions/compare-<width>.png: treatments A (cut), B (rounded reveal), C (inset) at the three high-contrast boundaries.
import { browser, open, walk } from './lib.mjs';
import { createRequire } from 'node:module';
const sharp = createRequire(import.meta.url)('/Users/akshay/Documents/Website/node_modules/sharp');
const OUT = new URL('../transitions/', import.meta.url).pathname;
const cases = [['hero to About', '#home + main > :nth-child(1), main > :nth-child(1)'], ['About to Epic worlds', 'main > :nth-child(2)'], ['Epic worlds to Horizon', 'main > :nth-child(3)']];
const css = {
  A: '',
  B: (sel) => `${sel}{position:relative;z-index:2;border-radius:var(--r) var(--r) 0 0;margin-top:calc(var(--r) * -1)!important}`,
  C: (sel) => `${sel}{margin-inline:var(--g);margin-top:var(--g)!important;border-radius:var(--r)}`,
};
for (const [w, h, t] of [[390, 844, true], [1440, 900, false]]) {
  const r = w < 600 ? 14 : 36, g = w < 600 ? 12 : 32;
  const shots = [];
  for (const [label, sel] of cases) {
    for (const k of ['A', 'B', 'C']) {
      const page = await open(w, h, { touch: t }); await page.waitForTimeout(1200); await walk(page);
      await page.addStyleTag({ content: `:root{--r:${r}px;--g:${g}px}` + (k === 'A' ? '' : css[k](sel.split(',').pop().trim())) });
      await page.evaluate((s) => { const el = document.querySelector(s.split(',').pop().trim()); scrollTo({ top: el.getBoundingClientRect().top + scrollY - innerHeight * 0.5, behavior: 'instant' }); }, sel);
      await page.waitForTimeout(1000);
      shots.push({ label: `${label} - ${k}`, buf: await page.screenshot() });
      await page.context().close();
    }
  }
  const cw = Math.round(w < 600 ? 390 : 640), ch = Math.round(cw * h / w);
  const tiles = await Promise.all(shots.map(async (s) => ({ input: await sharp(s.buf).resize({ width: cw }).composite([{ input: Buffer.from(`<svg width="${cw}" height="26"><rect width="${cw}" height="26" fill="#000" fill-opacity=".7"/><text x="8" y="18" font-size="14" font-family="Helvetica" fill="#fff">${s.label}</text></svg>`), top: 0, left: 0 }]).png().toBuffer() })));
  await sharp({ create: { width: cw * 3 + 16, height: ch * 3 + 16, channels: 3, background: '#a00' } }).composite(tiles.map((tl, i) => ({ input: tl.input, left: (i % 3) * (cw + 8), top: Math.floor(i / 3) * (ch + 8) }))).png().toFile(`${OUT}compare-${w}.png`);
}
await browser.close();
