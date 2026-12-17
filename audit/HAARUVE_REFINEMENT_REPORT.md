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

## Additional issues found
1. Stat label wrapped or clipped at 320/360 - fixed.
2. Logo sizes looked uneven because of transparent padding in files - fixed by ink measurement.
3. Poster play indicators 20px on phone - raised to 24px.
4. Phone portrait radius differed (8 vs 12 vs 16) - unified.
5. Hairline between hero and About duplicated the new rounded edge - removed.
6. Hero cue sat flush against the new rounded edge - lifted by `--chapter-r`.
7. No touch-action, tap highlight or overscroll rule - added.
8. Logo-bird and wordmark had no width and height - added.

## Remaining limitations
- No real iPhone, Android, Safari or in-app browser testing; WebKit and Firefox are Playwright builds. Firefox ran `verify.mjs` only, not `mobile-first.mjs`.
- Research sites (Apple, Pentagram and so on) were not fetched; the extra skills in the brief were not installed. Skills actually used: web-design-guidelines, frontend-design, design-taste, webapp-testing patterns (Playwright).
- Not every one of the 45 audit areas could be tested separately; the findings above are the ones measured and confirmed, which is fewer than the 30 asked for in the brief.
- The nav stays 72px (section padding depends on it).
- Short landscape phones (height 320-480) keep the first screen, but the film is cropped hard.
- Deploy ZIP `exports/haaruve-refinement-deploy-2026-12-17.zip` is the dist for GitHub Pages.
