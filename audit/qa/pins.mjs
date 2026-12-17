// node audit/qa/pins.mjs -> held pages (17 Dec 2026): the landing film pauses once its header is gone, and a keyboard
// focus on a covered held page brings that page back. BROWSER=webkit and BROWSER=firefox too.
import { browser, open, walk, engine } from './lib.mjs';
const page = await open(1440, 900, { dpr: 1 }); await walk(page);
const go = async (y) => { await page.evaluate((y) => scrollTo({ top: y, behavior: 'instant' }), y); await page.waitForTimeout(500); };
const onTop = (sel) => page.evaluate((sel) => { const a = document.querySelector(sel); const r = a.getBoundingClientRect(); const e = document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2); return !!e && (e === a || a.contains(e)); }, sel);
await go(0); const playTop = await page.evaluate(() => !document.querySelector('#home video').paused);
await go(5000); const pausedFar = await page.evaluate(() => document.querySelector('#home video').paused);
await go(0); const playBack = await page.evaluate(() => !document.querySelector('#home video').paused);
// Shift+Tab back onto Explore while Horizon covers Epic worlds
const epicY = await page.evaluate(() => { let e = document.querySelector('main section.pin'), y = 0; while (e) { y += e.offsetTop; e = e.offsetParent; } return y; });
await go(epicY + 600);
const covered = !(await onTop('main section.pin a'));
if (engine === 'webkit') { await page.keyboard.press('Shift'); await page.focus('main section.pin a'); } else { await page.focus('#horizon a'); await page.keyboard.press('Shift+Tab'); } await page.waitForTimeout(400);
const exploreFocused = await page.evaluate(() => document.activeElement.textContent.trim());
const exploreSeen = await onTop('main section.pin a');
// Let's Fly while About covers it
await go(700); const cueCovered = !(await onTop('#home a[href="#about"]:not(.sr-only)'));
await page.focus('#home a[href="#about"][aria-label]'); await page.waitForTimeout(400);
const cueSeen = await onTop('#home a[href="#about"][aria-label]');
const res = { playTop, pausedFar, playBack, covered, exploreSeen, cueCovered, cueSeen };
const bad = Object.entries(res).filter(([, v]) => !v).map(([k]) => k);
console.log(bad.length ? `PINS FAILED: ${bad.join(', ')}` : `PINS ALL PASSED (${engine})`);
await browser.close();
process.exit(bad.length ? 1 : 0);
