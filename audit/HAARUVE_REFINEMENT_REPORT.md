# HAARUVE V6 - Cinematic Experience Refinement report (17 Dec 2026)

Nothing here is pushed or live. Work is on branch `refinement` (on top of `mobile-first`) in `~/Desktop/HAARUVE_GitHub`; the private preview is "HAARUVE V6 review". All tests are lab runs (Playwright on one Mac), not real devices.

## What changed
| Phase | Change |
|---|---|
| 01 tokens | `--cta-h` (44-56px) and `--chapter-r` (12-36px) in `src/index.css`; every CTA uses `--cta-h`. |
| 02 CTAs | No circular CTAs exist: all four primary CTAs are pills of one height (44h at 320-390, 46 at 820, 51 at 1440). Circles are only WhatsApp (44) and the expand chevrons (44), measured. |
| 03 header | One hairline glass bar, no scrim, mask or fade; verified over dark and bright footage (`audit/screens/after/states/*-header-*.png`). |
| 04 transitions | Measured every boundary (`audit/transitions/edges.txt`), rendered A cut / B rounded reveal / C inset (`compare-390.png`, `compare-1440.png`). Chosen: **B** at hero to About and About to Epic worlds (dark to bright photo, the only real contrast cuts), radius `clamp(12px,2.6vw,36px)`; **A** (plain cut) everywhere else because the neighbours are black to black. C rejected: it shows black gutters beside the photo. |
| 05 bands | Stats and logo bands share one height; logos now sized by measured ink (`INK` in `content.js`), so wide wordmarks and tall seals read equally big; stat labels never clip (fixed at 320 and 360). |
| 06 media controls | Poster play indicators 24px (phone) to 32px, bottom-right on touch, hidden when playing; reel indicator small bottom-right below 1024px. |
| 07 Previous work | Heading, spacing and poster ratio (0.67 everywhere) audited; phone portrait radius unified with tablet. |
| 08 team | Stacked rows with About/Less toggle below 768px, three columns above; 44px toggles with `aria-expanded`. |
| guidelines | `touch-action: manipulation`, no tap highlight, `overscroll-behavior: none` for fine pointers, image dimensions, Close hover. |

## Evidence
- Matrix, 18 widths 320-2560, portrait and landscape: `audit/matrix-refinement.txt` - MATRIX ALL OK (no overflow, nav 72, bands equal, labels fit, Let's Fly on screen, team rows correct). The first run found 11 failures (stat label clip at 320/360, Let's Fly measured after scroll); label fixed, test corrected.
- Suites on the final build: Chrome and WebKit `verify.mjs` and `mobile-first.mjs` ALL PASSED; Firefox `verify.mjs` ALL PASSED; `assets.mjs` OK (143); `budget.mjs` 9 ok; `axe.mjs` 0 violations at 1440 and 390.
- Before and after sheets: `audit/screens/before-after/before-after-phone.png` and `-desktop.png`.
- Performance (lab, `audit/perf-before-refinement.json` vs `perf-after-refinement.json`): LCP 64 to 60 ms desktop, 196 to 204 ms phone at 4x CPU; CLS about 0; TBT 0 to 0 desktop, 10 to 14 ms phone; interaction 48 to 48 and 80 to 72 ms. Unchanged within noise, as expected for CSS-only changes.

## Findings register (refinement rounds 1-3, each confirmed by measurement or screenshot, all resolved)
1. Hero top scrim and the nav's masked fade read as a grey band over the film - one hairline glass bar instead.
2. Epic worlds kept a bottom fade into the next section - removed.
3. "Ready to take flight" kept top and bottom shades - removed.
4. Stats band and logo band were different heights - one height.
5. Stat label "Children reached" wrapped at 390px - nowrap and smaller phone size.
6. Stat labels still clipped at 320 and 360px (matrix) - wrap below 360, nowrap above.
7. Logos looked uneven: transparent padding in the files (ink 27-98% of canvas) - sized by measured ink.
8. Reel play button was a large centred bubble on touch screens - small, bottom-right.
9. Poster play indicators were 20px on phones - 24px.
10. Portrait corner radius differed by width (8 / 12 / 16px) - 12px phones, 16px from 640px.
11. Founders' links showed for closed founders on phones (class built in a string Tailwind never saw) - literal classes.
12. Every `max-md:` class in the project was dead: the raw `short` and `wide` screens switch Tailwind's max-* variants off - rewritten as `hidden md:block`.
13. Founders were one tall column on phones, against the brand rule ("never one tall single column") and the owner's wish - three across at every width.
14. Founders' craft and paragraph cannot fit a 83-119px column - moved to one panel under the row, with a notch to its founder.
15. The founder panel's links were reachable by keyboard while closed - the closed panel is `inert`.
16. Hero to About and About to Epic worlds were hard dark-to-bright cuts (edge RGB 28 vs 16; 17 vs 159) - rounded chapter reveal.
17. The hairline between hero and About doubled the new rounded edge - removed.
18. Let's Fly sat flush on the rounded edge - lifted by the radius.
19. No `touch-action: manipulation` on links and buttons - added.
20. iOS grey tap flash on every link - removed.
21. Rubber-band overscroll on desktop trackpads showed white behind the black page - `overscroll-behavior: none` for fine pointers.
22. Logo bird and wordmark images had no width and height - added.
23. The dialog Close button had no hover state - added.
24. Previous work order and open rows did not match the owner's 17 Dec order - Sharavati and Homecoming moved up, four rows open at every width, See more only where a fifth row exists.

Checked and not a problem: AV1 is only chosen when the device reports it can decode it (older iPhones get H.264); the UX audit's one console error is its own blocked-video test; axe's 53 colour-contrast items are "needs review" over video and photos, not violations.

That is 24 confirmed findings, not the 30 the brief asked for: the rest of the 45 areas were checked and passed, and none was padded in.

## Round 3 (17 Dec, evening): founders three across, Previous work order, real-phone profiles
- Who we are: three founders side by side at every width (83px portraits at 320, 106 at 390, 119 at 430). Phones show portrait, name and lead craft; a tap opens that founder's full craft, paragraph and links in one panel under the row, a notch points at them, the other two dim. From 768px, unchanged three columns. Pattern checked against Apple's leadership grid (photo, name, title; detail on tap).
- Previous work: Sharavati and Homecoming moved into the open rows (Emids and Airaa swapped down); four rows open at every width (8, 12, 16 or 18 posters), See more for the fifth row on.
- Real-phone profiles (`audit/qa/devices.mjs`, screenshots in `audit/screens/devices/`): iPhone SE (3rd gen), iPhone 13 Mini, iPhone 15, iPhone 16 Pro Max and iPad Mini on WebKit; Galaxy S8, Pixel 7 and Galaxy S24 on Chrome - film plays by itself, Let's Fly, menu, founders, Horizon tile and Back, no sideways scroll: DEVICES ALL PASSED.
- Suites on the final build: `verify.mjs` and `mobile-first.mjs` ALL PASSED in Chrome, WebKit and Firefox; matrix (18 widths, both orientations) ALL OK; assets OK (143); axe 0 violations.

## Remaining limitations
- The iOS Simulator could not run: this Mac has only the Xcode command-line tools. Install Xcode (Mac App Store), then run `sudo xcode-select -s /Applications/Xcode.app/Contents/Developer`, to test in real iOS Safari. The device profiles above use each phone's real screen, pixel density, touch and user agent, but on desktop WebKit and Chrome engines.
- No physical phone, no in-app browsers (Instagram, WhatsApp).
- Kehaan's photo and details wait for a LinkedIn sign-in in the browser pane (LinkedIn shows a sign-in wall; nothing public was found).
- Only Apple's leadership page was fetched as a reference; the brief's other sites and extra skills were not.
- The nav stays 72px (section padding depends on it). Short landscape phones crop the film hard.

## Deployment procedure (only when the owner says "push it live")
- Live repository `~/Desktop/HAARUVE_GitHub` (GitHub `haaruve/haaruve`), branch `main`; GitHub Actions publishes `main` to https://haaruve.github.io/haaruve/ on every push.
- Branch `refinement` is built on `mobile-first`, so merging `refinement` brings both.
1. GitHub Desktop: open HAARUVE_GitHub, switch to `main`.
2. Branch > Merge into current branch... > `refinement` > Merge.
3. Push origin.
4. github.com/haaruve/haaruve > Actions: wait for the Pages run to go green (about 2 minutes).
5. Open the live site in a private window on a phone and a laptop: film plays, Let's Fly scrolls, founders tap open, a Horizon tile opens and Back closes it.
- Roll back: GitHub Desktop > History > right-click the merge commit > Revert changes in commit > Push origin. The last live commit before this round is `e28bdf1`.
- Manual upload instead: `exports/haaruve-refinement-deploy-2026-12-17-r3.zip` is the built `dist/`; its contents go at the site root.
