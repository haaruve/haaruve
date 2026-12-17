// Serves dist/ at http://site.local/ inside Playwright's Chromium, so tests need no server.
import * as playwright from '/Users/akshay/Documents/Website/node_modules/playwright/index.mjs';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';

const DIST = new URL('../../dist/', import.meta.url).pathname;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.mp4': 'video/mp4' };

// BROWSER=firefox or BROWSER=webkit runs the same checks there. Firefox has no isMobile.
export const engine = process.env.BROWSER || 'chromium';
// CHANNEL=chrome uses the installed Google Chrome, which (unlike Playwright's own Chromium) can play H.264 video.
export const devices = playwright.devices;
export const browser = await playwright[engine].launch(process.env.CHANNEL ? { channel: process.env.CHANNEL } : {});
export const errors = [];

export async function open(w, h, opts = {}) {
  const ctx = await browser.newContext({
    viewport: { width: w, height: h },
    deviceScaleFactor: opts.dpr ?? 1,
    reducedMotion: opts.reduced ? 'reduce' : 'no-preference',
    hasTouch: !!opts.touch,
    ...(engine === 'firefox' ? {} : { isMobile: !!opts.touch }),
    // opts.device: a real phone's profile (screen, pixel density, touch, user agent), e.g. 'iPhone 15'.
    ...(opts.device ? playwright.devices[opts.device] : {}),
  });
  await ctx.route('http://site.local/**', async (route) => {
    const path = decodeURIComponent(new URL(route.request().url()).pathname.slice(1)) || 'index.html';
    try {
      await route.fulfill({ body: await readFile(join(DIST, path)), contentType: TYPES[extname(path)] ?? 'application/octet-stream' });
    } catch {
      await route.fulfill({ status: 404, body: `missing ${path}` });
    }
  });
  const page = await ctx.newPage();
  if (opts.init) await page.addInitScript(opts.init);
  if (opts.cpu) await (await ctx.newCDPSession(page)).send('Emulation.setCPUThrottlingRate', { rate: opts.cpu });
  page.on('pageerror', (e) => errors.push(`${w}x${h} ${e.message}`));
  page.on('console', (m) => m.type() === 'error' && errors.push(`${w}x${h} console: ${m.text()}`));
  await page.goto(`http://site.local/${opts.hash ?? ''}`, { waitUntil: 'load' });
  return page;
}

// Walk the page so lazy images load and one-time reveals fire, then return to the top.
export async function walk(page) {
  await page.evaluate(async () => {
    const step = innerHeight * 0.8;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      scrollTo(0, y);
      await new Promise((r) => setTimeout(r, 120));
    }
    scrollTo(0, 0);
  });
  await page.waitForTimeout(600);
}
