// The design system's shared pieces. Type sizes are in tailwind.config.js; the focus ring, motion easing and the .scrim
// fade are in index.css. See docs/SYSTEM.md.
export const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches

// AV1 films are less than half the download at near-equal measured quality (audit/fluid), used only where the device
// decodes them in hardware; everything else gets H.264.
export const AV1 = (await navigator.mediaCapabilities?.decodingInfo({ type: 'file', video: { contentType: 'video/mp4; codecs="av01.0.08M.08"', width: 1920, height: 1080, bitrate: 2e6, framerate: 24 } })
  .then((r) => r.supported && r.powerEfficient, () => false)) ?? false

// Page margins that line up with the nav, and one section padding.
export const WRAP = 'px-6 md:px-12 lg:px-16'
export const SECTION = `${WRAP} pb-16 pt-20 md:py-24`
// The line under a title.
export const BODY = 'text-balance text-base leading-normal md:text-[17px]'
// The main action: a white pill.
export const BUTTON = 'inline-flex h-[var(--cta-h)] items-center gap-2 rounded-full bg-white px-[calc(var(--cta-h)*0.55)] text-[clamp(0.875rem,0.8rem+0.25vw,1rem)] font-medium text-black transition-transform duration-300 hover:scale-105'
// Hidden until a keyboard reaches it.
export const SKIP = 'sr-only rounded-full bg-white text-sm font-medium text-black focus:not-sr-only focus:absolute focus:px-4 focus:py-2'
