// node audit/qa/edges.mjs -> the colour on each side of every section boundary (mean RGB of a 6px strip), at phone and desktop.
import { browser, open, walk } from './lib.mjs';
import { createRequire } from 'node:module';
const sharp = createRequire(import.meta.url)('/Users/akshay/Documents/Website/node_modules/sharp');
const names = ['hero', 'about', 'epic', 'horizon', 'frame', 'work', 'films', 'team', 'next', 'contact'];
for (const [w, h, t] of [[390, 844, true], [1440, 900, false]]) {
  const page = await open(w, h, { touch: t }); await page.waitForTimeout(1500); await walk(page);
  const { ys, tags } = await page.evaluate(() => { const els = [document.getElementById('home'), ...document.querySelectorAll('main > *')]; return { ys: els.map((e) => Math.round(e.getBoundingClientRect().top + scrollY)), tags: els.map((e) => e.id || e.querySelector('h2')?.textContent.slice(0, 14) || e.tagName) }; });
  const rows = [];
  for (let i = 1; i < ys.length; i++) {
    const y = ys[i];
    await page.evaluate((y) => scrollTo({ top: y - innerHeight / 2, behavior: 'instant' }), y); await page.waitForTimeout(900);
    const buf = await page.screenshot();
    const meta = await sharp(buf).metadata(); const sc = meta.width / w;
    const mid = Math.round(h / 2 * sc);
    const mean = async (top) => { const { channels } = await sharp(await sharp(buf).extract({ left: 0, top, width: meta.width, height: 6 }).toBuffer()).stats(); return channels.slice(0, 3).map((c) => Math.round(c.mean)).join(','); };
    rows.push(`${tags[i - 1]}→${tags[i]}: above rgb(${await mean(mid - 12)})  below rgb(${await mean(mid + 6)})`);
  }
  console.log(`--- ${w}px`); console.log(rows.join('\n'));
  await page.context().close();
}
await browser.close();
