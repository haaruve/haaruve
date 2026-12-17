// node audit/qa/states.mjs <label> [libPath] [outDir] -> screenshots of every state the refinement brief lists.
import { mkdir } from 'node:fs/promises';
const lib = await import(process.argv[3] ?? './lib.mjs'); const { browser, open, walk } = lib;
const label = process.argv[2]; const dir = (process.argv[4] ?? new URL(`../screens/${label}/states/`, import.meta.url).pathname); await mkdir(dir, { recursive: true });
const snap = (page, name, opts) => page.screenshot({ path: `${dir}${name}.png`, ...opts });
for (const [tag, w, h, t] of [['phone', 390, 844, true], ['desktop', 1440, 900, false]]) {
  const page = await open(w, h, { touch: t }); await page.waitForTimeout(1500);
  for (const [k, sec] of [['dark', 0.4], ['bright', 4.5]]) { await page.evaluate((s) => { const v = document.querySelector('#home video'); v.pause(); v.currentTime = s; }, sec); await page.waitForTimeout(700); await snap(page, `${tag}-header-${k}`, { clip: { x: 0, y: 0, width: w, height: 110 } }); await snap(page, `${tag}-hero-${k}`); }
  await page.evaluate(() => document.querySelector('#home video').play().catch(() => {}));
  await walk(page);
  const at = async (sel, name, mid = 0.5) => { await page.evaluate(([s, m]) => { const el = document.querySelector(s); scrollTo({ top: el.getBoundingClientRect().top + scrollY - innerHeight * m, behavior: 'instant' }); }, [sel, mid]); await page.waitForTimeout(900); await snap(page, `${tag}-${name}`); };
  await at('#about', 'about', 0.0);
  await at('#about > div:last-child', 'bands', 0.6);
  await at('#horizon', 'horizon', 0.1);
  await at('#work', 'work-ctas', 0.05);
  await at('#reel', 'reel', 0.3);
  await at('#films', 'previous-work', 0.05);
  await at('#team', 'team-collapsed', 0.05);
  const tg = page.locator('#team > ul > li button[aria-expanded]').first(); if (await tg.isVisible().catch(() => false)) { await tg.tap(); await page.waitForTimeout(500); await snap(page, `${tag}-team-expanded`); }
  await at('#contact', 'contact', 0.2);
  await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await page.waitForTimeout(300);
  if (t) { await page.tap('nav button[aria-label="Open menu"]'); await page.waitForTimeout(700); await snap(page, `${tag}-menu`); }
  await page.context().close();
}
await browser.close();
