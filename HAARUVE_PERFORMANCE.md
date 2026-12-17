# HAARUVE performance standards

Rules for every future change. Evidence: `audit/fluid/REPORT.md`.

1. **Native scrolling. No scroll snapping, no smooth-scroll library.** Snapping made a mouse-wheel gesture travel 0 px.
   Every scrolling frame must stay on the compositor: Chrome's trace reports `PipelineReporter` frames with a scroll
   state other than `SCROLL_NONE` when it does not. Scroll-linked titles and pages held with a scroll timeline broke
   this (17 Dec 2026); pages held with `position: sticky`, or a fixed layer under `clip-path: inset(0)`, do not.
2. **Films:** encode with `media-source/encode.sh` from the master (never edit the master). Ship AV1 + H.264; the page
   picks AV1 only where the device decodes it in hardware (`AV1` in `src/ui.js`).
3. **Quality floor:** VMAF 95+ mean (`audit/fluid/vmaf.py`), then look at the worst frame before accepting it.
4. **Budgets:** 10 s landing film <= 2.6 MB AV1 / 4.5 MB H.264. Checked by `audit/fluid/budget.mjs`.
5. Muted, `playsInline`, native `loop`. No JavaScript loop tricks: native seams measure one frame.
6. A film's last frame must flow into its first. Check the seam before export.
7. Poster = the film's exact first frame. Videos below the fold use `preload="none"` and load on approach.
8. Before shipping: `npx vite build`, then `audit/qa/assets.mjs`, `audit/qa/verify.mjs` (Chrome and WebKit),
   `audit/fluid/budget.mjs`.
