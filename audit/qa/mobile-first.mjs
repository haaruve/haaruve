// node audit/qa/mobile-first.mjs -> the 17 December 2026 brief: Let's Fly, clean cuts, four equal tiles, team links, associates.
import { browser, errors, open } from './lib.mjs';
let bad = 0;
const check = (ok, what, got = '') => { console.log(ok ? 'PASS' : 'FAIL', what, got); if (!ok) bad++; };
for (const [w, h, touch] of [[320, 568, true], [390, 844, true], [768, 1024, true], [1440, 900, false]]) {
  const page = await open(w, h, { touch });
  await page.waitForTimeout(1200);
  const fly = page.locator('header a[href="#about"]', { hasText: 'Let’s Fly' });
  const box = await fly.boundingBox();
  // 44px on touch (the tap minimum); a quieter 36px with a mouse (owner, 17 Dec 2026), centred on the page.
  const tall = touch ? 44 : 36;
  check(box && box.y + box.height <= h && box.height >= tall && box.y > h * 0.6 && Math.abs(box.x + box.width / 2 - w / 2) < 1, `${w}: Let’s Fly sits at the bottom centre, ${tall}px tall`, JSON.stringify(box));
  check(await page.evaluate(() => { const v = document.querySelector('header video'); return !!v && !v.paused; }), `${w}: film is playing`);
  const hit = await page.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.closest('a')?.getAttribute('href'), { x: box.x + box.width / 2, y: box.y + box.height / 2 });
  check(hit === '#about', `${w}: a tap on Let’s Fly lands on the link, not the film's tap layer`);
  await fly.click();
  await page.waitForTimeout(900);
  const tap = await page.evaluate(() => ({ top: document.getElementById('about').getBoundingClientRect().top, paused: document.querySelector('header video').paused }));
  check(tap.top <= 8 && tap.top > -8, `${w}: tap goes to the introduction`, JSON.stringify(tap));
  const m = await page.evaluate(() => ({
    intro: document.querySelector('#about p')?.textContent ?? '', sign: [...document.querySelectorAll('#about p')].at(-1)?.textContent ?? '',
    words: document.querySelectorAll('.story-word').length,
    tiles: [...document.querySelectorAll('#horizon a[href^="#explore-"]')].map((a) => `${a.querySelector('h3').textContent}|${a.querySelector('p').textContent}`),
    tileW: [...new Set([...document.querySelectorAll('#horizon a[href^="#explore-"]')].map((a) => Math.round(a.getBoundingClientRect().width)))],
    tileFont: [...new Set([...document.querySelectorAll('#horizon h3')].map((e) => getComputedStyle(e).fontSize))],
    ankith: [...document.querySelectorAll('#team ul li')][0].querySelectorAll('a').length,
    imdb: [...document.querySelectorAll('#team a')].some((a) => /imdb/i.test(a.href)),
    overflow: document.documentElement.scrollWidth - innerWidth,
    snap: getComputedStyle(document.documentElement).scrollSnapType,
  }));
  check(m.intro.startsWith('Born in Bengaluru. Made for a world without limits.') && m.sign === 'Haaruve. I will fly.' && m.words === 0, `${w}: introduction copy, no word-by-word reveal`);
  check(m.tiles.join(';') === 'Films|Docu · Fiction · Originals;Branding|Campaigns · Brand Stories · Socials;AI|Agentic · Automation;Production|Crew · Field · Post', `${w}: four tile headings and lines`, m.tiles.join(';'));
  check(m.tileW.length === 1 && m.tileFont.length === 1, `${w}: four equal tiles, one heading size`, `${m.tileW} ${m.tileFont}`);
  await page.hover('#horizon a[href="#explore-ai"]').catch(() => {});
  check((await page.evaluate(() => new Set([...document.querySelectorAll('#horizon a[href^="#explore-"]')].map((a) => Math.round(a.getBoundingClientRect().width))).size)) === 1, `${w}: hover changes no tile size`);
  check(m.ankith === 2 && !m.imdb, `${w}: Ankith has two links, no IMDb`);
  check(m.overflow <= 0, `${w}: no sideways scroll`, `${m.overflow}`);
  check(m.snap === 'none', `${w}: no scroll snapping`, m.snap);
  // associates: closed by default, chevron opens in flow, other tiles keep their size
  await page.evaluate(() => document.querySelector('#team h2 + *, #team > div h2').scrollIntoView({ behavior: 'instant' }));
  const before = await page.evaluate(() => [...document.querySelectorAll('#team > div:not(#founder-more) li')].map((li) => Math.round(li.querySelector('img,[aria-hidden]').getBoundingClientRect().width)));
  const btns = page.locator('#team > div:not(#founder-more) li button[aria-expanded]');
  check((await btns.count()) === 4 && (await btns.first().getAttribute('aria-expanded')) === 'false', `${w}: four chevrons (Kehaan too), closed`);
  await btns.first().click();
  const after = await page.evaluate(() => ({ open: document.querySelector('#team > div:not(#founder-more) li button').getAttribute('aria-expanded'), shown: !document.getElementById(document.querySelector('#team > div:not(#founder-more) li button').getAttribute('aria-controls')).hidden, w: [...document.querySelectorAll('#team > div:not(#founder-more) li')].map((li) => Math.round(li.querySelector('img,[aria-hidden]').getBoundingClientRect().width)) }));
  check(after.open === 'true' && after.shown && after.w.join() === before.join(), `${w}: chevron opens the details, portraits keep their size`);
  const t = await page.evaluate(() => document.querySelector('#team > div:not(#founder-more) li button').getBoundingClientRect());
  check(t.width >= 44 && t.height >= 44, `${w}: chevron is 44px`);
  await page.context().close();
}
await browser.close();
if (errors.length) { console.log(errors.join('\n')); bad++; }
console.log(bad ? `${bad} FAILED` : 'ALL PASSED');
process.exit(bad ? 1 : 0);
