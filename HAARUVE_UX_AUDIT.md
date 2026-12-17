# HAARUVE UX audit - 17 December 2026

Register for the 30-point audit. Statuses: verified fixed, already passing, partly verified, **not verified** (needs people or a real device), unresolved. Nothing here was tested on a real phone, in an in-app browser, or with real visitors. "Lab" means Playwright on one Mac.

Re-run: `npx vite build`, then `CHANNEL=chrome node audit/qa/ux-audit.mjs`, `audit/qa/verify.mjs` (also with `BROWSER=webkit`), `audit/qa/mobile-first.mjs`, `audit/fluid/budget.mjs`. Reading list in the brief (NN/g, Apple HIG, web.dev, WCAG) was not studied page by page; checks come from the principles named in it.

| ID | Principle | Severity | What was found / done | Evidence and limits | Status |
|---|---|---|---|---|---|
| 01 | Information scent | Low | Horizon tiles now carry a supporting line; Let's Fly has an accessible name that contains its text. | Heuristic pass only; no unfamiliar visitor asked. | Not verified with people |
| 02 | Banner blindness | Low | Logo ribbon and numbers are plain bands, not boxed promos. The green WhatsApp button is the only promo-like element and is the contact path. | Judgement from screenshots. | Already passing (heuristic) |
| 03 | Hidden navigation | Moderate | Menu icon on phones (approved). Contact reachable at any depth through the always-visible WhatsApp button. | Menu open/close and nav order tested. Recognition of the icon not tested. | Not verified with people |
| 04 | Weak signifiers | Moderate | Poster play icons, tile arrows and chevrons are visible on touch. Film titles on Our work are real buttons. | Tap targets measured. | Verified fixed (lab) |
| 05 | Cognitive overload | Moderate | One focus per frame by design (hero, intro, interlude, tiles). | Not measured. | Not verified |
| 06 | First-impression ambiguity | High | The landing screen has the wordmark and Let's Fly only; what HAARUVE does appears on the next screen. Kept by the owner's rule. | Five-second test not run (needs people). | Unresolved - brand decision for owner |
| 07 | Visual grouping | Low | Associate details sit under their own portrait; tiles aligned in a grid. | Screenshots at 320, 390, 1440. | Already passing (heuristic) |
| 08 | Scroll fatigue | Moderate | Phone page is 11.8 screens, desktop 12.2; five are full-screen pictures (hero, story, Epic worlds, Beyond the frame, Ready to take flight). | Measured. Not changed: cinematic by design. | Documented - decision for owner |
| 09 | Dead clicks | Moderate | Let's Fly hit-tested: the tap lands on the link, not the film layer. Portraits are static and not styled as links. | Not every image tapped. | Partly verified |
| 10 | Rage clicks | Moderate | Slowest interaction 48 ms across menu, See more and accordion taps at 4x CPU. | Playwright event timing, phone profile, this Mac. | Verified (lab) |
| 11 | Quick backs | Moderate | Film and project links covered by the existing suite (ArcFront opens its own video). | Not every destination checked against its label. | Partly verified |
| 12 | Hover dependency | High | Hover previews and colour only with a fine pointer; play icons always shown on touch. All suites run with touch emulation. | No element-by-element hover audit. | Already passing (partial) |
| 13 | Touch targets | High | Found 22px film-title buttons and 32px profile links on a phone. Titles now have 44px hit height; profile links keep a 32px look with a 44px-tall hit area (36 wide). | Measured by script; extra hit area is CSS, not tried with a finger. | Verified fixed (lab) |
| 14 | Accidental overlay dismissal | Moderate | Browser Back closes the film dialog; Escape tested earlier. | Android Back, iPhone swipe, rotation not tested. | Partly verified |
| 15 | Scroll-position loss | High | Opening and closing a film moved the page 0 px. No unload handlers (back/forward cache not blocked by us). | Cache restore itself not tested. | Verified (lab) |
| 16 | Accordion disorientation | Moderate | Opening an associate keeps all portraits the same size; text opens in the flow; chevron stays. | mobile-first.mjs at 320, 390, 768, 1440. | Verified fixed (lab) |
| 17 | Thumb reach | Moderate | Let's Fly bottom centre; menu top right; WhatsApp bottom right. | Not tested one-handed. | Not verified |
| 18 | Viewport instability | Moderate | No 100vh anywhere; sections use svh, dialog uses dvh. | Address-bar collapse needs a real phone. | Not verified on device |
| 19 | Sticky occlusion | Moderate | Scrolled the whole phone page: the WhatsApp button covers no link or button. | 390 px only. | Verified (lab) |
| 20 | Hidden horizontal content | Low | Only the logo strip moves sideways; it is decoration with a pause control. Nothing essential needs a swipe. | Reviewed in code. | Already passing |
| 21 | Breakpoint blind spots | Moderate | No sideways scroll at any width from 320 to 1920 in steps of 40; landscape phone covered by the suite. | Wrapping and crops between steps not inspected. | Partly verified |
| 22 | Text reflow | Moderate | No sideways scroll with WCAG text spacing applied or with text at 200%. | Clipping not inspected visually. | Partly verified |
| 23 | Dynamic contrast | High | Measured every frame behind Let's Fly: on desktop 22 of 234 frames fell under 4.5:1 (worst 1.8:1, the white bird tail). Added a small local dark shade behind the text, no section gradient. | Not re-measured on frames after the fix (estimate about 7:1); phone and logo area also dip for 2 to 3 frames at the loop's grey wipe. | Fixed - estimate, re-measure on device |
| 24 | Motion discomfort | Moderate | Reduced motion: no running animations at all. Films autoplay by the owner's rule, with a pause control. | Chrome only. | Verified; deviation is the owner's rule |
| 25 | Layout shift | Moderate | CLS 0.000 over a journey of scrolling, opening accordions and the menu (phone, 4x CPU). | Lab. | Verified (lab) |
| 26 | Main thread | Moderate | 0 frames over 33 ms scrolling; slowest interaction 48 ms. | Lab; no field data. | Verified (lab) |
| 27 | Resource contention | Moderate | One hero video, no duplicate requests, reel loads on approach (round before). | Lab. | Verified (lab) |
| 28 | Graceful degradation | High | Video blocked: poster stays, Let's Fly and the page work. | Blocked images, failed embeds, slow network not run. | Partly verified |
| 29 | Conversion and trust | Moderate | WhatsApp reachable in one tap from anywhere; studio work and previous team credits are separate sections. | No prospective-client test. | Not verified with people |
| 30 | Deep links and sharing | Moderate | Title, description, Open Graph, Twitter, canonical and icon present. Added Organization structured data (name, site, logo, city only). Hash links kept. | Search results, WhatsApp and LinkedIn previews not seen. Film pages not built: needs routing. | Verified in source; previews not verified |

## Found beyond the checklist
- **E1 (moderate, owner decision):** both landing films end on a light grey wipe and restart on black feathers, a flash at every loop. Owner chose to leave the films. The grey frames are also what drops contrast for 2 to 3 frames behind the logo.
- **E2 (moderate, unresolved):** one repeat desktop visit on the live site played the 720p film; not reproduced in later traced runs.
- **E3 (low):** the landing screen now carries words (Let's Fly), which overrides the earlier "film only" rule, at the owner's request.
- **E4 (low, fixed earlier):** scroll snapping stopped mouse-wheel scrolling (see audit/fluid/REPORT.md).

## Visitor scenarios
A simulated walkthrough by me, not user testing. Clear: films, team, contact (WhatsApp in one tap), slow network (poster stays), interrupted visit (scroll position kept). Uncertain without people: the impatient and international visitors (the landing screen names nothing), one-handed use.

## Scorecard (internal, my judgement, not a certification)
Criteria: a dimension scores higher with measured evidence of the behaviour, lower with known failures or no evidence. "Before" is the live site at the start of Project Fluid (`b7d8e82`).

| Dimension | Weight | Before | After | Why |
|---|---|---|---|---|
| Mobile usability | 15% | 6 | 7.5 | Targets fixed, Let's Fly, associates grid. No device test. |
| Discoverability | 10% | 5 | 7 | Let's Fly, tile lines, structured data. |
| Visual design | 10% | 7 | 7.5 | Clean cuts. Judgement. |
| Scrolling smoothness | 10% | 4 | 9 | Snap removed: wheel 0 to 300 px; 0 slow frames. |
| Loading performance | 10% | 6 | 8 | First screen halved; lab only. |
| Navigation clarity | 10% | 6 | 7 | Let's Fly; menu unchanged. |
| Typography | 5% | 7 | 7 | Unchanged. |
| Accessibility | 10% | 7 | 7.5 | axe 0 violations; contrast fix; manual checks pending. |
| Interaction responsiveness | 5% | 8 | 8 | 48 ms slowest, 4x CPU. |
| Cinematic immersion | 5% | 7 | 7 | Loop flash left as is. |
| Content clarity | 5% | 6 | 7.5 | New intro and tile lines. |
| Contact and conversion | 5% | 7 | 7 | Unchanged. |
| **Weighted total (out of 100)** | | **62** | **76** | |

Not covered by the score: all "not verified" rows above, real-device behaviour, field data.
