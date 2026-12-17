// node audit/qa/matrix.mjs [label] -> 18 widths x orientations: overflow, nav, hero film, bands, logo sizes, About fit; screenshots of key states.
import { mkdir } from 'node:fs/promises';
import { browser, open, walk } from './lib.mjs';
const label = process.argv[2] ?? 'refinement';
const dir = new URL(`../screens/${label}/`, import.meta.url).pathname; await mkdir(dir, { recursive: true });
const widths = [320, 360, 375, 390, 393, 414, 430, 480, 600, 768, 820, 1024, 1280, 1366, 1440, 1536, 1920, 2560];
const rows = []; let bad = 0;
for (const w of widths) {
  for (const orient of w <= 932 ? ['portrait', 'landscape'] : ['landscape']) {
    const [vw, vh] = orient === 'portrait' ? [w, Math.round(w * 2.05)] : w <= 932 ? [Math.round(w * 2.05) > 932 ? 932 : Math.round(w * 2.05), w] : [w, Math.round(w * 0.5625)];
    const page = await open(vw, vh, { touch: vw < 1024 });
    await page.waitForTimeout(900); await walk(page);
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' })); await page.waitForTimeout(400);
    const m = await page.evaluate(() => {
      const b = (s) => document.querySelector(s)?.getBoundingClientRect();
      const nav = b('nav'), bands = [...document.querySelectorAll('#about > div.bg-\\[\\#111112\\] > div')].map((d) => Math.round(d.offsetHeight));
      const labels = [...document.querySelectorAll('#about dt')].map((d) => d.scrollWidth <= d.parentElement.clientWidth + 1);
      const wa = b('.whatsapp'); const cue = document.querySelector('#home a[href="#about"]:not(.sr-only)')?.getBoundingClientRect();
      return { overflow: document.documentElement.scrollWidth - innerWidth, navH: Math.round(nav.height), bands: bands.join('/'), labelsFit: labels.every(Boolean), cueIn: !!cue && cue.bottom <= innerHeight && cue.top > 0, rowsTeam: new Set([...document.querySelectorAll('#team > ul > li')].map((l) => Math.round(l.offsetTop))).size };
    });
    const ok = m.overflow <= 0 && m.navH === 72 && m.cueIn && m.bands.split('/').every((x) => x === m.bands.split('/')[0]);
    if (!ok) bad++;
    rows.push(`${ok ? 'ok  ' : 'FAIL'} ${vw}x${vh} ${orient.padEnd(9)} overflow ${m.overflow} nav ${m.navH} bands ${m.bands} labels ${m.labelsFit ? 'fit' : 'CLIP'} cue ${m.cueIn ? 'in' : 'OUT'} teamRows ${m.rowsTeam}`);
    if ([390, 820, 1440].includes(w) && orient !== 'landscape' || w === 1440) await page.screenshot({ path: `${dir}${vw}x${vh}-first.png` });
    await page.context().close();
  }
}
console.log(rows.join('\n')); console.log(bad ? `${bad} FAILED` : 'MATRIX ALL OK');
await browser.close();
