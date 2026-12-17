// BROWSER=webkit node audit/qa/devices.mjs (iPhones, iPad) | CHANNEL=chrome node audit/qa/devices.mjs (Androids)
// Real phone profiles, the whole journey by touch: film plays, Let's Fly, menu, founders, Horizon tile, Previous work, contact.
import { mkdir } from 'node:fs/promises';
import { browser, devices, engine, errors, open, walk } from './lib.mjs';
const dir = new URL('../screens/devices/', import.meta.url).pathname; await mkdir(dir, { recursive: true });
const list = ['iPhone SE (3rd gen)', 'iPhone 13 Mini', 'iPhone 15', 'iPhone 16 Pro Max', 'iPad Mini', 'Galaxy S8', 'Pixel 7', 'Galaxy S24'].filter((d) => devices[d].defaultBrowserType === engine);
let fails = 0; const ok = (c, msg) => { if (!c) fails++; console.log(`${c ? 'PASS' : 'FAIL'} ${msg}`); };
for (const d of list) {
  const { width: w, height: h } = devices[d].viewport; const tag = d.replace(/\W+/g, '-');
  const page = await open(w, h, { device: d }); await page.waitForTimeout(2500);
  const hero = await page.evaluate(() => { const v = document.querySelector('#home video'); return { playing: !v.paused && v.currentTime > 0.3, src: v.currentSrc.split('/').pop(), cue: document.querySelector('#home a[href="#about"]:not(.sr-only)').getBoundingClientRect().bottom <= innerHeight }; });
  ok(hero.playing && hero.cue, `${d} ${w}x${h}: film plays on its own (${hero.src}), Let's Fly on screen`);
  await page.screenshot({ path: `${dir}${tag}-1-first.png` });
  await page.tap('#home a[href="#about"]:not(.sr-only)'); await page.waitForTimeout(1500);
  ok(await page.evaluate(() => Math.abs(document.getElementById('about').getBoundingClientRect().top) < 80), `${d}: Let's Fly lands on About`);
  await page.screenshot({ path: `${dir}${tag}-2-about.png` });
  if (w < 768) { await page.tap('nav button[aria-label="Open menu"]'); await page.waitForTimeout(900); const m = await page.evaluate(() => [...document.querySelectorAll('a[href="#team"]')].filter((a) => a.getBoundingClientRect().height > 30).length); ok(m > 0, `${d}: menu opens`); await page.screenshot({ path: `${dir}${tag}-3-menu.png` }); await page.tap('nav button[aria-label="Close menu"]').catch(() => page.keyboard.press('Escape')); await page.waitForTimeout(500); }
  await walk(page);
  await page.evaluate(() => scrollTo({ top: document.getElementById('team').getBoundingClientRect().top + scrollY, behavior: 'instant' })); await page.waitForTimeout(700);
  const rows = await page.evaluate(() => new Set([...document.querySelectorAll('#team > ul > li')].map((l) => Math.round(l.offsetTop))).size);
  ok(rows === 1, `${d}: three founders side by side`);
  if (w < 768) { await page.locator('#team > ul > li > button').nth(0).tap(); await page.waitForTimeout(700); ok(await page.evaluate(() => document.getElementById('founder-more').offsetHeight > 100), `${d}: tapping a founder opens the panel`); }
  await page.screenshot({ path: `${dir}${tag}-4-team.png` });
  await page.evaluate(() => scrollTo({ top: document.getElementById('horizon').getBoundingClientRect().top + scrollY, behavior: 'instant' })); await page.waitForTimeout(500);
  await page.locator('#horizon a[href^="#explore-"]').first().tap(); await page.waitForTimeout(900);
  ok(await page.evaluate(() => !!document.querySelector('[role=dialog][open], dialog[open], [aria-modal=true]')), `${d}: Horizon tile opens full screen`);
  await page.screenshot({ path: `${dir}${tag}-5-horizon.png` });
  await page.goBack(); await page.waitForTimeout(700);
  ok(await page.evaluate(() => !document.querySelector('dialog[open], [aria-modal=true]')), `${d}: Back closes it`);
  ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${d}: no sideways scroll`);
  await page.evaluate(() => scrollTo({ top: document.getElementById('contact').getBoundingClientRect().top + scrollY, behavior: 'instant' })); await page.waitForTimeout(600);
  await page.screenshot({ path: `${dir}${tag}-6-contact.png` });
  await page.context().close();
}
ok(errors.length === 0, `no page errors ${errors.slice(0, 3).join(' | ')}`);
console.log(fails ? `${fails} FAILED` : 'DEVICES ALL PASSED');
await browser.close();
