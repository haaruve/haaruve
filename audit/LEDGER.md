# HAARUVE V2 — execution ledger

Persistent record of the Phase 00 run (4 Dec 2026) and every later pass. Newest entries at the bottom of each list.
Site: `foldcraft-hero/` (Vite 8, React 19, Tailwind 3). Review link: HAARUVE V2 artifact (public).

## Environment

- Node 24.20.0, npm, Vite build → `dist/`.
- Browsers for testing: Playwright 1.64.1 Chromium only. WebKit (Safari) and Firefox are not installed, so they are untested.
- Lab tests serve `dist/` from disk inside Chromium (`audit/qa/lib.mjs`): no network, no server.

## Preservation

- Source backup before this run: `exports/HAARUVE_V2_checkpoint_2026-12-04_before-phase00.zip` (src/, index.html, configs).
- Remote restore point: V2 version `1796390622-615c` (live before this run).
- Assets are only added in this run; none is overwritten or deleted. Superseded files kept: `p-homecoming*`, `p-jwala*`, `iv-leopard*`, `interlude-sea`, `p-canon-r5*`.
- No git commits, no branch changes, no stash. HAARUVE files outside `foldcraft-hero/` untouched.

## Skills (project scope, `.claude/skills/`, installed with `npx skills@1.10.1 add … -a claude-code --copy`, audit left on)

| Skill | Source | Notes |
|---|---|---|
| build-awwwards-quality-sites, cinematic-scroll-storytelling, cinematic-gsap-lenis-motion-system, gsap, gsap-scrolltrigger-storytelling, animation-systems, masked-reveal, progressive-blur, css-alpha-masking, number-details, image-first-grid-layout, editorial-portfolio-chapters, threejs | MengTo/Skills @1369770 | Markdown plus demo pages. Audit flags: progressive-blur (Gen Agent Trust Hub, medium: Base64 demo assets, CDN scripts in its demo) and number-details (Socket anomaly). Checked: the flags come from `demo/index.html` only; nothing runs at install. |
| algorithmic-art, webapp-testing | anthropics/skills | webapp-testing flagged CRITICAL by Socket: `scripts/with_server.py` starts a given server command with `shell=True`. That is its documented job; not used here (the site has its own harness). |
| web-design-guidelines | vercel-labs/agent-skills | Rules pinned in `references/command.md`; SHA-256 verified `d246b026…0234`. |
| playwright-cli | Microsoft `@playwright/cli` 0.1.25 (`install --skills`) | Package read before running. Side effects: empty `.playwright/` folder at the repo root and two lines added to the root `.gitignore` (`.playwright-cli/`). |
| frontend-design | anthropics/skills | Already in the project, byte-identical to upstream; not reinstalled. |
| design-taste-frontend | Leonxlnx/taste-skill | Already installed for the user (`~/.claude/skills`), which takes precedence over a project copy of the same name; not duplicated. |
| skill-creator | anthropics/skills | Already available through the anthropic-skills plugin; not duplicated. |

Lockfile: `skills-lock.json` (16 entries). Verified with `npx skills list -a claude-code`.

Skill conflicts settled for HAARUVE (project rules win): no GSAP, Lenis or Three.js (CSS + IntersectionObserver only, native scrolling); no decorative 01/02/03 markers (number-details) because nothing here is a sequence; sentence case, not the guidelines' Title Case; Albert Sans stays (the Phase 00 text names Belleza/Montserrat, which contradicts the approved font).

## Research (principles only, nothing copied)

Read: the createwithaihub article, Claude Code skills docs, vercel skills `commands.md`, and 17 reference pages.
Could not inspect: Apple HIG Motion and Materials (JavaScript-only shells); FWA listings (JavaScript placeholders). Prime Video and Pentagram partly read.
Principles taken: 4–6 nav labels (Pentagram uses 4); one primary action repeated top and bottom; one gradient anchored to one edge; hero motion with a single job; contact split by intent only when there are two inboxes (not the case here).

## Baseline (before changes) — `audit/perf-before.json`, `audit/screens/before/`

| Lab run | LCP | CLS load / after scroll | Long-task blocking | Slowest interaction |
|---|---|---|---|---|
| Desktop 1440×900 | 336 ms | 0 / 0 | 0 ms | 64 ms |
| Phone 390×844, CPU 4× slower | 280 ms | 0 / 0 | 0 ms | 72 ms |

Local files, no network: real phones on mobile data will be slower. No page errors.

### Section-by-section (before)

- Hero: tagline above a "See our work" pill; WhatsApp pill shares the pill's line. Bottom gradient ends at 75% black, so a faint edge shows where the black page starts. Background video loops with no pause control.
- Story ("Your story, brought to life."): unbalanced. At 1440×900 there are 40 px between nav and title but 214 px of empty space under the text (1280×800: 24 px vs 215 px). Phones: 32 px from title to text.
- Numbers: canvas "flock" animation; value, unit and plus set as one string (250M+).
- Logos: strip starts with Netflix at the left edge, already moving before it is seen.
- Next era: leopard with cut-out title.
- Horizon: four tiles; "Explore films" on the leopard page only scrolled to Previous work; "Explore production" opened the picture over the interlude, not in Horizon.
- Previous work: 10 tiles, Canon R5 II included, "Madagascar's Got Talent" wraps; reel placeholder sits after all tiles.
- Made by people: phone gradient goes from clear to black within 22% of the screen, a visible band.
- Team: three single-column portraits on phones (very long scroll).
- Closing: man on a rock, seen from behind; "Start a project".

### Web Interface Guidelines findings (before; line numbers refer to the files as they were)

App.jsx
- App.jsx:26 — background video autoplays and loops with no pause control (WCAG 2.2.2).
- App.jsx:61, 62, 73 — `transition-all` → list properties.
- App.jsx:38 — no skip link to the content.
- App.jsx:43 — wordmark lacks `translate="no"`.
Sections.jsx
- Sections.jsx:298–303 — logo strip moves for 80 s loops; pause only on mouse hover (no keyboard or touch pause).
- Sections.jsx:359 — preview card is a `div` with `onClick` (mouse-only duplicate of the poster button; acceptable, noted).
- Sections.jsx:464, Carousel.jsx — dialogs lack `overscroll-behavior: contain`.
- Sections.jsx:584 — tiles animate `flex-grow` (layout property), approved interaction, desktop only.
- Sections.jsx:116, App.jsx:90 — white buttons rely on the browser's default focus ring (visible, but not styled).
- Fixed nav can hide a focused element when tabbing backwards (no scroll margin on focusables).
Passes: icon buttons labelled; images have alt; logos and posters sized (CLS 0); headings balanced; color-scheme and theme-color set; no zoom lock; no `outline-none`.

## Implementation checklist (Phase 00 §40)

Status: ☐ open · ✓ done and checked · ⛔ blocked

The evidence is `audit/qa/verify.mjs`: 150 checks at 16 sizes, ALL PASSED on 5 Dec 2026 (the final run, after the last fix). Section shots are in `audit/screens/after/sections/`.

**Previous work**

- ✓ Homecoming: the original poster from indiverse.live; its text is kept.
- ✓ Kali: the original poster, "Short Film", and no link. Verify: "Kali sixth, poster only".
- ✓ Jwala: the Indiverse original (4:5), shown whole on black. Verify: "Jwala poster shown whole".
- ✓ The large video sits under "Films our team has helped make." and above the posters.
- ✓ The Our work link lands on the reel with the heading above. Verify: "Our work lands on the reel".
- ✓ "Madagascar Film" is one line from tablet up. On phones the 80 px tile wraps it to two lines (not practical there).
- ✓ Canon R5 II removed (verify: 10 film tiles). The order is the owner's (verify: film order).
- ⛔ Flipkart Film: no original poster and no link found. It stays out; there's a placeholder comment in FILMS.

**Navigation**

- ✓ Our work, Team, Services, Contact. Each lands below the nav (verify, at 1440 and 390). Contact goes to the email and phone section.

**Landing**

- ✓ The tagline sits where See our work was, and the button is gone.
- ✓ It shares the WhatsApp button's line at all 16 sizes: centred on one line, bottom-aligned when it wraps on phones.

**Gradients**

- ✓ An eased 16-stop `.scrim` replaces the straight fades: hero, seams, interludes and tile captions.
- ✓ The hero now fades to full black, so there's no seam.

**Next era**

- ✓ The shepherd photo. Text and CTA kept.
- ✓ Explore films scrolls to the Films tile and opens it (verify at 1440 and 390, including the close-leaves-tile-in-view check).

**Made by people**

- ✓ The image is kept and the gradient refined:
  - Phones: the band at 22% is gone.
  - Desktop and tablet: worst-case contrast behind the words went from 2.1–4.0:1 to 6.5–17:1 (measured at 820, 1024, 1440 and 1920).
- ✓ The title and the words now share a left edge.
- ✓ Explore production opens the Production tile.

**Final section**

- ✓ The leopard, cut from the 6342 px original with a portrait crop for tall screens; face and gaze central.
- ✓ "Ready to see where it takes us?" and "Let’s find out." → `#contact`. Calm: no motion beyond the shared photo settle. Verify: closing page.

**WhatsApp**

- ✓ The exact message, URI-encoded. The link was checked without sending (verify: "WhatsApp message and encoding").

**Team**

- ✓ Four profiles; the fourth duplicates the last as an editable placeholder (marked in TEAM). Two columns on phones. Verify: four team profiles.
- ⛔ The real details of the fourth member: waiting on the owner.

**Second page**

- ✓ Space above and below is balanced. Verify: "story screen balanced" at 12 sizes, within tolerance.

**Achievement strip**

- ✓ The Cherenkov reveal:
  - It waits unlit until seen and runs once; no replay after scrolling back.
  - The numbers settle white and stay.
  - Opacity only; reduced motion shows them at once.
- ✓ Number, unit and plus are styled apart. Screen readers hear "More than 250 million". Values unchanged.

**Logo ribbon**

- ✓ Netflix starts centred. The strip waits until 90% visible and has no visible reset.
- ✓ It pauses on tap, on a keyboard toggle and on hover.

**Atmosphere**

- ✓ A–D prototyped and compared with plain black. Plain black kept (`audit/atmosphere/README.md`).

**Docs**

- ✓ Brand skill: `foldcraft-hero/docs/haaruve-brand/SKILL.md`. The app blocks this session from writing to the shared folder's `.claude/skills/`, so the owner copies it there.
- ✓ New `foldcraft-hero/CLAUDE.md`. A pointer was appended to the root `CLAUDE.md`; its existing text is untouched.

## Results after Phase 00

### Performance (lab: Chromium, files from disk, no network)

| Run | LCP | CLS | Long tasks / blocking | Slowest interaction |
|---|---|---|---|---|
| Desktop 1440, baseline script, before | 336 ms | 0 | 0 | 64 ms |
| Desktop 1440, baseline script, after (2 runs) | 232 / 292 ms | 0.0001 | 0 | 72 ms |
| Phone 390, 4× slower CPU, 3 runs each, **before** (the backup rebuilt; its hashes match live V2) | 372–404 ms | 0 | none | — |
| Phone 390, 4× slower CPU, 3 runs each, **after** | 352–368 ms | 0 | one 70–72 ms task (about 20 ms blocking) | 64–72 ms |

- **The phone's largest paint** is the HAARUVE wordmark text, painted after the JavaScript renders.
- **The new 70 ms task** is the first render, with the logo strip measuring itself so Netflix starts centred with no visible jump. It's kept: minor, and below every "good" threshold.
- **The earlier single-run phone figure of 280 ms** was noise.
- **Size:** JS 262.5 → 263.7 kB; CSS 35.4 → about 35 kB. No new dependencies.
- **New images:** leopard 170 + 112 KB; posters about 60–120 KB each in webp, plus 360 px variants.

### Web Interface Guidelines findings: status

- Fixed:
  - The video now has a pause/play button.
  - `transition-all` was replaced with listed properties.
  - Added a skip link.
  - `translate="no"` on the wordmark.
  - The logo strip pauses on tap and keyboard.
  - Dialogs have `overscroll-behavior: contain`.
  - Focusables have a scroll margin.
- Unchanged by decision: the preview card's mouse-only duplicate, the `flex-grow` tiles (approved interaction), and the browser's default focus ring on white buttons (visible).

### Lint and types

- `npm run lint` (oxlint): 0 errors and 2 warnings, both from before Phase 00: an unused `link` parameter in Peek, and the `src` export in `Sections.jsx`.
- Type checks: not applicable (plain JavaScript).

## Design review council (Phase 00 §41)

Each review is one pass over the after-sheets (1440, 820, 390), the verify results and the measurements above.

1. **Creative director.** Identity holds: black page, photography first, Albert Sans, the bird, calm motion.
   - The shepherd and leopard tell a steadier story than the leopard-then-man-on-a-rock order before.
   - Weakest moment: the reel still shows the hero clip as a stand-in (a pale frame on phones) until the Vimeo trailer is public.
   - The atmosphere was rejected because it adds nothing. No further change.
2. **Senior visual designer.** Found that Made by people's title and words had different left edges (from before Phase 00), and fixed it.
   - The hero tagline and WhatsApp share a line at 16 sizes.
   - Posters are 2:3 with titles below. Jwala sits whole on black on purpose.
   - One heading size; the team grid is even.
3. **Motion designer.**
   - One easing token. Reveals animate opacity and transform only.
   - Cherenkov runs once and doesn't replay. The logo strip waits to be seen and can be paused.
   - Reduced motion: numbers shown, video still, logos still.
   - No ambient layer was added.
4. **Mobile UX.**
   - At 320 and 390: two-column team, four-column posters, the WhatsApp icon alone, and the leopard in its portrait crop.
   - 44 px targets on the pause, WhatsApp and menu buttons. No sideways scroll at 16 sizes.
   - Accepted: Madagascar Film wraps on phones.
5. **Frontend performance.** See the table: phone LCP is slightly better and CLS about 0. One 70 ms task (minor). No new dependencies.
6. **Accessibility.**
   - Contrast was measured behind every line of copy on a photo:
     - Made by people failed at 2.1:1 and was fixed to ≥ 6.5:1 at four widths.
     - Everything else is 6.7–21:1.
   - Skip link first on Tab. Pause controls for both looping elements. Screen-reader numbers, visible focus, native dialogs.
   - Not done: a VoiceOver pass, and Safari.
7. **QA and regression.**
   - Verify is green at 150 checks, and lint has 0 errors.
   - Before and after sheets were compared at 390 and 1440. Every visible difference is a requested one: hero button removed, numbers, Netflix centred, shepherd, film order without Canon, reel on top, phone gradient, two-column team, leopard ending.
   - No unrequested change was found.
   - Film playback: Gandhada Gudi opens its YouTube embed and Homecoming its Vimeo embed. Kali has no play button.
8. **First-time visitor.**
   - What they do is clear by the second screen: "An independent creative collective", "Your story, brought to life", Films / AI / Branding / Production.
   - Trust comes from real client logos and the numbers. The work is one click away (Our work → reel), and WhatsApp is always on screen.
   - Possible confusion: the reel replays the hero clip, until the trailer is public.
   - Nothing feels overdesigned.

## Quality gates (Phase 00 §42)

| Gate | Status | Evidence |
|---|---|---|
| 01 Environment | PASS, with a limit | Repository `/Users/akshay/Documents/Website`, branch `haaruve-development`. Node 24.20.0. Playwright 1.64.1 Chromium. Models: Opus 5.5, with a Sonnet 5.5 stretch earlier. WebKit and Firefox are not installed. |
| 02 Skills | PARTIAL (corrected 5 Dec) | Installed and audited. The 4 Dec claim "documentation read" was wrong for most skills; `SKILL.md` files were read on 5 Dec, support files not. See `LEARNING.md`. |
| 03 Research | PASS, with a limit | 17 reference pages; Apple HIG and FWA could not be inspected (see Research). |
| 04 Preservation | PASS | Backup zip (it rebuilds to the live hashes); assets only added; baseline shots and performance; protected elements in the brand skill. |
| 05 Design intelligence | PASS, with a deviation | Brand skill written to `foldcraft-hero/docs/haaruve-brand/` because `.claude/skills/` is blocked for this session; CLAUDE.md preserved and extended. |
| 06 Existing feedback | PASS, except Flipkart (BLOCKED) | Implementation checklist above. |
| 07 Atmospheric quality | PASS (original kept, with justification) | `audit/atmosphere/`. No layer exists, so films, faces and posters are untouched and playback is unaffected. |
| 08 Responsive layout | PASS | 16 sizes from 320×568 to 1920×1080, portrait and landscape. No sideways scroll; titles unclipped in the section shots; nav works. |
| 09 Accessibility | PASS, with a limit | Keyboard, focus, measured contrast, controls, reduced motion, pause controls. No screen-reader run. |
| 10 Performance | PASS | Before and after above. Images webp; video unchanged (0.9 MB); opacity/transform only; 6 new image requests; one 70 ms task; no material regression. |
| 11 Functional testing | PASS, with a limit | Nav destinations; Film and Production expansion; poster players; contact, email and phone links; WhatsApp URL; scroll landing; no page errors. Embeds need the network, so playback itself was not run. |
| 12 Visual regression | PASS | Before and after sheets compared; no unrelated change; protected content and identity intact. |
| 13 Final review | PASS | Build succeeds; lint has 0 errors; types not applicable; tests pass; 8 reviews done; no unresolved introduced critical defect; limitations listed; checklist complete. **Corrected 5 Dec: PARTIAL.** The checklist was not complete: Lighthouse, parts of the research and several document items were not done, and a later pass found accessibility defects. See `LEARNING.md`. |

## Internal design scorecard (Phase 00 §43): an internal rubric, not an independent rating

| Category | Weight | Before | After | Why |
|---|---:|---:|---:|---|
| Brand identity preservation | 12 | 8 | 8.5 | Same identity. Original posters replace made-up artwork. |
| Cinematic storytelling | 10 | 7 | 8 | Shepherd early, leopard and a question at the end, reel right under its heading. |
| Visual sophistication | 10 | 7 | 8 | Eased fades with no seams, the Cherenkov detail, aligned edges. |
| Typography | 7 | 7.5 | 8 | Number, unit and plus set apart. One heading size kept. |
| Spatial composition | 7 | 6 | 8 | About screen balanced (it was 40 px above / 214 px below). |
| Mobile experience | 12 | 6.5 | 8 | Two-column team, tagline on the WhatsApp line, the leopard's portrait crop, no gradient band. |
| Performance | 12 | 8.5 | 8.5 | LCP slightly better, one small task added; lab only. |
| Navigation and usability | 8 | 6.5 | 8.5 | Contact link added; Explore opens its tile; Our work lands on the reel. |
| Motion and atmosphere | 6 | 6.5 | 8 | One-time reveal; the strip waits and pauses; the canvas flock is gone; atmosphere tested and declined. |
| Accessibility | 6 | 6 | 8.5 | Pause controls, skip link, measured contrast fixed. |
| Media presentation | 5 | 7 | 8 | Original posters, Jwala whole. The reel is still a stand-in. |
| Technical reliability | 5 | 8 | 8.5 | A 150-check suite; lint 0 errors. |
| **Weighted total (out of 100)** | | **71.3** | **82.2** | |

What still holds the score back:
- The reel stand-in and the private trailer.
- Flipkart Film missing.
- The placeholder fourth team member.
- Safari, Firefox and screen readers untested.

## 6 December: contact closing credits

- verify ALL PASSED (Chrome, Chromium, Firefox, WebKit), face clear, axe 0 violations, package test clean. Not tried on a real phone or Safari. Published 1796515332-985a.

## 6 December: calm contact, heart footer, two logos

- verify ALL PASSED (Chrome, Chromium, Firefox, WebKit), face clear, axe 0 violations, package clean. Not tried on a real phone or Safari. Scaler and GoBrahma logos pending. Published 1796516295-af92.

## 6 December: systems pass

- content.js + ui.js split, one focus ring, 12px floor, logo pace, assets check, docs/SYSTEM.md. assets OK, verify ALL PASSED (Chrome, Chromium, Firefox, WebKit), face clear, axe 0, LCP 368ms desktop / 464ms phone (CPU x4). No real phone or Safari. Published 1796517703-6a17.

## 6 December: team redesign and film titles

New `src/People.jsx`; content in `src/content.js`. verify and face pass in Chrome, Chromium, Firefox and WebKit; axe 0 violations; `team.mjs` ten widths, no overflow. Open: no photo for Ajaneesh; credits to confirm (see V2_NOTES).

## 6 December: team polish, logo order, prism tile

verify, face pass in Chrome, Chromium, Firefox, WebKit; axe 0 violations. Not checked on a real phone or Safari.

## 8 December: headings, ribbon, gradients, leopard fit

verify and face pass in Chrome, Chromium, Firefox and WebKit (one WebKit scroll check failed once and passed on rerun); axe 0 violations; leopard.mjs ok at eleven landscape sizes.

## 8 December 2026, write-ups round
- verify: Chrome, Chromium, Firefox passed. WebKit: one failure, "Our work lands on the reel" (measured mid-scroll; four timed reruns landed correctly).
- axe 0 violations, face check clear, assets OK, framed (artifact) dialog OK.
- Not checked: real phones, real Safari, delivery to the new email address.
- 8 December, logos: verify (Chrome), axe and assets passed; strip screenshots viewed at 1440.
- 8 December, cyclist round: verify passed in Chrome, Chromium, Firefox; WebKit only the known menu-jump timing failure. Face (3 engines), axe, assets, framed OK. Not checked on real phones.
- 8 December, laurel round: verify and face passed in Chrome, Firefox, WebKit; axe, assets, framed OK. Not checked on real phones.
- 8 December, gold laurel round: verify passed in Chrome, Firefox, WebKit; face, axe, assets, framed OK. Videos not played; not checked on real phones.
- 8 December, TIME logo and posters: verify passed in Chrome, Firefox, WebKit (WebKit reel timing failed once, passed on rerun); face, axe, assets, framed OK. Videos not played; not checked on real phones.
- 8 December, captions and team round: verify passed in Chrome, Firefox, WebKit; face, axe, assets, framed, laurel (11 sizes) OK. Videos not played; not checked on real phones.
- 8 December, phone autoplay: autoplay.mjs passed in Chrome and WebKit with refusal simulated; verify, face, assets OK. Not checked on a real phone in Low Power Mode (no Xcode, so no iOS Simulator).

## 15 Dec 2026 - autoplay always, portrait tint
- Landing film and Previous work reel start by themselves and loop on phone and desktop, including with Reduce Motion on
  (it used to switch autoplay off, the likely cause of "I had to tap"). Retries on canplay, tab return and the first touch,
  click or key anywhere. 2G now gets the 720p film. Reel preloads metadata and plays at 20 percent in view.
- Founder portraits: owner corrected this (same day). They stay black and white at rest; colour appears only on mouse hover and is
  30 percent richer than before (saturate .65 to .85). No tint at rest, no per-photo settings. Associates unchanged.
- QA: new audit/qa/reel.mjs and smooth.mjs; autoplay.mjs and verify.mjs updated (reduced motion now plays). Chrome and
  WebKit: autoplay 10/10, reel 6/6, verify ALL PASSED, assets OK. Lab scroll: 0 frames over 33 ms, CLS 0. Real phones and
  iOS Low Power Mode not tested here.

## 15 Dec 2026 (evening) - About, wordmark, blend, portraits, fireflies, See the work, footer
- About (desktop): larger fluid text, wider measure, faint radial light. Phone unchanged.
- Nav wordmark: pure white (RGB 255), 10px tall (was 12-14px); cream original kept in media-source/replaced.
- Associates to "Ready to take flight?": longer eased fade; fireflies rebuilt as 9 wandering lights (glow on/off, drift up toward the associates), 6 on Contact; none with reduced motion.
- Akshay: new colour portrait (original kept in media-source/replaced/akshay-before); hover saturation 0.9; others 0.85; black and white at rest.
- See the work in all four Horizon tiles now goes to #reel (Previous work); tested on desktop and phone.
- Footer: HAARUVE text replaced by the white wordmark at 60% opacity, same baseline as the two lines beside it.

## 16 Dec 2026 - Sudeep portrait tone
- Tone curve so blacks and midtones match Pratheek (p1 33 to 14, median 97 to 109). Original in media-source/replaced/sudeep-before.

## 16 Dec 2026 - Jwala poster
- Owner asked: 30% brighter, 20% more contrast (around the poster average). This replaces the earlier "never brighten Jwala". Original in media-source/replaced/jwala-before.

## 16 Dec 2026 - Aadya portrait
- Cropped a little closer (770x963 from 900x1346); hover saturation 1.02 (was .85). Original in media-source/replaced/aadya-before.

## 16 Dec 2026 - Beyond the frame, second image set
- Owner supplied a new wide and vertical pair; same file names and sizes. Portrait framing object-[58% 58%]. Previous set in media-source/replaced/frame-before-2.

## 16 Dec 2026 - Load optimisation
- Hero films re-encoded (x264 CRF 24, SSIM 0.995-0.996), about half the size; originals in media-source/replaced/video-before-opt.
- Previous work video: preload none, starts loading one screen before it is reached.
- Lab, first screen: phone 12.5 MB to 2.6 MB, desktop 17.1 MB to 4.6 MB. Scroll 0 frames over 33 ms, CLS 0.

## 16 Dec 2026 - Sharper images
- Beyond the frame: 2x upscale of the supplied 1672 px images with Photoshop Preserve Details 2.0 (local); now up to 3344 wide / 1882 tall, masters in media-source/frame-*-2x.png. These are upscales, not higher-resolution originals.
- Aadya re-cropped from the 1070x1600 original (915x1145).

## 16 Dec 2026 - Video quality
- Reel: the 7 Mbps master from the editing library (stream copy, was 3 Mbps). Landing 1080p: re-encoded from the masters, CRF 21.
- Every screen, phones included, plays 1080p; 720p only for Data Saver or a slow connection. Reel poster now 1920x1080.
- Jwala poster: a further +60% contrast and +30% brightness (owner), applied from the original; previous step in media-source/replaced/jwala-v2.
- Jwala poster: highlights cut (top 5% from 243 to 206), +20% contrast, soft shadow toe; previous version in media-source/replaced/jwala-v3.

## 16 Dec 2026 - Beyond the frame, third image
- Owner chose the diving-turtle wide (bluer render). Phone: the first vertical, colour matched to it, with dark ceiling added on top (941x2040) so nothing is cropped on phones; portrait object-[58% 72%]. Both 2x with Photoshop. Previous set in media-source/replaced/frame-before-3.
- Jwala poster redone from the original (the stacked versions looked fake): +20% brightness, +30% contrast, highlights -10%, saturation -5%. Previous in media-source/replaced/jwala-v4.

## 16 Dec 2026 - Project Fluid
- See audit/fluid/REPORT.md: scroll snap removed, AV1 films, stall fallback fixed.

## 17 Dec 2026 - Mobile-first round
- See audit/MOBILE_FIRST_REPORT.md.

## 17 Dec 2026 - UX audit
- HAARUVE_UX_AUDIT.md; fixes: touch targets, Let's Fly contrast shade, structured data.
- Landing line "Films · Branding · AI · Production" (approved) on frosted glass; removed the last two fades (Epic worlds bottom shade, Ready to take flight top and bottom). verify.mjs hero test updated.
- About page: owner copy (Born in Bengaluru...), larger type scaled by width and height so it fills phone, tablet, desktop. Landing cue redesigned: hairline-divided line + frosted-glass "Let's Fly" pill. Tests updated (headline, hero words; About headline exempt from the no-full-stop test).
- About: headline restored to "An independent creative collective"; owner copy (Born in Bengaluru... Haaruve. I will fly.) as subtext in the original type style, last line bold; tablet type scales with height. Tests restored (headings, full-stop rule).
- About: copy in two blocks (large "Born in Bengaluru" line + one paragraph ending bold), scroll-linked settle animation (blur to sharp, tracking closes, none with reduced motion); numbers band and logo band 20% bigger with content. CLS journey 0.016.
- About: opening line back to the paragraph style (same size and weight as "We tell stories"); stat labels kept on one line on phones.
- 17 Dec refinement (partial): header precise edge with hairline, no fade; stats and logo bands equal height, one ground, one hairline; reel control small bottom-right below 1024; fluid CTA height token; founders stacked below 768. Not done: transitions A/B/C, preview comparison, full 45-point audit, matrix of 18 widths, Firefox, perf before/after.

## 17 Dec 2026 - Refinement round 2 (branch refinement)
Rounded chapter reveal at hero-About and About-Epic worlds (`--chapter-r`), logos sized by ink (`INK`), stat labels no longer clip at 320/360, poster controls 24-32px, phone radius unified, touch-action and overscroll rules, image dimensions. Tests: Chrome/WebKit verify and mobile-first, Firefox verify, assets, budget, axe, 18-width matrix. See HAARUVE_REFINEMENT_REPORT.md.

## 17 Dec 2026 - Round 3 (branch refinement)
Founders three across at every width with one tap-open panel on phones (owner); dead `max-md:` classes replaced (raw screens disable max-* variants); Previous work: Sharavati/Emids and Homecoming/Airaa swapped, four rows open per width. New `audit/qa/devices.mjs` (8 real phone profiles). All suites pass in Chrome, WebKit and Firefox. iOS Simulator unavailable (no Xcode). Kehaan waits for LinkedIn sign-in.

17 Dec 2026 (late) - Kehaan Saraiya added from his LinkedIn (owner screenshots): photo cropped inside the profile ring, outside corners filled white, highlights eased to sit with the other associates; role stays Artist; work Killer Soup on Netflix and SARJAA; PETA Vegan Fashion Award. Source is 499x412, so the portrait is a 2x resize of a 232x290 crop.

17 Dec 2026 (late) - Rooting for Roona: new owner poster (1024x1536) exported as p-roona.webp 720x1080 (53 KB) and p-roona-360.webp (20 KB); old pair kept in media-source/replaced/roona-before/. Indiverse poster still to come.

17 Dec 2026 (late) - Indiverse Slate: new owner poster (1024x1536) exported as p-indiverse.webp 720x1080 (77 KB) and p-indiverse-360.webp (28 KB); old pair kept in media-source/replaced/indiverse-before/.

## 17 Dec 2026 (night) - pages that hold, scroll lag, landing cue, Previous work rows
Owner: pages never feel like one full page (Epic worlds never "ends"), scrolling laggy next to apple.com, Let's Fly
pill too big, the line could be quieter, maybe snap; Previous work: See more on desktop, at most two rows. Plan:
docs/EXECUTION_PROMPT_2026-12-17_pages_scroll_landing.md.
- Measured first (Chrome trace, wheel steps of 120 px every 33 ms, 1920x1080 at 2x, real M4 GPU): 60 fps, nothing
  dropped, but 16-21 scrolling frames per run were "partial" (the main thread missed the frame) and 2-3 showed missing
  content. Switching suspects off one by one: the scroll-linked title rise alone caused all of it. Wheel-to-screen
  latency 31.5 ms median, the same as apple.com's home page (31.8 ms) in the same test.
- Titles now rise once when they come into view (IntersectionObserver + paused CSS animation): time-based, so no
  scrolling frame waits on them.
- Pages hold: the landing film (and cue), Epic worlds, Beyond the frame (wide screens) and the finale stay still while
  the next page slides over them with the rounded edge (About, Horizon, Our work, Contact). First built with scroll
  timelines; those turned out to be silently off inside overflow-hidden sections, and once working they put the main
  thread back in about 100 scrolling frames per run (16-18 partial, 2-3 with missing content), so they were replaced by
  position: sticky (each held page shares a parent with the page covering it) and, for the landing film and cue, fixed
  layers cut to the header by clip-path: inset(0). Both measured on a bare page and on the site: 0 frames touched by the
  main thread. A held page is one rounded edge taller than the screen, so the next page never peeks in at rest; Horizon
  is at least a screen tall with its title and tiles centred. Keyboard focus that lands on a covered held page (Shift+Tab
  back) brings that page back to the top (main.jsx). The landing film's pause-when-out-of-view now watches the header,
  since the film itself is fixed. No snapping: it was removed on 16 Dec because a wheel gesture travelled 0 px; holding
  gives the whole-page feel without touching the wheel.
- After (1920x1080 and 1440x900 at 2x): 0 frames touched by the main thread, 0 missing content, latency unchanged at
  31.9/49.2 ms (p50/p95). apple.com in the same test: 0 and 0, 30.4/47.3 ms.
- Found while doing it: the photo "settle from 112%" zoom has not run since V4 (overflow-hidden). Removed, so the look
  stays what the owner has seen; brand skill and SYSTEM.md updated.
- Landing cue: pill 36 px with a mouse (44 px on touch), 14 px text, lighter glass; the line 12-13 px at 70% white;
  32 px above the screen's bottom edge. Line and pill centres measured equal to the page centre at 390-2560.
- Previous work: two rows open on desktop (5 across, 10 films) with See more; four rows on tablets and phones. Posters
  that See more adds rise one after another (Poster `arrive`).
- Tests: verify.mjs expects two open rows and See more on desktop, finds sections anywhere in main (held pages now
  share a parent with the page covering them), and clicks Explore with Epic worlds on screen; mobile-first.mjs expects
  the 36 px pill with a mouse, 44 px on touch, centred; new audit/qa/pins.mjs (Chrome, WebKit, Firefox): the landing
  film pauses once the header is gone and resumes, and keyboard focus on a covered held page brings it back (keyboard
  only: a tap on Let's Fly focuses the link in Firefox and must not pull the page back mid-scroll, which the suite caught).
- Not checked: a real 120 Hz screen, Safari on a real Mac trackpad, a physical phone.

## 18 Dec 2026 - About copy
- Owner's new About copy: "We believe there’s never a limit to how far an idea can fly." replaces "Everything we do begins
  with a simple belief: there’s never a limit…". Set as the owner pasted it, one paragraph each: Born in Bengaluru / We
  tell stories… / In Kannada, that belief has a name. / Haaruve. I will fly. (bold). Same design, sizes and spacing.
- A typeset redesign of About (meaning-based line breaks, a larger belief line, the WhatsApp button stepping aside over
  About) was built and tested, then discarded at the owner's request before commit.
- mobile-first.mjs reads the bold line as the last About paragraph.
- Checked: verify (Chrome), mobile-first (Chrome, WebKit, Firefox), About lines at 320-2560. The WhatsApp button still
  sits over the numbers on some phones, as before.

## 18 Dec 2026 - menu over the landing cue
- Phone menu: the "Films | Branding…" line and Let's Fly pill showed through the open menu (both z-20, cue later in the page). Menu is now z-[25]. Checked at 320, 390, 430: the cue is under the menu.

## 19 Dec 2026 - only the landing page holds
- Owner: keep the hold-and-slide-over only from the landing page to the second page. Removed `.pin` from the shepherd page (Horizon to horizon slides over it) and from the finale (Contact slides over it), and `.pin-wide` from Beyond the frame (Our work slides over it). Those pages now scroll normally; the overlap and rounded edges are unchanged.
- pins.mjs no longer checks the Epic-worlds hold. Checked: build, pins (Chrome), verify (Chrome), no sticky element left in main. Not checked: WebKit and Firefox, a real phone.

## 19 Dec 2026 - About: one paragraph
- Owner: "Born in Bengaluru…", "We tell stories…" and "In Kannada, that belief has a name." now read as one paragraph; "Haaruve. I will fly." stays its own bold line. Words bound with no-break spaces ("We tell", "We believe", "In Kannada", "an idea can fly") so no line ends on a lone "We" or starts with a stray word. Same sizes, width and centring.
- Checked: verify and mobile-first (Chrome); screenshots at 1440, 820, 390 (4, 4 and 6 lines). Not checked: WebKit, Firefox, 320 and 2560.

## 19 Dec 2026 - film role lines from YouTube
- Owner: the line under each film title ("Trailer and film edit from assembly to picture lock…") now comes from that film's YouTube description, not our own wording. 11 films get a one-sentence line drawn from the description (Gandhada Gudi, Rooting for Roona, Wild Karnataka, Jwala, Indiverse Slate, Madagascar, JLR Sharavati, Emids, Fringeford, Kali, A Coast for Us). The old role lines were removed from every film.
- Films whose YouTube page has no description (Flipkart, BMW X5, Hello Tempayy, Homecoming, Airaa, Nothing On My Mind, ArcFront, Bhakti Taranga, MY20, Yuva Dasara) show no line rather than an invented one. Srishti and Rishab Shetty keep their own `brief`, which already takes the place of this line. Shikshana is on Vimeo (not read).
