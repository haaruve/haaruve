// node audit/qa/consistency.mjs -> measured facts for the global consistency audit (HAARUVE_REFINEMENT_AUDIT.md).
import { browser, open, walk } from './lib.mjs';
for (const [w, h, t] of [[320, 568, true], [390, 844, true], [820, 1180, true], [1440, 900, false]]) {
  const page = await open(w, h, { touch: t }); await page.waitForTimeout(1200); await walk(page);
  const r = await page.evaluate(() => {
    const px = (v) => Math.round(parseFloat(v));
    const out = {};
    // circular controls: rounded interactive elements that are square-ish
    out.circles = [...document.querySelectorAll('a, button')].filter((e) => { const b = e.getBoundingClientRect(); const rad = parseFloat(getComputedStyle(e).borderRadius); return b.width > 8 && Math.abs(b.width - b.height) < 2 && rad >= b.width / 2 - 1; }).map((e) => `${(e.getAttribute('aria-label') || e.textContent || e.className).trim().slice(0, 22)}:${Math.round(e.getBoundingClientRect().width)}`);
    // pills (CTAs)
    out.pills = [...document.querySelectorAll('a, button')].filter((e) => /^(Explore|Watch the trailer|Let’s find out\.|Let’s Fly)/.test(e.textContent.trim())).map((e) => `${e.textContent.trim().slice(0, 14)}:${Math.round(e.getBoundingClientRect().height)}h/${getComputedStyle(e).fontSize}`);
    // heading sizes
    out.h2 = [...document.querySelectorAll('main h2, #team h2')].map((e) => `${e.textContent.trim().slice(0, 12)}:${px(getComputedStyle(e).fontSize)}`).join(' ');
    // text smaller than 12px that is visible
    const small = new Set();
    document.querySelectorAll('body *').forEach((e) => { if (!e.childNodes.length || ![...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return; const b = e.getBoundingClientRect(); if (!b.width || !b.height || getComputedStyle(e).visibility === 'hidden' || e.closest('[hidden],.sr-only,[inert]')) return; const f = parseFloat(getComputedStyle(e).fontSize); if (f < 12) small.add(`${e.textContent.trim().slice(0, 18)}:${f.toFixed(1)}`); });
    out.small = [...small].slice(0, 8);
    // corner radii used by media
    out.radii = [...new Set([...document.querySelectorAll('main img, main video, article > div, #reel')].map((e) => getComputedStyle(e).borderTopLeftRadius).filter((v) => v !== '0px'))].join(' ');
    // orphans: last line of a heading or paragraph holds one short word
    const orphans = [];
    document.querySelectorAll('main h2, main h3, main p').forEach((e) => { if (e.closest('[hidden]')) return; const range = document.createRange(); range.selectNodeContents(e); const rects = [...range.getClientRects()].filter((q) => q.width > 2); if (!rects.length) return; const lines = [...new Set(rects.map((q) => Math.round(q.top)))]; if (lines.length < 2) return; const last = rects.filter((q) => Math.round(q.top) === lines[lines.length - 1]); const lw = Math.max(...last.map((q) => q.right)) - Math.min(...last.map((q) => q.left)); if (lw < e.getBoundingClientRect().width * 0.18) orphans.push(`${e.textContent.trim().slice(0, 30)}`); });
    out.orphans = orphans.slice(0, 6);
    // section padding: gap between a section's top and its heading
    out.pads = [...document.querySelectorAll('main > section, #team')].map((s) => { const hh = s.querySelector('h2'); return `${s.id || '-'}:${hh ? Math.round(hh.getBoundingClientRect().top - s.getBoundingClientRect().top) : '?'}`; }).join(' ');
    // media aspect: posters
    out.posterRatios = [...new Set([...document.querySelectorAll('#film-grid article > :first-child, #work article > :first-child')].map((e) => { const b = e.getBoundingClientRect(); return (b.width / b.height).toFixed(2); }))].join(',');
    // sticky occlusion of focus: nav 72px + scroll-margin
    out.navH = Math.round(document.querySelector('nav').getBoundingClientRect().height);
    // video autoplay state
    out.videos = [...document.querySelectorAll('video')].map((v) => `${v.id || v.closest('section,header')?.id || 'v'}:${v.paused ? 'paused' : 'playing'}:preload=${v.preload}`).join(' ');
    return out;
  });
  console.log(`--- ${w}x${h}`); for (const [k, v] of Object.entries(r)) console.log(' ', k.padEnd(12), Array.isArray(v) ? v.join(' | ') : v);
  await page.context().close();
}
await browser.close();
