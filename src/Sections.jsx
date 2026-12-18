import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, ChevronDown, Heart, Maximize2, Pause, Phone, Play, Plus } from 'lucide-react'
import { siWhatsapp } from 'simple-icons'
import Carousel from './Carousel.jsx'
import People from './People.jsx'
import useViewportVideo from './useOffscreenPause.js'
import { AREAS, BRANDS, CONTACT, INK, FILMS, FILM_ROWS, INTERLUDES, MORE, STATS, STORY, WORK, sizesOf, src } from './content.js'
import { AV1, BODY, BUTTON, REDUCED, SECTION, SKIP, WRAP } from './ui.js'

// Inside a frame (a shared preview) players can't be embedded, so videos open on YouTube or Vimeo instead.
const FRAMED = window.self !== window.top
// Muted hover previews only with a mouse, motion allowed and no data saver.
const PEEK = !FRAMED && matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches && !navigator.connection?.saveData
// When the page last scrolled: a preview that a scroll slid under the mouse is not an intentional hover.
let lastScroll = 0
if (PEEK) addEventListener('scroll', () => (lastScroll = performance.now()), { passive: true })

// The numbers band and the logo strip under it are the same height.
const BAND = 'flex h-[5.75rem] items-center md:h-[8.25rem] short:h-[6.5rem]'
// The numbers and the logos are one credibility statement: the same height (92px phones, 132px desktops), one dark ground,
// one hairline between them.
const RIBBON = BAND

// Every section opens the same way: the title with one short line under it, centred or to the left.
export const Head = ({ title, line, center, as: H = 'h2' }) => (
  <header className={`story-rise ${center ? 'mx-auto max-w-5xl text-center' : ''}`}>
    <H className="text-balance text-title">{title}</H>
    {line && <p className={`mt-4 max-w-lg ${BODY} text-white/60 ${center ? 'mx-auto' : ''}`}>{line}</p>}
  </header>
)

const Action = ({ cta, href }) => (
  <a href={href} className={`${BUTTON} mt-6`}>
    {cta} <ArrowRight size={16} />
  </a>
)

// A few real-looking fireflies: [left %, top %, size px, wander s, wander delay, glow s, glow delay, then three waypoints
// x (vw) and y (svh)]. FLIES_NIGHT rises from the tree toward the associates above; a few reach past the top of the picture
// into the black, then drift back. FLIES_CONTACT arrive from above and settle around the card. Reduced motion: none.
const FLIES_NIGHT = [
  [46, 62, 5, 22, -3, 4.2, -1, 3, -10, -4, -26, 2, -58], [55, 70, 4, 26, -9, 3.6, -2, -5, -8, 4, -22, -2, -52],
  [38, 78, 3.5, 19, -6, 5, -3, 4, -6, -3, -16, 5, -34], [62, 58, 6, 28, -14, 4.8, -0.5, -3, -12, 5, -28, -4, -62],
  [30, 66, 3.5, 24, -2, 3.9, -2.5, 2, -7, -5, -17, 1, -44], [70, 74, 4.5, 21, -11, 4.4, -4, -4, -9, 3, -20, -3, -48],
  [50, 84, 3.5, 30, -17, 5.2, -1.5, 6, -8, -2, -18, 3, -40], [24, 80, 5, 25, -5, 3.4, -3.5, 3, -5, -4, -14, 2, -30],
  [78, 82, 3.5, 23, -8, 4.6, -0.8, -2, -6, 3, -16, -4, -36],
]
const FLIES_CONTACT = [
  [14, 8, 2.5, 26, -4, 4, -1, 2, 6, -3, 12, 3, 20], [84, 14, 3, 30, -12, 4.6, -2, -2, 5, 3, 10, -2, 16],
  [22, 40, 2, 24, -8, 3.8, -3, 3, 4, -2, 9, 2, 14], [78, 46, 2.5, 28, -1, 5, -0.5, -3, 6, 2, 11, -3, 18],
  [10, 70, 2, 22, -15, 4.2, -3.5, 2, -4, -3, -9, 1, -14], [90, 78, 2.5, 27, -6, 3.7, -1.5, -2, -5, 3, -10, -1, -16],
]
const Fireflies = ({ list }) => (
  <>
    {list.map(([left, top, d, wander, wd, glow, gd, x1, y1, x2, y2, x3, y3], i) => (
      <span key={i} aria-hidden="true" className="fly" style={{ left: `${left}%`, top: `${top}%`, '--x1': x1, '--y1': y1, '--x2': x2, '--y2': y2, '--x3': x3, '--y3': y3, animationDuration: `${wander}s`, animationDelay: `${wd}s` }}>
        <i style={{ '--d': `${d}px`, animationDuration: `${glow}s`, animationDelay: `${gd}s` }} />
      </span>
    ))}
  </>
)
// The soft dark pool behind the words.
const Pool = () => <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_38%_at_50%_50%,rgba(0,0,0,.6),transparent_100%)]" />

function Interlude({ img, srcSet, sizes, tall, alt, pos = '', box, shade = [], title, line, cta, href, ground, sparks, stack }) {
  const picture = (
    <picture>
      {tall && <source media="(max-aspect-ratio: 3/4)" srcSet={tall} sizes="100vw" />}
      <img src={src(img)} srcSet={srcSet} sizes={sizes} alt={alt} loading="lazy" className={`absolute inset-0 h-full w-full object-cover ${pos}`} />
    </picture>
  )
  const shades = shade.map((s) => <div key={s} aria-hidden="true" className={`scrim pointer-events-none absolute inset-0 ${s}`} />)
  const words = (
    <>
      <h2 className="story-rise max-w-[12ch] text-balance text-title">{title}</h2>
      <div className="mt-5">
        <p className={`max-w-[24rem] ${BODY} text-white/85`}>{line}</p>
        <Action cta={cta} href={href} />
      </div>
    </>
  )
  // Portrait screens: the photo in its own frame and the words directly under it, one block. Landscape: full screen,
  // the words to the right over the photo's soft background, shaded from the right so they read over the pale turban.
  // Full-screen desktops (1700px+): the words' optical centre at about 67% of the width, near the face, not at the edge.
  if (stack)
    return (
      <section className="relative overflow-hidden bg-black landscape:h-[100svh] landscape:min-h-[560px]">
        <div className="relative portrait:aspect-[4/5] sm:portrait:aspect-[4/3] landscape:absolute landscape:inset-0">
          <picture>
            <source media="(orientation: portrait) and (max-width: 639px)" srcSet={tall} sizes="100vw" />
            <img src={src(img)} srcSet={srcSet} sizes={sizes} alt={alt} loading="lazy" className="absolute inset-0 h-full w-full object-cover object-left" />
          </picture>
          <div aria-hidden="true" className="scrim pointer-events-none absolute inset-0 hidden [--a:.9] [--dir:to_right] [--s:36%] [--e:76%] landscape:block [@media(min-width:1700px)_and_(orientation:landscape)]:[--s:30%] [@media(min-width:1700px)_and_(orientation:landscape)]:[--e:64%]" />
        </div>
        <div className="relative px-6 pb-16 pt-6 sm:px-12 landscape:absolute landscape:inset-y-0 landscape:right-0 landscape:flex landscape:w-[min(46%,34rem)] landscape:flex-col landscape:justify-center landscape:px-0 landscape:pb-0 landscape:pr-8 lg:pr-[80px] [@media(min-width:1700px)_and_(orientation:landscape)]:left-[calc(67.5%-12.5rem)] [@media(min-width:1700px)_and_(orientation:landscape)]:right-auto [@media(min-width:1700px)_and_(orientation:landscape)]:pr-0">
          <div>{words}</div>
        </div>
      </section>
    )
  // The shepherd, his goat and his dog in the upper two thirds; the title and Explore together at the bottom, on the soil.
  // The picture is enlarged from its top edge (the source has no more sky), which lowers the figures and trims the soil.
  // One line on every screen (26px at 320px wide); portrait tablets a little smaller, so it stays clear of his turban.
  if (ground)
    return (
      // A full page that holds (.pin) while Horizon slides over it (17 Dec 2026); one rounded edge taller than the screen,
      // the strip Horizon's rounded top overlaps, so nothing of the next page shows while it fills the screen.
      <section className="pin relative z-[1] -mt-[var(--chapter-r)] h-[calc(100svh+var(--chapter-r))] min-h-[calc(560px+var(--chapter-r))] overflow-hidden rounded-t-[var(--chapter-r)] bg-black">
        <div className="absolute inset-0 origin-top scale-[1.04] landscape:scale-[1.04]">{picture}</div>
        {/* Clean cut at both edges (17 Dec 2026). The words read on the soil by their own soft shadow, not a fade. */}
        <div className="relative flex h-full flex-col items-center justify-end px-4 pb-[calc(max(6.5rem,17svh)+var(--chapter-r))] text-center [text-shadow:0_1px_18px_rgb(0_0_0/.7),0_0_3px_rgb(0_0_0/.35)]">
          <h2 className="story-rise text-balance whitespace-nowrap word-gap text-[clamp(1.5rem,min(8.2vw,6.5svh),5.75rem)] font-semibold leading-[1.02] tracking-[-0.035em] sm:portrait:text-[min(6.5vw,5svh)]">{title}</h2>
          <Action cta={cta} href={href} />
        </div>
      </section>
    )
  // One rounded edge taller than the screen (Contact's rounded top overlaps that strip), the words centred in the part
  // that shows.
  const section = (
    <section className="relative h-[calc(100svh+var(--chapter-r))] min-h-[calc(600px+var(--chapter-r))] overflow-hidden bg-black">
      {picture}
      {shades}
      {sparks && <Pool />}
      <div className={`relative flex h-full flex-col px-6 pb-[var(--chapter-r)] ${box}`}>
        {/* One block, so the title and the words under it share a left edge wherever the box sits. */}
        <div>{words}</div>
      </div>
    </section>
  )
  // The fireflies live in a layer that reaches 14svh above the picture, so a few can rise out of the night into the
  // black under the associates. The finale (with them) holds (.pin) while Contact slides over it.
  return sparks ? (
    <div className="pin relative">
      {section}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-[14svh] bottom-0 z-[1]">
        <Fireflies list={FLIES_NIGHT} />
      </div>
    </div>
  ) : section
}

// The Museum of Solutions room (the owner's picture), held still. Phones and portrait tablets see the whole picture
// under the words; wide screens get it edge to edge with the words on it.
function Vision({ onPlay }) {
  return (
    // Our work slides over it with a rounded top, overlapping one rounded edge: the section is that much taller (wide,
    // portrait) or padded (stacked), so the picture is never cut. On wide screens it holds while Our work covers it.
    <section id="frame" aria-labelledby="vision" className="pin-wide relative scroll-mt-12 overflow-hidden bg-black pb-[var(--chapter-r)] pt-8 sm:pt-12 portrait:min-h-[calc(100svh+var(--chapter-r))] portrait:pb-0 portrait:pt-[calc(72px+.25rem)] wide:scroll-mt-0 wide:h-[calc(100svh+var(--chapter-r))] wide:min-h-[calc(600px+var(--chapter-r))] wide:pb-0 wide:pt-0">
      <div className="relative z-10 px-6 text-center [text-shadow:0_1px_16px_rgb(0_0_0/.6)] wide:px-[100px] wide:pt-24 wide:text-left">
        <h2 id="vision" className="story-rise text-balance text-title">Beyond the frame</h2>
        {/* The line names the museum behind the story, not HAARUVE. */}
        <p className={`mx-auto mt-4 max-w-[26rem] ${BODY} text-white/75 wide:mx-0`}>Behind the story of Mumbai’s Museum of Solutions - one of TIME’s World’s Greatest Places</p>
        <button type="button" onClick={onPlay} className={`${BUTTON} mt-6`}>
          <Play size={16} className="fill-current" /> Watch the trailer
        </button>
      </div>
      {/* Two pictures, each its own composition (15 Dec 2026): the 9:16 one for portrait screens, full screen behind the
          words (they sit on its dark ceiling, above the turtle); the wide one for landscape, stacked under the words
          on small screens and full screen on large ones. The browser downloads only the one it shows. */}
      <figure className="relative mt-10 portrait:absolute portrait:inset-0 portrait:mt-0 wide:absolute wide:inset-0 wide:mt-0">
        <picture>
          <source media="(orientation: portrait)" type="image/webp" srcSet={sizesOf('frame-tall', [480, 750, 941, 1440, 1882])} sizes="max(100vw, 47svh)" />
          <img src={src('frame-wide-1672')} srcSet={sizesOf('frame-wide', [640, 1100, 1672, 2560, 3344])} sizes="100vw" alt="Children watching a sea turtle swim across the curved screen at the Museum of Solutions" width="1672" height="941" loading="lazy" className="aspect-video w-full object-cover object-[44%_50%] portrait:aspect-auto portrait:h-full portrait:object-[58%_72%] wide:aspect-auto wide:h-full" />
        </picture>
        <div aria-hidden="true" className="scrim absolute inset-0 hidden [--a:.7] [--dir:to_top_left] [--s:48%] wide:block" />
      </figure>
    </section>
  )
}

// A figure flickers through random digits (never zero), then its digits lock in one by one with a pop. The whole band
// is done in about 1.7s. The hidden final digit holds the width, so nothing moves.
const rnd = () => String(1 + Math.floor(Math.random() * 9))
function Figure({ n, run, at }) {
  const [{ digits, locked }, set] = useState(() => (REDUCED ? { digits: [...n], locked: n.length } : { digits: [...n].map(rnd), locked: 0 }))
  useEffect(() => {
    if (!run || REDUCED) return
    const start = performance.now()
    const tick = setInterval(() => {
      const locked = Math.min(n.length, Math.max(0, Math.floor((performance.now() - start - at) / 120) + 1))
      set({ digits: [...n].map((d, i) => (i < locked ? d : rnd())), locked })
      if (locked === n.length) clearInterval(tick)
    }, 60)
    return () => clearInterval(tick)
  }, [run, n, at])
  return [...n].map((d, i) => (
    <span key={i} className="relative inline-block">
      <span className="invisible">{d}</span>
      <span data-digit className={`absolute inset-0 text-center ${i < locked ? (REDUCED ? '' : 'animate-[lock_.45s_cubic-bezier(.2,.9,.25,1.3)_both]') : 'opacity-60 blur-[1px]'}`}>{digits[i]}</span>
    </span>
  ))
}

// The numbers band. The figures run once, the first time the band is seen, and stay; the unit and plus pop in as their
// figure locks. Everything is the site's white. Reduced motion: the figures are simply there.
function Stats() {
  const ref = useRef(null)
  const [run, setRun] = useState(REDUCED)
  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => e.isIntersecting && (setRun(true), seen.disconnect()), { threshold: 0.9 })
    seen.observe(ref.current)
    return () => seen.disconnect()
  }, [])
  const arrive = (delay) => ({
    className: `transition-[opacity,transform] duration-300 motion-reduce:transition-none ${run ? '' : 'scale-150 opacity-0'}`,
    style: { transitionDelay: `${delay}ms` },
  })
  return (
    <dl ref={ref} data-run={run || undefined} aria-label="In numbers" className="mx-auto grid w-full max-w-4xl grid-cols-3 divide-x divide-white/10">
      {STATS.map((s, i) => {
        const at = 600 + i * 220
        const unit = arrive(at + (s.n.length - 1) * 120 + 80)
        return (
          <div key={s.label} className="flex flex-col items-center px-0.5 sm:px-2">
            <dt className="order-2 mt-1 text-[0.8rem] text-white/80 [@media(min-width:360px)]:whitespace-nowrap [@media(min-width:390px)]:text-[0.875rem] md:mt-2 md:text-[1.1rem]">{s.label}</dt>
            <dd className="order-1 text-[2.1rem] font-semibold leading-none tracking-[-0.045em] md:text-[4.2rem] short:text-[3rem]">
              <span className="sr-only">{s.sr}</span>
              <span aria-hidden="true" className={`flex items-baseline tabular-nums transition-opacity duration-200 ${run ? '' : 'opacity-0'}`}>
                <span className="flex">
                  <Figure n={s.n} run={run} at={at} />
                </span>
                {s.unit && <span style={unit.style} className={`ml-[0.04em] leading-none ${unit.className}`}>{s.unit}</span>}
                {s.plus && <span style={unit.style} className={`ml-[0.08em] self-start text-[0.55em] font-light leading-none text-white/55 ${unit.className}`}>+</span>}
              </span>
            </dd>
          </div>
        )
      })}
    </dl>
  )
}

// Endless strip: two copies of the list slide together; the faded edges hide the loop. It waits, with Netflix (the first
// mark) in the middle, until the strip is fully in view, then moves on from there without ever resetting.
// Pauses on hover, on tap, or with the button keyboard users reach. It looks the same on every device; with reduced
// motion it simply stays still until the visitor asks it to move.
const PACE = 2.25 // seconds per logo, so adding clients never speeds the strip up
// Image height as a multiple of --logo-ink: equal visual area (ink height ~ 1/sqrt(aspect)), kept between 0.38 and 0.7 of it,
// then divided by the share of the canvas the ink fills, so padding in a file never changes how big the mark looks.
const logoScale = (file) => { const [fill, aspect] = INK[file]; return (Math.min(0.7, Math.max(0.38, 1 / Math.sqrt(aspect))) / fill).toFixed(3) }
function LogoRow({ brands }) {
  const loop = brands.length * PACE // seconds for one copy to pass
  const box = useRef(null)
  const [delay, setDelay] = useState(0)
  const [state, setState] = useState('wait') // wait → run ⇄ paused
  useLayoutEffect(() => {
    // Logos have width and height set, so their widths are known before the images load. Re-measured until the strip
    // starts: Safari runs this before the stylesheet applies.
    const strip = box.current
    const list = strip.firstElementChild
    const sized = new ResizeObserver(() => setDelay(-(1 - (strip.offsetWidth / 2 - list.firstElementChild.offsetWidth / 2) / list.offsetWidth) * loop))
    sized.observe(list)
    const seen = new IntersectionObserver(([e]) => e.isIntersecting && (setState((s) => (s === 'wait' && !REDUCED ? 'run' : s)), seen.disconnect(), sized.disconnect()), { threshold: 0.9 })
    seen.observe(strip)
    return () => (seen.disconnect(), sized.disconnect())
  }, [loop])
  const toggle = () => setState((s) => (s === 'run' ? 'paused' : 'run'))
  return (
    <div ref={box} onClick={toggle} className="group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      {[0, 1].map((copy) => (
        <ul
          key={copy}
          aria-hidden={copy === 1}
          style={{ animationDelay: `${delay}s`, animationDuration: `${loop}s`, animationPlayState: state === 'run' ? undefined : 'paused' }}
          // Hover pause only where there is a real mouse: a phone keeps "hover" after a touch and the strip would stick.
          className="flex min-w-full shrink-0 animate-[marquee_80s_linear_infinite] items-center [--logo-ink:3.25rem] md:[--logo-ink:4.4rem] gap-[3.15rem] pr-[3.15rem] md:gap-[4.5rem] md:pr-[4.5rem] [@media(hover:hover)]:group-hover:[animation-play-state:paused]"
        >
          {brands.map(([name, file, width]) => (
            <li key={file} className="shrink-0">
              <img src={`assets/brands/${file}.png`} alt={copy ? '' : name} width={width} height="180" style={{ '--k': logoScale(file) }} className="h-[calc(var(--logo-ink)*var(--k))] w-auto max-w-none opacity-70" />
            </li>
          ))}
        </ul>
      ))}
      {/* Seen only when focused with the keyboard (WCAG 2.2.2: moving content can be paused). */}
      <button
        type="button"
        onClick={(e) => (e.stopPropagation(), toggle())}
        className={`${SKIP} focus:right-4 focus:top-1/2 focus:-translate-y-1/2`}
      >
        {state === 'run' ? 'Pause the logo strip' : 'Play the logo strip'}
      </button>
    </div>
  )
}

// Our work: the featured films stand side by side, straight and evenly spaced, on a dark glossy stage under a soft
// light. Each casts a faint reflection and is lit from behind by its own artwork. With a mouse, the others dim around
// the one being looked at (.shelf in index.css). "See more" adds a second row; its pictures load only then.
function Shelf({ onPlay }) {
  const [more, setMore] = useState(false)
  return (
    // Slides over Beyond the frame with a rounded top (17 Dec 2026).
    <section id="work" className={`${SECTION} relative z-[1] -mt-[var(--chapter-r)] overflow-x-clip rounded-t-[var(--chapter-r)] bg-black [@media(orientation:portrait)_and_(max-width:1100px)]:pt-12`}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-[38rem] bg-[radial-gradient(ellipse_55%_70%_at_50%_0%,rgba(255,236,210,.08),transparent_75%)]" />
      <Head center title="Our work" line="Imagined. Curated. Delivered." />
      <div id="shelf" className="shelf relative mx-auto mt-14 grid max-w-md grid-cols-2 gap-x-4 gap-y-14 sm:max-w-[44rem] sm:gap-x-8 lg:mt-20 lg:max-w-[80rem] lg:grid-cols-4 lg:gap-x-10 lg:gap-y-24">
        {(more ? [...WORK, ...MORE] : WORK).map((p, i) => (
          <div key={p.title} style={{ '--i': i % 4 }} className={`group/tile relative min-w-0 ${i >= WORK.length ? 'shelf-in' : ''}`}>
            <img src={src(`${p.img}-${p.img.startsWith('w-') ? 320 : 360}`)} alt="" aria-hidden="true" loading="lazy" className="pointer-events-none absolute inset-x-0 top-0 aspect-[2/3] w-full translate-y-4 rounded-xl object-cover opacity-30 blur-3xl saturate-150 transition-opacity duration-700 group-focus-within/tile:opacity-70 group-hover/tile:opacity-70" />
            <Poster {...p} reflect sizes="(min-width: 1024px) 300px, (min-width: 640px) 336px, 175px" onPlay={onPlay} />
          </div>
        ))}
      </div>
      <div className="relative mt-12 text-center">
        <button type="button" aria-expanded={more} aria-controls="shelf" onClick={() => setMore((m) => !m)} className="inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-medium ring-1 ring-inset ring-white/25 transition-colors duration-300 hover:bg-white hover:text-black">
          {more ? 'See less' : 'See more'}
          <ChevronDown size={16} className={`transition-transform duration-300 ${more ? 'rotate-180' : ''}`} />
        </button>
      </div>
    </section>
  )
}

// Apple TV style: a vertical poster with nothing written over it; title and category sit underneath.
// The in-page player address, and the provider's own page for when it can't play here.
const embed = ({ yt, vimeo }) => (yt ? `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0&playsinline=1` : vimeo && `https://player.vimeo.com/video/${vimeo}&autoplay=1`)
const watch = ({ yt, vimeo }) => (yt ? `https://youtu.be/${yt}` : vimeo && `https://player.vimeo.com/video/${vimeo}`)
// Muted, chromeless, looping preview that reports its state back to the page (enablejsapi / Vimeo's postMessage API).
const peekSrc = ({ yt, vimeo }) =>
  yt
    ? `https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&mute=1&controls=0&loop=1&playlist=${yt}&playsinline=1&rel=0&disablekb=1&iv_load_policy=3&enablejsapi=1&origin=${location.origin}`
    : `https://player.vimeo.com/video/${vimeo}&autoplay=1&muted=1&loop=1&background=1`
// Featured concepts come as 320/480/575 px; the rest as 360 px plus the full poster (about 720 px).
const srcset = (n, full = 720) => (n.startsWith('w-') ? [[`${n}-320`, 320], [`${n}-480`, 480], [n, 575]] : [[`${n}-360`, 360], [n, full]]).map(([f, w]) => `${src(f)} ${w}w`).join(', ')

// Netflix-style preview card: after a short hover a wider landscape card grows over the grid (absolutely placed, so
// nothing reflows), opens on a still from the film itself and cross-fades into the muted video only once it is
// actually playing, so YouTube's loading frames and title bar never show. Leaving removes it, which stops the video.
function Peek({ title, kind, by, brief, img, yt, vimeo, play, link, side, open }) {
  const frame = useRef(null)
  const [live, setLive] = useState(false)
  const box = useRef(null)
  const [fit, setFit] = useState(0)
  useEffect(() => setFit(box.current.offsetWidth / 960), [])
  useEffect(() => {
    const on = (e) => {
      if (!frame.current || e.source !== frame.current.contentWindow) return
      let d
      try {
        d = typeof e.data === 'string' ? JSON.parse(e.data) : e.data
      } catch {
        return
      }
      if (d?.event === 'ready') frame.current.contentWindow.postMessage(JSON.stringify({ method: 'addEventListener', value: 'play' }), '*')
      // shortcut: YouTube flashes small play icons for ~2 s whenever its frame first shows, and no overlay or delay hides
      // them; a self-hosted clip (<video muted playsinline loop>) removes that, once real preview cuts exist.
      if ((d?.info === 1 || d?.info?.playerState === 1 || d?.event === 'play') && !reveal) reveal = setTimeout(() => setLive(true), 250)
    }
    let reveal
    addEventListener('message', on)
    return () => (removeEventListener('message', on), clearTimeout(reveal))
  }, [])
  const [still, setStill] = useState(yt ? `https://i.ytimg.com/vi/${yt}/maxresdefault.jpg` : src(img))
  const place = side === 'left' ? 'left-0 origin-left' : side === 'right' ? 'right-0 origin-right' : 'left-1/2 -translate-x-1/2 origin-center'
  return (
    <div className={`pointer-events-none absolute top-1/2 z-30 -translate-y-1/2 ${place} w-[max(175%,300px)]`} style={{ marginTop: '-2rem' }}>
      <div onClick={open} className="pointer-events-auto animate-[pop_.32s_cubic-bezier(.2,.8,.2,1)_both] cursor-pointer overflow-hidden rounded-xl bg-[#181818] shadow-[0_24px_60px_rgba(0,0,0,.75)] ring-1 ring-white/10" style={{ transformOrigin: 'inherit' }}>
        <div ref={box} className="relative aspect-video overflow-hidden bg-black">
          {play && fit > 0 && (
            <iframe
              ref={frame}
              src={peekSrc({ yt, vimeo })}
              onLoad={(e) => e.currentTarget.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 1, channel: 'widget' }), '*')}
              title=""
              tabIndex={-1}
              aria-hidden="true"
              allow="autoplay; encrypted-media"
              // Laid out at 960x540 so YouTube uses its clean large-player mode, then scaled to the card, 30% over so
              // the title and logo at the edges stay outside the frame.
              style={{ transform: `translate(-50%, -50%) scale(${fit * 1.3})` }}
              className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[960px] max-w-none border-0"
            />
          )}
          {/* The still sits over the player (YouTube shows its controls once its frame is visible) and fades away. */}
          <img src={still} onError={() => setStill(`https://i.ytimg.com/vi/${yt}/hqdefault.jpg`)} alt="" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${live ? 'opacity-0' : 'opacity-100'}`} />
        </div>
        <div className="flex gap-3 p-4 text-left">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-black">
            {play ? <Play size={16} className="ml-0.5" fill="currentColor" /> : <ArrowUpRight size={17} />}
          </span>
          <div className="min-w-0">
            <p className="truncate text-[15px] font-medium text-white">{title}</p>
            <p className="text-[13px] text-white/55">{kind}</p>
            {(brief || by) && <p className="mt-1.5 line-clamp-3 text-[13px] leading-snug text-white/75">{brief || by}</p>}
          </div>
        </div>
      </div>
    </div>
  )
}

// arrive: the poster's place among those "See more" just added, so they rise one after another (.shelf-in).
function Poster({ title, kind, blurb, by, brief, img, full, fit, yt, vimeo, href, onPlay, small, reflect, arrive, sizes = '48vw' }) {
  const play = embed({ yt, vimeo })
  const link = href ?? (FRAMED ? watch({ yt, vimeo }) : null)
  const [side, setSide] = useState(null) // which way the preview card grows; null = no preview
  const timer = useRef()
  const btn = useRef(null)
  useEffect(() => () => clearTimeout(timer.current), [])
  const stop = () => (clearTimeout(timer.current), setSide(null))
  const start = (e) => {
    const r = e.currentTarget.getBoundingClientRect()
    const side = r.left < innerWidth * 0.22 ? 'left' : r.right > innerWidth * 0.78 ? 'right' : 'center'
    clearTimeout(timer.current)
    timer.current = setTimeout(() => performance.now() - lastScroll > 400 && setSide(side), 450)
  }
  // Focus the poster first so closing the player returns there, even when the preview card was clicked.
  const inPage = Boolean(play && !FRAMED)
  const open = () => (stop(), inPage ? (btn.current.focus({ preventScroll: true }), onPlay({ src: play, img, title, kind, by, url: watch({ yt, vimeo }) ?? href })) : window.open(link, '_blank', 'noopener'))
  const peeks = PEEK && ((play && !FRAMED) || link)
  const box = `group relative block aspect-[2/3] w-full overflow-hidden rounded-xl bg-neutral-900 ring-1 ring-white/10 transition-transform duration-300 ease-out motion-safe:hover:scale-[1.03]`
  const art = (
    <>
      <img src={src(img)} srcSet={srcset(img, full)} sizes={sizes} alt={play || href || brief ? '' : `${title} artwork`} loading="lazy" className={`h-full w-full ${fit === 'contain' ? 'bg-black object-contain' : 'object-cover'}`} />
      {(play || href || brief) && (
        // Always shown on touch screens, which have no hover. Small phone tiles keep it in the top corner, clear of the
        // poster's own title.
        <span className={`absolute flex ${small ? 'right-1.5 top-1.5 h-6 w-6 sm:bottom-2 sm:right-2 sm:top-auto sm:h-8 sm:w-8' : 'bottom-3 right-3 h-8 w-8'} items-center justify-center rounded-full bg-white/90 text-black transition-opacity duration-300 md:opacity-0 md:group-hover:opacity-100 md:group-focus-visible:opacity-100`}>
          {play ? <Play size={small ? 12 : 14} className="ml-px sm:ml-0.5" fill="currentColor" /> : href ? <ArrowUpRight size={small ? 12 : 15} /> : <Plus size={small ? 12 : 16} />}
        </span>
      )}
    </>
  )
  return (
    <article style={arrive == null ? undefined : { '--i': arrive % 5 }} className={`relative min-w-0 ${side ? 'z-20' : ''} ${arrive == null ? '' : 'shelf-in'}`} {...(peeks ? { onPointerEnter: start, onPointerLeave: stop } : {})}>
      <div className="relative">
        {inPage ? (
          <button ref={btn} type="button" onClick={open} aria-label={`Play ${title}`} className={box}>{art}</button>
        ) : link ? (
          <a href={link} target="_blank" rel="noopener noreferrer" onClick={stop} aria-label={`Watch ${title} (opens in a new tab)`} className={box}>{art}</a>
        ) : (
          <div className={box}>{art}</div>
        )}
        {/* The poster mirrored under itself, softened and fading out fast, like a glossy floor. Same file and size, so
            nothing extra loads. */}
        {reflect && (
          <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-full mt-1.5 aspect-[10/3] overflow-hidden rounded-t-xl [-webkit-mask-image:linear-gradient(rgba(0,0,0,.3),transparent_85%)] [mask-image:linear-gradient(rgba(0,0,0,.3),transparent_85%)]">
            <img src={src(img)} srcSet={srcset(img, full)} sizes={sizes} alt="" loading="lazy" className={`absolute inset-x-0 top-0 aspect-[2/3] w-full -scale-y-100 blur-[6px] ${fit === 'contain' ? 'object-contain' : 'object-cover'}`} />
          </div>
        )}
      </div>
      {side && <Peek {...{ title, kind, by, brief, img, yt, vimeo, play, link, side, open }} />}
      <h3 className={`relative font-medium leading-snug ${small ? 'mt-2.5 text-balance text-center text-[13px] [overflow-wrap:anywhere]' : 'mt-3 text-base'}`}>
        {/* On Our work the title goes straight to the film too, like the poster. */}
        {!small && inPage ? <button type="button" onClick={open} className="-my-3 py-3 text-left underline-offset-4 hover:underline">{title}</button> : !small && link ? <a href={link} target="_blank" rel="noopener noreferrer" className="-my-3 inline-block py-3 underline-offset-4 hover:underline">{title}</a> : title}
      </h3>
      <p className={`relative mt-0.5 text-balance text-white/55 ${small ? 'text-center text-xs leading-snug sm:text-[13px]' : 'text-xs sm:text-[13px]'}`}>{kind}</p>
      {blurb && <p className="relative mt-2 text-pretty text-xs leading-snug text-white/70 sm:text-[13px]">{blurb}</p>}
    </article>
  )
}

// Reel: the owner's Previous work cut (10 December), 1920 × 1080, 24 s, edited to loop on the same leopard shot.
function Reel() {
  const video = useRef(null)
  const [playing, setPlaying] = useState(false)
  const toggle = useViewportVideo(video)
  return (
    <button
      id="reel"
      type="button"
      onClick={toggle}
      aria-label={playing ? 'Pause video' : 'Play video'}
      className="group relative mx-auto mt-8 block aspect-video w-full max-w-5xl scroll-mt-[5.5rem] overflow-hidden rounded-2xl bg-neutral-900 ring-1 ring-white/10 md:mt-10"
    >
      <video ref={video} tabIndex={-1} src={AV1 ? 'assets/reel.av1.mp4' : 'assets/reel.mp4'} poster="assets/reel-poster.jpg" muted loop playsInline preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} className="h-full w-full object-cover" />
      <span className={`absolute bottom-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-white ring-1 ring-white/30 backdrop-blur-sm transition-opacity duration-300 before:absolute before:-inset-1.5 before:content-[''] lg:bottom-auto lg:left-1/2 lg:right-auto lg:top-1/2 lg:h-16 lg:w-16 lg:-translate-x-1/2 lg:-translate-y-1/2 lg:backdrop-blur-md lg:before:hidden ${playing ? 'opacity-0 group-focus-visible:opacity-100' : ''}`}>
        {playing ? <Pause className="h-3.5 w-3.5 lg:h-[22px] lg:w-[22px]" fill="currentColor" /> : <Play className="ml-0.5 h-3.5 w-3.5 lg:ml-1 lg:h-[22px] lg:w-[22px]" fill="currentColor" />}
      </span>
    </button>
  )
}

// The time in Bengaluru, so a visitor abroad knows whether it is a good moment to call. Refreshed every half minute.
const clock = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit' })
function useBengaluruTime() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const tick = setInterval(() => setNow(new Date()), 30000)
    return () => clearInterval(tick)
  }, [])
  return { text: clock.format(now).toLowerCase(), iso: now.toISOString() } // Safari writes PM, the others pm
}

// One of the two quiet round actions under the number.
const ACTION = 'group flex w-[5.5rem] flex-col items-center gap-2 text-xs text-white/60 transition-colors duration-300 hover:text-white'
const RING = 'grid h-12 w-12 place-items-center rounded-full bg-white/[0.06] text-white ring-1 ring-inset ring-white/10 transition-colors duration-300 group-hover:bg-white group-hover:text-black'

// Contact: the firefly night carries on from the finale, and every way to reach us sits on one small pane of glass.
function Contact() {
  const time = useBengaluruTime()
  return (
    // Slides over the finale (and its fireflies) with a rounded top (17 Dec 2026).
    <section id="contact" aria-labelledby="contact-title" className="relative z-[2] -mt-[var(--chapter-r)] scroll-mt-[72px] overflow-hidden rounded-t-[var(--chapter-r)] bg-black px-6 pb-12 pt-10 md:pb-24 md:pt-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_55%_at_50%_45%,rgba(30,62,60,.45),transparent_75%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0"><Fireflies list={FLIES_CONTACT} /></div>
      <div className="relative mx-auto max-w-[26rem] rounded-[1.75rem] bg-white/[0.035] px-4 py-8 text-center shadow-[0_30px_80px_rgba(0,0,0,.45)] ring-1 ring-inset ring-white/[0.08] backdrop-blur-2xl sm:px-8 sm:py-11">
        {/* Light catching the top edge of the glass. */}
        <div aria-hidden="true" className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
        <h2 id="contact-title" className="sr-only">Contact</h2>
        <img src="assets/logo-bird.png" alt="" width="107" height="160" className="mx-auto h-9 w-auto opacity-80" />
        <a href={CONTACT.tel} aria-label={`Call ${CONTACT.phone}`} className="mt-6 inline-flex min-h-11 items-center text-[1.625rem] font-light tabular-nums tracking-[0.01em] sm:text-[1.75rem]">
          {CONTACT.phone}
        </a>
        <a href={CONTACT.mailto} className="mx-auto flex min-h-11 w-fit items-center text-[15px] text-white/75 underline-offset-4 transition-colors hover:text-white hover:underline">
          {CONTACT.email}
        </a>
        <div aria-hidden="true" className="mx-auto my-5 h-px w-24 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
        <div className="flex justify-center gap-6 sm:gap-8">
          <a href={CONTACT.tel} className={ACTION}>
            <span className={RING}><Phone size={17} strokeWidth={1.6} /></span>
            Call
          </a>
          <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className={ACTION}>
            <span className={RING}>
              <svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true">
                <path d={siWhatsapp.path} />
              </svg>
            </span>
            WhatsApp
          </a>
        </div>
        <p className="mt-7 text-[13px] text-white/55">
          Bengaluru, India · <time dateTime={time.iso}>{time.text}</time> here now
        </p>
      </div>
    </section>
  )
}

// The YouTube player exists only while the dialog is open.
// Set while a closed player's history entry is being stepped off (see Player).
let unwinding = null

function Player({ video, onClose }) {
  const ref = useRef(null)
  useEffect(() => {
    if (!video) return
    const d = ref.current
    d.showModal()
    // One history entry, so the phone's Back button closes the player instead of leaving the site. Closing steps back off
    // that entry; the step is asynchronous, so a player opened meanwhile waits for it rather than being closed by it.
    let live = true
    let pushed = false
    const back = () => d.open && d.close()
    const start = () => {
      if (!live) return
      history.pushState({ player: true }, '')
      pushed = true
      addEventListener('popstate', back)
    }
    if (unwinding) unwinding.then(start)
    else start()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      live = false
      removeEventListener('popstate', back)
      document.documentElement.style.overflow = ''
      if (pushed && history.state?.player) {
        unwinding = new Promise((done) => addEventListener('popstate', () => ((unwinding = null), done()), { once: true }))
        history.back()
      }
    }
  }, [video])
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => e.target === ref.current && ref.current.close()} aria-label={video?.title} className="m-auto w-[min(92vw,64rem)] bg-transparent text-white backdrop:bg-black/90">
      <form method="dialog" className="mb-3 flex justify-end">
        <button className="inline-flex h-11 items-center rounded-full bg-white px-5 text-sm font-medium text-black transition-colors duration-300 hover:bg-white/80">Close</button>
      </form>
      {video && (
        <>
          {video.src ? (
            <iframe
              className="aspect-video w-full rounded-xl bg-black"
              src={video.src}
              title={video.title}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : (
            <img src={src(video.img)} alt={`${video.title} artwork`} className="mx-auto max-h-[58dvh] w-auto max-w-full rounded-xl" />
          )}
          {/* Details stay out of the grid; they show here. The link is the fallback if the player is blocked. */}
          <div className={`mt-4 flex flex-col gap-1 ${video.src ? 'sm:flex-row sm:items-baseline sm:justify-between sm:gap-6' : 'items-center text-center'}`}>
            <div>
              <p className="text-base font-medium">{video.title} <span className="font-normal text-white/55">{video.kind}</span></p>
              {video.brief && <p className="mt-2 max-w-prose text-[15px] leading-relaxed text-white/80">{video.brief}</p>}
              {video.by && <p className="mt-1 max-w-prose text-[13px] leading-relaxed text-white/60">{video.by}</p>}
            </div>
            {video.url && (
              <a href={video.url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 shrink-0 items-center gap-1 text-[13px] text-white/60 underline-offset-4 hover:text-white hover:underline">
                {video.src ? 'Not playing? ' : ''}Watch on {video.url.includes('vimeo') ? 'Vimeo' : 'YouTube'} <ArrowUpRight size={14} />
              </a>
            )}
          </div>
        </>
      )}
    </dialog>
  )
}

export default function Sections() {
  const [video, setVideo] = useState(null)
  const [moreFilms, setMoreFilms] = useState(false)
  // Posters across at this width, matching the grid below: 2, 3 from 360px, 4 from 768px, 5 from 1024px.
  const across = () => (innerWidth >= 1024 ? 5 : innerWidth >= 768 ? 4 : innerWidth >= 360 ? 3 : 2)
  const [perRow, setPerRow] = useState(across)
  useEffect(() => { const r = () => setPerRow(across()); addEventListener('resize', r); return () => removeEventListener('resize', r) }, [])
  const filmsShown = FILM_ROWS(perRow) * perRow
  // Titles rise once as they come into view (CSS .story-rise.in): time-based, so the scroll never waits on them.
  useEffect(() => {
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('in'), io.unobserve(e.target))), { rootMargin: '0px 0px -8% 0px' })
    document.querySelectorAll('.story-rise').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  // "Watch the trailer" on Beyond the frame plays the same film as the Homecoming tile in Previous work.
  const playTrailer = () => {
    const film = FILMS.find((f) => f.title.startsWith('Homecoming'))
    if (FRAMED) window.open(watch(film), '_blank', 'noopener')
    else setVideo({ src: embed(film), title: film.title, kind: film.kind, url: watch(film) })
  }
  // The tiles and "Explore" buttons (href="#explore-<key>") open over the page. One history entry lets Back close it,
  // and a shared #explore-<key> link opens it too.
  const keyed = (hash) => AREAS.find((a) => hash === `#explore-${a.key}`) ?? null
  const [area, setArea] = useState(() => keyed(location.hash))
  useEffect(() => {
    let openedAt = null
    const onClick = (e) => {
      const link = e.target.closest('a[href^="#explore-"]')
      if (!link || e.metaKey || e.ctrlKey || e.shiftKey) return
      e.preventDefault()
      // Opens straight away over the page, wherever the visitor is; closing puts the button they pressed back where it
      // was on screen (pictures loading meanwhile may have moved the page under it).
      openedAt = { link, top: link.getBoundingClientRect().top }
      history.pushState({ explore: link.hash }, '')
      setArea(keyed(link.hash))
    }
    const onPop = () => {
      const next = keyed(history.state?.explore ?? location.hash)
      setArea(next)
      // A service page's "See the work" or "Start a conversation" closed it; go there instead of back to where it opened.
      if (!next && leaving.current) {
        const to = leaving.current
        leaving.current = null
        openedAt = null
        const go = () => document.querySelector(to)?.scrollIntoView({ behavior: 'instant' })
        // Safari hands focus back to the button that opened the page a moment later, scrolling to it; land again after that.
        return (after.current = () => (history.replaceState(null, '', to), go(), requestAnimationFrame(() => requestAnimationFrame(go))))
      }
      // Going back to an address ending in #section makes the browser glide there; put the page back where it was.
      const at = openedAt
      if (!next && at) {
        openedAt = null
        const put = () => scrollTo({ top: scrollY + at.link.getBoundingClientRect().top - at.top, behavior: 'instant' })
        // Firefox's layout is still settling as the page closes (heights read wrong for a frame), so measure again after it.
        after.current = () => (put(), requestAnimationFrame(() => requestAnimationFrame(put)))
      }
    }
    addEventListener('click', onClick)
    addEventListener('popstate', onPop)
    return () => (removeEventListener('click', onClick), removeEventListener('popstate', onPop))
  }, [])
  // Where to scroll once a service page has closed, after the page's own clean-up.
  const after = useRef(null)
  useEffect(() => {
    if (!area && after.current) (after.current(), (after.current = null))
  }, [area])
  const leaving = useRef(null)
  const closeArea = (to) => {
    if (to) leaving.current = to
    if (history.state?.explore) return history.back()
    if (to) {
      const go = () => document.querySelector(to)?.scrollIntoView({ behavior: 'instant' })
      return ((after.current = () => (go(), requestAnimationFrame(() => requestAnimationFrame(go)))), history.replaceState(null, '', to), setArea(null))
    }
    if (keyed(location.hash)) history.replaceState(null, '', location.pathname + location.search) // shared link: stay on the site
    setArea(null)
  }
  return (
    <div className="font-albert text-white">
      <main>
      {/* One screen: the story on graphite, the numbers on a white band, the logos on charcoal. */}
      {/* At least a screen plus the rounded strip Epic worlds overlaps, so the next page never peeks in while it fills the screen. */}
      <section id="about" className="relative z-[1] -mt-[var(--chapter-r)] flex min-h-[calc(100svh+var(--chapter-r))] flex-col overflow-clip rounded-t-[var(--chapter-r)] bg-black">
        {/* The film and the story meet in a rounded edge: the page rises over the film (chapter reveal, 17 Dec). */}
        {/* Title and story are centred together in the space between the nav (72px) and the numbers, sitting a touch
            above the middle (the extra bottom padding), so the space above the title and below the text match. */}
        <div className="flex flex-1 flex-col items-center justify-center px-6 pb-[calc(2rem+4svh)] pt-[calc(72px+1rem)] text-center md:bg-[radial-gradient(ellipse_62%_46%_at_50%_46%,rgb(255_255_255/.055),transparent_72%)] md:px-12">
          <h2 className="story-rise max-w-6xl text-balance md:max-w-none md:whitespace-nowrap text-[min(2.125rem,7.3vw)] font-semibold leading-[1.02] tracking-[-0.035em] md:text-[clamp(2.125rem,max(4.5vw,3.6svh),4.4rem)] short:text-[min(3.5rem,4.5vw)]">An independent <br className="md:hidden" />creative collective</h2>
          <div className="mt-9 max-w-2xl space-y-6 text-balance text-[clamp(1.0625rem,max(4.4vw,1.9svh),1.3rem)] font-light md:font-extralight leading-[1.4] tracking-[-0.01em] text-white/85 md:mt-[clamp(2rem,5.5svh,4.5rem)] md:max-w-4xl md:space-y-[clamp(1rem,2.4svh,1.75rem)] md:text-[clamp(1.25rem,min(max(2.2vw,2.1svh),3.2svh),1.875rem)] md:leading-[1.38] short:mt-8">
            {/* The opening line on its own, in the same style as the story under it, which ends in the bold line. */}
            <p className="settle">{STORY[0]}</p>
            <p className="settle settle-late">{STORY[1]}</p>
            <p className="settle settle-late">{STORY[2]}</p>
            <p className="settle settle-late font-semibold text-white">{STORY[3]}</p>
          </div>
        </div>

        <div className="bg-[#111112] pb-[var(--chapter-r)]">
          <div className={`${BAND} overflow-x-clip px-4 text-center text-[#f5f5f7] md:px-12`}>
            <Stats />
          </div>
          <div aria-label="Brands we have worked with" role="group" className={`${RIBBON} border-t border-white/10 [&>*]:w-full`}>
            <LogoRow brands={BRANDS} />
          </div>
        </div>
      </section>

      {/* A pinned page shares a parent with the page that slides over it: sticky holds only inside its parent, so each
          is let go once it is covered. */}
      <div>
      <Interlude {...INTERLUDES.story} />

      {/* A whole page of its own (17 Dec 2026): it slides over Epic worlds with a rounded top, fills at least the screen,
          and its title and tiles sit in the middle of it. */}
      <section id="horizon" className={`${SECTION} relative z-[1] -mt-[var(--chapter-r)] flex min-h-[100svh] flex-col justify-center rounded-t-[var(--chapter-r)] bg-black [@media(orientation:portrait)_and_(max-width:1100px)]:pb-10`}>
        <Head center title="Horizon to horizon" line="Diverse expertise. A shared vision. One studio built to deliver" />
        {/* Four equal tiles: two by two on phones and tablets, one row on desktop. Nothing resizes on hover or touch. */}
        <div className="mt-16 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {AREAS.map((a) => (
            <a key={a.key} href={`#explore-${a.key}`} className="story-rise group relative block aspect-[2/3] overflow-hidden rounded-2xl sm:aspect-auto sm:h-[clamp(250px,43vw,400px)] lg:h-[clamp(380px,32vw,540px)]">
              <img src={src(a.img)} srcSet={a.srcSet} sizes="(min-width: 1024px) 25vw, 50vw" alt={a.alt} loading="lazy" className={`h-full w-full object-cover ${a.pos}`} />
              <div className="scrim absolute inset-x-0 bottom-0 p-3 pt-14 [--a:.8] sm:p-5 sm:pt-16 md:p-6 md:pt-20">
                <h3 className="text-xl font-semibold tracking-tight sm:text-heading">{a.title}</h3>
                <p className="mt-1 text-xs text-white/80 sm:text-[13px]">
                  {a.line.split(' · ').map((part, i) => (
                    <span key={part} className="whitespace-nowrap">{i > 0 && ' · '}{part}</span>
                  ))}
                </p>
              </div>
              <span className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur sm:right-4 sm:top-4 sm:h-9 sm:w-9">
                <Maximize2 size={15} />
              </span>
            </a>
          ))}
        </div>
      </section>
      </div>

      <div>
      <Vision onPlay={playTrailer} />

      <Shelf onPlay={setVideo} />
      </div>

      <section id="films" className={`${WRAP} pb-16 pt-10 md:pb-24 md:pt-12 [@media(orientation:portrait)_and_(max-width:1100px)]:pb-10`}>
        <Head center title="Previous work" line="Films our team has helped make." />
        <Reel />
        {/* Smaller than Our work, and about as wide as the reel above: 2 across on the narrowest phones (so the title and
            subtext stay readable), 3 from 360px, 4 on tablets, 5 on desktop. Titles and subtexts centred under each poster. */}
        <div id="film-grid" className="mx-auto mt-12 flex max-w-5xl flex-wrap justify-center gap-x-4 gap-y-8 [@media(min-width:360px)_and_(max-width:639px)]:gap-x-3 sm:max-w-[43rem] sm:gap-x-5 md:mt-16 lg:max-w-[60rem] [&>article]:w-[calc((100%-1rem)/2)] [@media(min-width:360px)_and_(max-width:639px)]:[&>article]:w-[calc((100%-1.5rem)/3)] sm:[&>article]:w-[calc((100%-2.5rem)/3)] md:[&>article]:w-[calc((100%-3.75rem)/4)] lg:[&>article]:w-[calc((100%-5rem)/5)]">
          {(moreFilms ? FILMS : FILMS.slice(0, filmsShown)).map((f, i) => (
            <Poster key={f.title} {...f} small arrive={i >= filmsShown ? i - filmsShown : undefined} sizes="(min-width: 1024px) 160px, (min-width: 640px) 160px, (min-width: 360px) 30vw, 45vw" onPlay={setVideo} />
          ))}
        </div>
        {/* FILM_ROWS rows stand open (two on desktop, four elsewhere), and the rest load only when asked for; where those
            rows hold them all, there is no button. */}
        <div className={`mt-12 text-center ${filmsShown >= FILMS.length ? 'hidden' : ''}`}>
          <button type="button" aria-expanded={moreFilms} aria-controls="film-grid" onClick={() => setMoreFilms((m) => !m)} className="inline-flex h-11 items-center gap-2 rounded-full px-6 text-sm font-medium ring-1 ring-inset ring-white/25 transition-colors duration-300 hover:bg-white hover:text-black">
            {moreFilms ? 'See less' : 'See more'}
            <ChevronDown size={16} className={`transition-transform duration-300 ${moreFilms ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </section>

      {/* "Made by people, on the ground" (INTERLUDES.production) is switched off for now; put <Interlude {...INTERLUDES.production} /> back here to bring it back. */}
      <People />

      <div>
      <Interlude {...INTERLUDES.next} />

      <Contact />
      </div>
      </main>

      <footer className="px-6 pb-28 sm:pb-36 text-sm text-white/60 md:px-12 lg:px-16">
        <div className="flex flex-col items-center gap-5 border-t border-white/10 pt-8 sm:grid sm:grid-cols-[1fr_auto_1fr]">
          {/* The wordmark in white, at the same quiet level as the lines beside it. */}
          <img src="assets/wordmark.png" alt="HAARUVE" translate="no" width="960" height="82" className="h-[8px] w-auto opacity-60 sm:h-[10px] sm:justify-self-start" />
          <p className="flex items-center gap-1.5">
            Made with love in Bengaluru <Heart size={13} aria-hidden="true" className="fill-[#ff5a6e] text-[#ff5a6e]" />
          </p>
          <p className="sm:justify-self-end">© 2026 Haaruve</p>
        </div>
      </footer>

      <Player video={video} onClose={() => setVideo(null)} />
      {area && <Carousel key={area.key} area={area} onClose={closeArea} />}
    </div>
  )
}
