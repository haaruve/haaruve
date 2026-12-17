// node audit/qa/verify.mjs → checks the owner's changes on the built site (dist/). Prints PASS/FAIL lines; exits 1 on a failure.
import { browser, engine, errors, open, walk } from './lib.mjs';

let failed = 0;
const check = (ok, what, detail = '') => {
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'} ${what}${detail ? ` — ${detail}` : ''}`);
};
const settle = (page, ms = 700) => page.waitForTimeout(ms);
// V4 brief (9 December): Bhadra removed, titles shortened. Order from the owner, 10 December; Sharavati, Homecoming, Emids, Airaa from 17 December (evening). Emids and Airaa keep the clients' own spelling.
const FILM_ORDER = ['Gandhada Gudi', 'Rooting for Roona', 'Wild Karnataka', 'Jwala', 'Flipkart Campaign', 'Indiverse Slate', 'Madagascar Film', 'BMW X5 Concept', 'Hello Tempayy', 'JLR Sharavati', 'Homecoming Trailer', 'Emids Anthem', 'Airaa School Film', 'Shikshana Film', 'Fringeford Film', 'Nothing On My Mind', 'Kali', 'A Coast for Us'];
const SUBTEXTS = { 'Gandhada Gudi': 'Theatrical and OTT', 'Wild Karnataka': 'Blue chip documentary', Jwala: 'Factual Short', 'Fringeford Film': 'Eco Tourism Ad', 'Indiverse Slate': 'Studio Project Slate',
  Kali: 'Impact Short', 'Hello Tempayy': 'Product Launch Ad', 'Nothing On My Mind': 'Australian Govt Film', 'Homecoming Trailer': 'Immersive Experience', 'Madagascar Film': 'Canon Brand Film', 'Emids Anthem': 'Corporate Short', 'A Coast for Us': 'Film for Central Govt.' };
// Where each added or changed video must lead (copied from the owner's brief, not from the source file).
const LINKS = {
  Kali: 'youtube-nocookie.com/embed/RuVnAwkuTVw?', 'Emids Anthem': '/embed/R6XR3h5ccmo?', 'JLR Sharavati': '/embed/VX0RC288Fhs?',
  'Homecoming Trailer': '/embed/rQHJdOR5eCY?', 'A Coast for Us': '/embed/ofuajZK8zCM?', 'Fringeford Film': '/embed/l9i8UJAZckE?', 'Airaa School Film': '/embed/Fp-rWbk8BDc?',
  'Flipkart Campaign': '/embed/FeL-PvwBcuc?', 'BMW X5 Concept': '/embed/1EuNPZW7iNU?',
};
const WHATSAPP = "Hi Haaruve, I have something in mind. I'd love to explore it with you.";

// 1. Layout at every size, portrait and landscape.
const SIZES = [[320, 568], [568, 320], [375, 667], [667, 375], [390, 844], [844, 390], [430, 932], [932, 430], [768, 1024], [1024, 768], [820, 1180], [1180, 820], [1280, 800], [1440, 900], [1920, 1080], [1024, 1366], [360, 740], [414, 896], [640, 360], [2560, 1440]];
for (const [w, h] of SIZES) {
  const touch = w < 1024 || h > w;
  const page = await open(w, h, { touch });
  await settle(page, 1500);
  const m = await page.evaluate(() => {
    const films = [...document.querySelectorAll('#films article')];
    const work = document.querySelector('#work article');
    const email = document.querySelector('#contact a[href^="mailto:"]');
    return {
      overflow: document.documentElement.scrollWidth - innerWidth,
      heroWords: [...document.querySelectorAll('#home p span')].map((p) => p.textContent.trim()).join(' · '),
      stops: [...document.querySelectorAll('#root h2, #team > ul h3 + p')].map((h) => h.textContent.trim()).filter((t) => t.endsWith('.')), // no title ends with a full stop (15 December: the one after "collective" is gone too)
      headings: [...document.querySelectorAll('main section')].slice(0, 2).map((x) => x.querySelector('h2').textContent.replace(/\s+/g, ' ').trim()).join('|'),
      subVisible: films.every((f) => f.querySelector('p').offsetHeight > 0),
      centred: films.every((f) => getComputedStyle(f.querySelector('h3')).textAlign === 'center' && getComputedStyle(f.querySelector('p')).textAlign === 'center'),
      tinyText: Math.min(...films.map((f) => parseFloat(getComputedStyle(f.querySelector('p')).fontSize))),
      zones: (() => { const sec = document.querySelectorAll('main section')[1]; const s = sec.getBoundingClientRect(); s.height -= parseFloat(getComputedStyle(sec).borderTopLeftRadius); /* the strip under Horizon's rounded top is not seen */ const t = sec.querySelector('h2').getBoundingClientRect(); const b = sec.querySelector('a').getBoundingClientRect(); const lh = parseFloat(getComputedStyle(sec.querySelector('h2')).lineHeight); return { oneLine: t.height < lh * 1.5, top: (t.top - s.top) / s.height > 0.55, bottom: (b.top - s.top) / s.height > 0.72, together: b.top - t.bottom < 80 }; })(),
      navOrder: [...document.querySelectorAll('nav > div a')].map((a) => a.textContent).join('|'),
      films: films.length, ratio: films[0].getBoundingClientRect().width / work.getBoundingClientRect().width,
      emailLines: email.getClientRects().length, team: document.querySelectorAll('#team > ul > li').length,
      teamRows: new Set([...document.querySelectorAll('#team > ul > li')].map((f) => Math.round(f.offsetTop))).size,
      captions: [...document.querySelectorAll('#work article h3 + p')].every((p) => p.getClientRects().length === 1 && p.offsetHeight < 28 && p.scrollWidth <= p.parentElement.clientWidth + 1),
      associates: document.querySelectorAll('#team > div:not(#founder-more) li').length,
      perRow: Math.max(...Object.values([...document.querySelectorAll('#team > div:not(#founder-more) li')].reduce((rows, li) => ((rows[li.offsetTop] = (rows[li.offsetTop] ?? 0) + 1), rows), {}))),
      teamOrder: [...document.querySelectorAll('#team > ul > li h3')].map((e) => e.textContent).join('|'),
      ankith: document.querySelector('#team > ul > li').textContent,
      assoc: [...document.querySelectorAll('#team > div:not(#founder-more) li')].map((li) => `${li.querySelector('h3').textContent}:${li.querySelector('h3 + p').textContent}`).join('|'),
      madrasi: /madh?a?raa?si/i.test(document.querySelector('#team').textContent),
      dashes: (document.body.innerText.match(/\u2014/g) || []).length,
      portraits: new Set([...document.querySelectorAll('#team > ul > li > :first-child')].map((e) => { const i = e.querySelector('img') ?? e; return `${i.clientWidth}x${i.clientHeight}`; })).size,
    };
  });
  check(m.overflow <= 0, `${w}×${h} no sideways scroll`, `${m.overflow}px`);
  // The landing screen carries one approved line (17 Dec 2026) and Let's Fly, nothing else.
  check(m.heroWords === 'Films · Branding · AI · Production', `${w}×${h} landing page words are the approved line only`, `${m.heroWords}`);
  check(m.stops.length === 0, `${w}×${h} no title ends with a full stop`, m.stops.join(' / '));
  check(m.headings === 'An independent creative collective|Epic worlds, epic stories', `${w}×${h} second and third page headings`, JSON.stringify(m.headings));
  check(m.zones.oneLine && m.zones.top && m.zones.bottom && m.zones.together, `${w}×${h} Epic worlds, epic stories one line, title and Explore together at the bottom`, JSON.stringify(m.zones));
  // Owner, 17 Dec 2026: two rows open on desktop (5 across), four on tablets and phones; the rest behind See more.
  const across = w >= 1024 ? 5 : w >= 768 ? 4 : w >= 360 ? 3 : 2;
  const open4 = Math.min(18, (across === 5 ? 2 : 4) * across);
  check(m.films === open4, `${w}×${h} ${across === 5 ? 'two' : 'four'} rows of films open (${open4}), the rest behind See more`, `${m.films}`);
  check(m.subVisible && m.centred && m.tinyText >= 12, `${w}×${h} film titles and subtexts shown and centred, subtext ≥ 12px`, `${m.tinyText}px`);
  check(m.navOrder === 'Services|Our work|Team|Contact', `${w}×${h} nav order`, m.navOrder);
  // Under 360px Previous work drops to two across, so its posters may match Our work's there.
  if (w >= 360) check(m.ratio > 0.4 && m.ratio < 0.9, `${w}×${h} film tile smaller than an Our work tile`, m.ratio.toFixed(2));
  check(m.emailLines === 1, `${w}×${h} email on one line`);
  // Three founders side by side at every width (owner, 17 Dec evening). Equal portraits throughout.
  check(m.team === 3 && m.teamRows === 1 && m.portraits === 1, `${w}×${h} three founders side by side at every width, equal portraits`, `${m.team}, rows ${m.teamRows}, sizes ${m.portraits}`);
  check(m.teamOrder === 'Ankith JK|Akshay Pai|Aadya CG' && m.ankith.includes('Production · Direction · Specialist Cinematography') && m.ankith.includes('field producer'), `${w}×${h} team order Ankith, Akshay, Aadya, Ankith's craft and bio his own`, m.teamOrder);
  check(m.assoc === 'Pratheek Shetty:Filmmaker|Sudeep Elamon:Filmmaker|Ajaneesh Loknath:Music composer|Kehaan Saraiya:Artist' && !m.madrasi, `${w}×${h} associates' roles, Nithya hidden, Madharaasi removed`, m.assoc);
  check(m.dashes === 0, `${w}×${h} no long dash in the page text`, `${m.dashes}`);
  check(m.associates === 4 && m.perRow === (w >= 1024 ? 4 : 2), `${w}×${h} four associates (Nithya hidden), four a row from 1024px, two below`, `${m.associates}, ${m.perRow} a row`);
  check(m.captions, `${w}×${h} Our work categories on one line`);
  // Story screen: the title sits close under the film (about 100px under the nav, 15 December), free space below the text.
  await page.evaluate(() => document.getElementById('about').scrollIntoView({ behavior: 'instant' }));
  await settle(page, 500);
  const b = await page.evaluate(() => {
    const a = document.getElementById('about');
    const t = a.querySelector('h2').getBoundingClientRect(), s = a.querySelector('h2').nextElementSibling.getBoundingClientRect(), band = a.querySelector('dl').getBoundingClientRect();
    return { above: t.top - 72, below: band.top - s.bottom, overlap: s.bottom > band.top };
  });
  if (h >= 560) check(!b.overlap && Math.abs(b.above - b.below) <= 130 && b.below >= 0, `${w}×${h} story screen balanced`, `above ${b.above.toFixed(0)} / below ${b.below.toFixed(0)}`);
  await page.context().close();
}

// 2. Behaviour, desktop and phone.
for (const [w, h, touch] of [[1440, 900], [390, 844, true]]) {
  const page = await open(w, h, { touch });
  await settle(page, 1200);
  const nav = async (label) => {
    if (touch) {
      await page.click('button[aria-label="Open menu"]');
      await settle(page, 600);
      await page.locator('div[inert], div:not([inert])').locator(`a:text-is("${label}")`).last().click();
    } else await page.click(`nav a:text-is("${label}")`);
    await settle(page, 1600);
  };
  for (const [label, sel] of [['Our work', '#reel'], ['Team', '#team-title'], ['Services', '#horizon h2'], ['Contact', '#contact a[href^="mailto:"]']]) {
    await nav(label);
    const r = await page.evaluate((sel) => document.querySelector(sel).getBoundingClientRect().toJSON(), sel);
    check(r.top >= 72 && r.bottom <= h, `${w} ${label} link shows its section below the nav`, `top ${r.top.toFixed(0)}`);
  }
  await page.click('#films button[aria-controls="film-grid"]');
  await page.mouse.move(2, 2);
  await settle(page, 900);
  check(await page.$eval('#films button[aria-controls="film-grid"]', (b) => b.getAttribute('aria-expanded') === 'true' && b.textContent.includes('See less')), `${w} Previous work See more opens`);
  const titles = await page.$$eval('#films article h3', (a) => a.map((e) => e.textContent));
  check(JSON.stringify(titles) === JSON.stringify(FILM_ORDER), `${w} film order`, titles.join(', '));
  const subs = await page.$$eval('#films article', (a) => Object.fromEntries(a.map((e) => [e.querySelector('h3').textContent, e.querySelector('p').textContent])));
  const wrong = Object.entries(SUBTEXTS).filter(([t, k]) => subs[t] !== k);
  check(wrong.length === 0, `${w} Previous work subtexts from the V4 and V6 briefs`, wrong.map(([t]) => `${t}: ${subs[t]}`).join('; '));
  // Every added film opens its own link: read from the player the tile opens.
  for (const [name, part] of Object.entries(LINKS)) {
    await page.locator(`#films button[aria-label="Play ${name}"]`).click();
    const url = await page.locator('dialog[open] iframe').getAttribute('src');
    check(url.includes(part), `${w} ${name} plays its link`, url);
    await page.keyboard.press('Escape');
    await settle(page, 150);
  }
  check((await page.getAttribute('#films a[aria-label^="Watch Shikshana"]', 'href')) === 'https://vimeo.com/1252631910?share=copy', `${w} Shikshana opens its Vimeo page`);
  await page.locator('button:text("Watch the trailer")').click();
  const trailer = await page.locator('dialog[open] iframe').getAttribute('src');
  check(trailer.startsWith('https://www.youtube-nocookie.com/embed/rQHJdOR5eCY?'), `${w} Beyond the frame trailer`, trailer);
  await page.keyboard.press('Escape');
  await settle(page, 400);

  // Explore (third page) goes straight to Previous work and opens nothing; Explore production opens its page at
  // once, and closing it leaves the visitor where they were. Its "See the work" closes it and lands on Previous work.
  // As a visitor sees it: Epic worlds filling the screen (it holds while Horizon slides over, 17 Dec 2026).
  await page.evaluate(() => document.querySelectorAll('main section')[1].parentElement.scrollIntoView({ block: 'start', behavior: 'instant' }));
  await settle(page, 300);
  await page.locator('section a:text-is("Explore")').click();
  await settle(page, 1400);
  const ex = await page.evaluate(() => ({ open: !!document.querySelector('dialog[open]'), top: document.getElementById('reel').getBoundingClientRect().top, title: document.querySelector('#films h2').getBoundingClientRect().bottom }));
  check(!ex.open && ex.top >= 72 && ex.top < 120 && ex.title < 72, `${w} Explore lands on the Previous work video, its title out of sight, nothing opens`, JSON.stringify(ex));
  // A Horizon tile opens its page at once, and closing it leaves the visitor where they were. Its "See the work" closes
  // it and lands on the Previous work video, the title above it out of sight, as the nav's Our work does.
  await page.evaluate(() => document.querySelector('#horizon a[href="#explore-production"]').scrollIntoView({ block: 'center', behavior: 'instant' }));
  await settle(page, 300);
  const btnTop = () => page.evaluate(() => document.querySelector('#horizon a[href="#explore-production"]').getBoundingClientRect().top);
  await page.evaluate(() => addEventListener('click', (e) => e.target.closest('a')?.getAttribute('href') === '#explore-production' && (window.__y0 = e.target.closest('a').getBoundingClientRect().top), { capture: true, once: true }));
  await page.locator('#horizon a[href="#explore-production"]').click();
  await settle(page, 700);
  const pr = await page.evaluate(() => ({ open: document.querySelector('dialog[open]')?.getAttribute('aria-label'), hash: history.state?.explore, layers: document.querySelectorAll('dialog[open] figcaption > div > p, dialog[open] figcaption > div > h2').length }));
  check(pr.open === 'Production' && pr.hash === '#explore-production', `${w} a Horizon tile opens its page at once`, JSON.stringify(pr));
  check(pr.layers === 3, `${w} the service page has three layers of text: title, kinds of work, one paragraph`, `${pr.layers}`);
  await page.keyboard.press('Escape');
  await settle(page, 700);
  const y0 = await page.evaluate(() => window.__y0);
  check(Math.abs((await btnTop()) - y0) < 4 && !(await page.$('dialog[open]')), `${w} closing it leaves the visitor where they were (the tile back in place)`);
  await page.locator('#horizon a[href="#explore-production"]').click();
  await settle(page, 700);
  await page.locator('dialog[open] a:text-is("See the work")').click();
  await settle(page, 900);
  const sw = await page.evaluate(() => ({ open: !!document.querySelector('dialog[open]'), reel: document.getElementById('reel').getBoundingClientRect().top, title: document.querySelector('#films h2').getBoundingClientRect().bottom, hash: location.hash }));
  check(!sw.open && sw.reel >= 72 && sw.reel < 120 && sw.title < 72 && sw.hash === '#reel', `${w} See the work lands on the Previous work video, its title out of sight`, JSON.stringify(sw));

  // Closing page: leopard, new copy, button to #contact.
  const close = await page.evaluate(() => {
    const s = [...document.querySelectorAll('#root section')].find((x) => x.querySelector('h2')?.textContent === 'Ready to take flight?');
    const a = s?.querySelector('a');
    return { img: s?.querySelector('img').currentSrc ?? '', cta: a?.textContent.trim(), href: a?.getAttribute('href') };
  });
  check(close.img.includes('fireflies') && close.cta === 'Let’s find out.' && close.href === '#contact', `${w} closing page: fireflies, heading, "Let’s find out." → contact`, JSON.stringify(close));
  const story = await page.evaluate(() => [...document.querySelectorAll('#root section')].find((x) => x.querySelector('h2')?.textContent.startsWith('Epic worlds'))?.querySelector('img').currentSrc ?? '');
  check(story.includes('shepherd'), `${w} third page uses the shepherd photo`, story.split('/').pop());

  // Every image on the page really arrives.
  await walk(page);
  const broken = await page.$$eval('img', (a) => a.filter((i) => i.getBoundingClientRect().width && i.complete && !i.naturalWidth).map((i) => i.src));
  check(broken.length === 0, `${w} no broken images`, broken.join(' '));

  // Contact links: checked, never followed (nothing is sent or dialled).
  const links = await page.evaluate(() => ({ wa: document.querySelector('a[aria-label="Contact us on WhatsApp"]').href, mail: document.querySelector('#contact a[href^="mailto:"]').href, tel: document.querySelector('#contact a[href^="tel:"]').href }));
  const text = new URL(links.wa).searchParams.get('text');
  check(text === WHATSAPP && links.wa.startsWith('https://wa.me/917899089966?text=') && !/[ ']/.test(links.wa.split('text=')[1]), `${w} WhatsApp message and encoding`, links.wa.split('text=')[1]);
  check(links.mail.startsWith('mailto:haaruve.studios@gmail.com') && links.tel === 'tel:+917899089966', `${w} email and phone links`);
  // Fourth round: the approved posters (eight since Bhadra left in V4), the categories, the leopard screen without its line, contact and footer.
  await page.evaluate(() => document.querySelector('#films article:last-child').scrollIntoView({ block: 'center', behavior: 'instant' }));
  // A resting mouse can open a preview card, whose still is not a poster: only the posters themselves (with srcset).
  await page.waitForFunction(() => [...document.querySelectorAll('#films article img[srcset]')].filter((i) => i.complete && /\/f-/.test(i.currentSrc)).length === 8, null, { timeout: 8000 }).catch(() => {});
  const r4 = await page.evaluate(() => ({
    posters: [...document.querySelectorAll('#films article img[srcset]')].filter((i) => /\/f-[a-z0-9-]+\.webp$/.test(i.currentSrc)).length,
    ratio: [...document.querySelectorAll('#films article img[srcset]')].every((i) => { const r = i.getBoundingClientRect(); return Math.abs(r.height / r.width - 1.5) < 0.02; }),
    blanks: [...document.querySelectorAll('img')].filter((i) => i.currentSrc.includes('placeholder-')).length,
    leopardLine: [...document.querySelectorAll('#root section')].find((x) => x.querySelector('h2')?.textContent.startsWith('Epic worlds')).querySelectorAll('p').length,
    areas: [...document.querySelectorAll('#horizon img')].map((i) => i.currentSrc.split('/').pop().replace(/-\d+\.webp$/, '')).join(' '),
    pills: [...document.querySelectorAll('#contact a, #contact button')].map((e) => e.textContent.trim()).slice(2).join('|'),
    old: document.body.textContent.includes('Have a project in mind'),
    foot: document.querySelector('footer').textContent,
    time: document.querySelector('#contact time')?.textContent,
  }));
  check(r4.posters === 8 && r4.blanks === 0 && r4.ratio, `${w} eight approved posters, all 2:3, no blanks left`, JSON.stringify(r4));
  check(r4.areas === 'card-films card-brands card-prism card-light', `${w} categories: prism for AI, film light for production`, r4.areas);
  check(r4.leopardLine === 0, `${w} story screen has no line under the button`);
  check(r4.pills === 'Call|WhatsApp' && !r4.old && r4.foot.includes('Made with love in Bengaluru') && !r4.foot.includes('collective'), `${w} contact pane and footer line`, JSON.stringify(r4));
  const ist = (d) => new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit' }).format(d).toLowerCase();
  check([ist(new Date()), ist(new Date(Date.now() - 60000))].includes(r4.time), `${w} Bengaluru time shown`, r4.time);
  check(await page.locator('#contact button').count() === 0, `${w} no copy-number button in the contact pane`);
  await page.context().close();
}

// 3. Numbers: hidden until seen, flicker through random digits (never zero), lock on the figures within 2s.
{
  const page = await open(1440, 900);
  await settle(page, 800);
  const read = () => page.evaluate(() => {
    const dl = document.querySelector('#about dl');
    return { run: dl.hasAttribute('data-run'), shown: getComputedStyle(dl.querySelector('dd > span[aria-hidden]')).opacity, figures: [...dl.querySelectorAll('dd')].map((dd) => [...dd.querySelectorAll('[data-digit]')].map((d) => d.textContent).join('')).join(' '), size: `${dl.offsetWidth}x${dl.offsetHeight}` };
  });
  const before = await read();
  await page.evaluate(() => document.querySelector('#about dl').scrollIntoView({ block: 'center', behavior: 'instant' }));
  const started = Date.now();
  const samples = [];
  let after = await read();
  while (after.figures !== '250 500 15' && Date.now() - started < 4000) {
    if (after.run) samples.push(after);
    await settle(page, 60);
    after = await read();
  }
  const took = Date.now() - started;
  await settle(page, 600);
  after = await read();
  await page.evaluate(() => scrollTo(0, 0));
  await settle(page, 400);
  await page.evaluate(() => document.querySelector('#about dl').scrollIntoView({ block: 'center', behavior: 'instant' }));
  await settle(page, 200);
  const again = await read();
  check(!before.run && before.shown === '0' && !/\b0/.test(before.figures), 'numbers are hidden, not zero, until seen', before.figures);
  check(samples.length > 3 && new Set(samples.map((s) => s.figures)).size > 3 && samples.every((s) => s.figures.split(' ').every((f) => f[0] !== '0')), 'numbers flicker and never start from zero', samples.slice(0, 4).map((s) => s.figures).join(' / '));
  check(after.figures === '250 500 15' && took < 2200, 'numbers lock on 250, 500, 15 quickly', `${after.figures} in ${took}ms`);
  check(again.figures === after.figures, 'no replay after scrolling away and back');
  check(samples.every((s) => s.size === before.size) && after.size === before.size, 'numbers do not move the layout', `${before.size} / ${after.size}`);
  const sr = await page.$$eval('#about dd .sr-only', (n) => n.map((e) => e.textContent));
  check(sr[0] === 'More than 250 million', 'screen readers hear the full figure', sr.join(' | '));
  // Logo strip: Netflix centred while waiting; running once fully seen; a tap pauses it.
  const p2 = await open(1440, 900);
  await settle(p2, 600);
  const wait = await p2.evaluate(() => {
    const strip = document.querySelector('[aria-label="Brands we have worked with"] > div');
    const imgs = [...strip.querySelectorAll('img[src*="netflix"]')].map((i) => i.getBoundingClientRect());
    const s = strip.getBoundingClientRect();
    const mid = (s.left + s.right) / 2;
    return { off: Math.min(...imgs.map((r) => Math.abs((r.left + r.right) / 2 - mid))), state: strip.querySelector('ul').style.animationPlayState };
  });
  check(wait.off <= 4 && wait.state === 'paused', 'logo strip waits with Netflix centred', `${wait.off.toFixed(1)}px off centre`);
  await p2.evaluate(() => document.querySelector('[aria-label="Brands we have worked with"]').scrollIntoView({ block: 'center', behavior: 'instant' }));
  await settle(p2, 900);
  const run = await p2.evaluate(() => document.querySelector('[aria-label="Brands we have worked with"] ul').getAnimations()[0]?.playState);
  check(run === 'running', 'logo strip runs once in view', run);
  await p2.click('[aria-label="Brands we have worked with"] > div', { position: { x: 40, y: 30 } });
  await settle(p2, 200);
  const tapped = await p2.evaluate(() => document.querySelector('[aria-label="Brands we have worked with"] ul').style.animationPlayState);
  check(tapped === 'paused', 'a tap pauses the strip');
  // Hero video: no symbol on it; the keyboard button and a tap on the picture both pause it.
  await p2.evaluate(() => scrollTo(0, 0));
  await settle(p2, 600);
  const hidden = await p2.$eval('#home > button', (b) => b.getBoundingClientRect().width <= 1);
  check(hidden, 'no pause symbol on the landing video');
  const playable = await p2.$eval('#home video', (v) => !v.paused);
  if (playable) {
    await p2.focus('#home > button');
    await p2.keyboard.press('Enter');
    check(await p2.$eval('#home video', (v) => v.paused), 'keyboard button pauses the hero video');
    await p2.click('#home > div.relative.z-10.h-full', { position: { x: 700, y: 300 } });
    await settle(p2, 300);
    check(await p2.$eval('#home video', (v) => !v.paused), 'a click on the picture plays it again');
    await p2.evaluate(() => document.getElementById('reel').scrollIntoView({ block: 'center', behavior: 'instant' }));
    await settle(p2, 900);
    const v = await p2.evaluate(() => ({ hero: document.querySelector('#home video').paused, reel: document.querySelector('#reel video').paused }));
    check(await p2.$eval('#reel video', (e) => e.loop && e.muted && /reel(\.av1)?\.mp4$/.test(e.currentSrc) && e.duration > 23 && e.duration < 25), 'reel is the 10 December cut, muted and looping');
    check(v.hero && !v.reel, 'off screen the hero rests; the reel plays in view', JSON.stringify(v));
    await p2.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await settle(p2, 900);
    const back = await p2.evaluate(() => ({ hero: document.querySelector('#home video').paused, reel: document.querySelector('#reel video').paused }));
    check(!back.hero && back.reel, 'back at the top the hero resumes, the reel rests', JSON.stringify(back));
  } else console.log(`SKIP video playback checks: ${engine} here cannot play the mp4`);
  // Skip link is the first stop for the keyboard on a fresh page.
  const p3 = await open(1440, 900);
  await p3.keyboard.press(engine === 'webkit' ? 'Alt+Tab' : 'Tab'); // Safari reaches links with Option+Tab unless set otherwise
  check(await p3.evaluate(() => document.activeElement.textContent.trim() === 'Skip to content'), 'skip link first on Tab');
  await page.context().close();
  await p2.context().close();
  await p3.context().close();
}

// 4. Reduced motion: final states at once, nothing moving.
{
  const page = await open(390, 844, { reduced: true, touch: true });
  await settle(page, 800);
  const r = await page.evaluate(() => ({
    run: document.querySelector('#about dl').hasAttribute('data-run'),
    roll: [...document.querySelectorAll('#about [data-digit]')].map((d) => d.textContent).join('') + ' ' + getComputedStyle(document.querySelector('#about [data-digit]')).animationName,
    video: !document.querySelector('#home video').paused, // owner's strict rule (15 Dec 2026): the film plays even with reduced motion
    logos: document.querySelector('[aria-label="Brands we have worked with"] ul').getAnimations()[0]?.playState,
    stripRows: new Set([...document.querySelectorAll('[aria-label="Brands we have worked with"] img')].map((i) => Math.round(i.getBoundingClientRect().top / 20))).size,
  }));
  check(r.run && r.roll === '25050015 none' && r.video && r.logos === 'paused' && r.stripRows <= 2, 'reduced motion: numbers shown, film still plays by itself, one still logo strip', JSON.stringify(r));
  await page.context().close();
}

// 5. The site always opens on the landing video: after a reload part-way down, and with a #section left in the address.
for (const [w, h, touch] of [[1440, 900], [390, 844, true]]) {
  const page = await open(w, h, { touch });
  await settle(page, 800);
  await page.evaluate(() => scrollTo({ top: innerHeight * 2, behavior: 'instant' }));
  await page.reload();
  await settle(page, 1800);
  check((await page.evaluate(() => scrollY)) === 0, `${w} reload lands on the landing video`);
  const q = await open(w, h, { touch, hash: '#horizon' });
  await settle(q, 1500);
  const dl = await q.evaluate(() => ({ hash: location.hash, top: document.querySelector('#horizon h2').getBoundingClientRect().top }));
  check(dl.hash === '#horizon' && dl.top >= 72 && dl.top < h, `${w} a shared #horizon address opens on Horizon to horizon`, JSON.stringify(dl));
  await q.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
  // Our work: four to begin with, four more on "See more", each leading where it should.
  const names = () => q.$$eval('#work article h3', (a) => a.map((e) => e.textContent).join('|'));
  check((await names()) === 'ArcFront|Srishti|Bhakti Taranga|MY20', `${w} Our work order: ArcFront, Srishti, Bhakti Taranga, MY20`, await names());
  await q.locator('#work button:text-is("See more")').click();
  await settle(q, 900);
  check((await names()).endsWith('Yuva Dasara - 2026|Rishab Shetty'), `${w} See more adds Yuva Dasara - 2026 and Rishab Shetty`, await names());
  const hrefs = await q.$$eval('#work article a', (a) => a.map((e) => e.href));
  check(hrefs.filter((h) => /instagram\.com|behance\.net/.test(h)).length === 0, `${w} new work links`);
  check(await q.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${w} no sideways scroll when open`);
  await q.locator('#work button:text-is("See less")').click();
  await q.locator('#work button[aria-label="Play ArcFront"]').click();
  const arc = await q.evaluate(() => ({ src: document.querySelector('dialog[open] iframe')?.src ?? '', text: document.querySelector('dialog[open]').textContent, blurb: document.querySelector('#work article p:nth-of-type(2)')?.textContent ?? '' }));
  check(arc.src.includes('/embed/JjMf3awR6G0?') && arc.blurb.includes('What if AI could help solve'), `${w} ArcFront opens its video at once (youtu.be/JjMf3awR6G0); its short description sits under the tile`, arc.src);
  await q.keyboard.press('Escape');
  check((await names()).split('|').length === 4, `${w} See less folds them away`);
  await page.context().close();
  await q.context().close();
}

// WebKit, served from the test host (http://site.local), reports YouTube's own origin notice for each hover preview. The same
// previews on the real https site raise nothing (checked 15 December), so that one third-party line is not counted.
const own = errors.filter((e) => !/youtube-nocookie\.com'?\.?$/.test(e));
check(own.length === 0, 'no page errors', own.map((e) => e.replace(/\s+/g, ' ').slice(0, 400)).join(' | '));
await browser.close();
console.log(failed ? `${failed} FAILED` : 'ALL PASSED');
process.exit(failed ? 1 : 0);
