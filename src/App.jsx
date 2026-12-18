import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronDown, Menu, X } from 'lucide-react'
import Home from './Home.jsx'
import useViewportVideo from './useOffscreenPause.js'
import { AV1, SKIP } from './ui.js'
import { CONTACT } from './content.js'

// The owner's landing film comes in two cuts made for their screens: wide for landscape, vertical for portrait (never
// a crop of the other). Each loops on the HAARUVE wordmark, so the poster (its first frame, about 15 KB, also painted
// by index.html before any script) shows at once and the film takes over without a jump. Only one file is downloaded:
// - every screen streams 1080p, phones included (owner, 16 December 2026);
// - a slow one (Chrome's 3G label or Data Saver; Safari reports nothing) keeps the wordmark still while the 720p copy
//   downloads whole, then plays it from memory, so the film never freezes midway. A 1080p stream that has not started
//   within 4 seconds, or stops to buffer, falls back to the same. Chrome's downlink figure is too rough to trust.
// - 2G is treated the same way as a slow link. The film always starts by itself, whatever the motion setting: the
//   pause control (keyboard on the hero, a tap on the reel) is how a visitor stops it.
const TALL = matchMedia('(max-aspect-ratio: 1/1)')
const film = (tall, low) => {
  const c = navigator.connection // Chrome and Android only
  const slow = low || !!(c && (c.saveData || /[23]g/.test(c.effectiveType)))
  const kind = tall ? 'tall' : 'wide'
  const file = `assets/hero-${kind}-${slow ? '720.mp4' : AV1 ? '1080.av1.mp4' : '1080.mp4'}`
  return { file, whole: slow, poster: `assets/hero-${kind}-poster.webp` }
}

// The HAARUVE wordmark is the way home, so there is no Home link. Each link lands on the start of its section.
export const NAV_LINKS = [['Services', '#horizon'], ['Our work', '#reel'], ['Team', '#team'], ['Contact', '#contact']]

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const video = useRef(null)
  const hero = useRef(null)
  const [paused, setPaused] = useState(false)
  const toggleVideo = useViewportVideo(video, undefined, hero)
  // A tablet turned on its side swaps to the other cut.
  const [tall, setTall] = useState(TALL.matches)
  useEffect(() => {
    const turn = () => setTall(TALL.matches)
    TALL.addEventListener('change', turn)
    return () => TALL.removeEventListener('change', turn)
  }, [])
  const [low, setLow] = useState(false)
  const pick = useMemo(() => film(tall, low), [tall, low])
  const [held, setHeld] = useState(null) // the whole 720p film in memory, on slow connections
  useEffect(() => {
    if (!pick.whole || !pick.file) return
    let url, live = true
    fetch(pick.file).then((r) => r.blob()).then((b) => live && setHeld((url = URL.createObjectURL(b)))).catch(() => {})
    return () => { live = false; setHeld(null); if (url) URL.revokeObjectURL(url) }
  }, [pick])
  const filmSrc = pick.whole ? held ?? undefined : pick.file ?? undefined
  // Back to the wordmark still (unloading the stream) while the lighter copy downloads whole.
  const stalled = () => {
    if (pick.whole) return
    const v = video.current
    v.removeAttribute('src')
    v.load()
    setLow(true)
  }
  useEffect(() => {
    if (pick.whole || !pick.file?.includes('-1080')) return
    const late = setTimeout(() => video.current?.readyState < 3 && stalled(), 4000)
    return () => clearTimeout(late)
  }, [pick])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // The open menu: Escape closes it and returns focus to its button, the page under it stays still, and it never
  // stays open when the screen turns wide enough for the desktop links.
  const menuButton = useRef(null)
  useEffect(() => {
    if (!mobileMenuOpen) return
    const wide = matchMedia('(min-width: 768px)')
    const close = () => setMobileMenuOpen(false)
    const onKey = (e) => e.key === 'Escape' && (close(), menuButton.current?.focus())
    document.documentElement.style.overflow = 'hidden'
    document.documentElement.dataset.menu = ''
    addEventListener('keydown', onKey)
    wide.addEventListener('change', close)
    return () => {
      document.documentElement.style.overflow = ''
      delete document.documentElement.dataset.menu
      removeEventListener('keydown', onKey)
      wide.removeEventListener('change', close)
    }
  }, [mobileMenuOpen])

  const solid = scrolled && !mobileMenuOpen

  return (
    // One rounded-edge taller than the screen: About's rounded top overlaps that strip, so the landing film fills the whole
    // screen at rest and About rises over it as a whole page (17 Dec 2026). The film and the cue hold while it does: each
    // is fixed (.pin-fixed) and cut to the header's box (.pin-clip).
    <header ref={hero} id="home" className="relative h-[calc(100svh+var(--chapter-r))] w-full overflow-hidden bg-black font-albert">
      <div className="pin-clip absolute inset-0">
      <video
        aria-hidden="true"
        tabIndex={-1} /* Firefox otherwise makes the video a Tab stop */
        ref={video}
        className="pin-fixed absolute inset-0 h-full w-full object-cover object-center"
        src={filmSrc}
        autoPlay
        preload="auto"
        onPlay={() => setPaused(false)}
        onPause={() => setPaused(true)}
        onWaiting={(e) => {
          // A momentary hiccup is not a slow link: fall back only if it is still starved after 1.5 s.
          const v = e.currentTarget
          if (v.currentTime > 0.5) setTimeout(() => !v.paused && v.readyState < 3 && stalled(), 1500)
        }}
        poster={pick.poster}
        muted
        loop
        playsInline
      />
      </div>
      {/* Autoplay refused (Low Power Mode, data savers): the wordmark poster stays, a still of the film, until the first touch. */}
      <nav
        className="fixed inset-x-0 top-0 z-30 flex h-[72px] items-center justify-between px-6 md:px-12 lg:px-16"
      >
        {/* The glass is its own layer, exactly the bar's height: a precise lower edge with a hairline, nothing darkening the film
            below it (17 Dec refinement). Without backdrop-filter it falls back to a plain translucent black. */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 -z-10 h-full border-b transition-[background-color,backdrop-filter,border-color] duration-500 [@supports_not_(backdrop-filter:blur(1px))]:bg-black/75 ${
            mobileMenuOpen ? 'border-transparent bg-transparent' : solid ? 'border-white/10 bg-black/55 backdrop-blur-xl backdrop-saturate-[1.15]' : 'border-white/[0.08] bg-black/20 backdrop-blur-md'
          }`}
        />
        <a href="#about" className={`${SKIP} focus:left-6 focus:top-4 focus:z-10`}>
          Skip to content
        </a>
        <h1 translate="no" onClick={() => setMobileMenuOpen(false)} className="text-lg font-semibold tracking-tight text-white sm:text-xl">
          <Home mark={scrolled && !mobileMenuOpen} />
        </h1>
        <div className="-mr-4 hidden items-center gap-1 md:flex lg:gap-2">
          {NAV_LINKS.map(([link, href]) => (
            <a key={link} href={href} className="rounded-full px-4 py-2 text-sm text-white/80 ring-1 ring-inset ring-transparent transition-colors duration-300 hover:bg-white/10 hover:text-white hover:ring-white/10 focus-visible:bg-white/10 focus-visible:text-white [@media(pointer:coarse)]:py-3">
              {link}
            </a>
          ))}
        </div>

        <button
          ref={menuButton}
          type="button"
          aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((open) => !open)}
          className="relative z-50 -mr-2 flex h-11 w-11 items-center justify-center text-white transition-transform active:scale-90 md:hidden"
        >
          <Menu className={`absolute transition-[transform,opacity] duration-300 ${mobileMenuOpen ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'}`} />
          <X className={`absolute transition-[transform,opacity] duration-300 ${mobileMenuOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'}`} />
        </button>
      </nav>

      {/* Slides in from the right, the side the menu button is on. */}
      <div
        inert={!mobileMenuOpen}
        className={`fixed inset-y-0 right-0 z-[25] h-[100svh] w-full bg-black transition-[transform,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none md:hidden ${
          mobileMenuOpen ? 'translate-x-0 opacity-100' : 'pointer-events-none translate-x-full opacity-0'
        }`}
      >
        {/* Like end titles: each word rises out of its own line, one after another, the contact line last. */}
        <div className="flex h-full flex-col px-6 pb-[max(2.25rem,env(safe-area-inset-bottom))] pt-[72px]">
          <div className="my-auto flex flex-col gap-1">
            {NAV_LINKS.map(([link, href], i) => (
              <span key={link} className="overflow-hidden py-1">
                <a
                  href={href}
                  onClick={() => setMobileMenuOpen(false)}
                  style={{ transitionDelay: mobileMenuOpen ? `${120 + i * 70}ms` : '0ms' }}
                  className={`block text-title text-white/90 transition-[transform,color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] hover:text-white motion-reduce:transition-none ${mobileMenuOpen ? 'translate-y-0' : 'translate-y-full'}`}
                >
                  {link}
                </a>
              </span>
            ))}
          </div>
          <div
            style={{ transitionDelay: mobileMenuOpen ? '480ms' : '0ms' }}
            className={`flex flex-col gap-1 border-t border-white/10 pt-5 transition-opacity duration-700 motion-reduce:transition-none ${mobileMenuOpen ? 'opacity-100' : 'opacity-0'}`}
          >
            {/* Set at the foot of the page like the credits of a film: the number large and light, the address quieter. */}
            <a href={CONTACT.tel} className="inline-flex min-h-11 items-center text-[1.5rem] font-light tabular-nums tracking-[0.01em] text-white">{CONTACT.phone}</a>
            <a href={CONTACT.mailto} className="inline-flex min-h-11 items-center text-[15px] text-white/65 underline-offset-4 hover:text-white hover:underline">{CONTACT.email}</a>
          </div>
        </div>
      </div>

      {/* A click or tap on the picture pauses it and starts it again; no words or symbols sit on the film. */}
      <div onClick={toggleVideo} className="relative z-10 h-full" />

      {/* The invitation: the landing page is not the whole site. A plain link to the introduction, above the tap layer so a
          tap here scrolls and never pauses the film. The chevron nods three times, then rests (CSS, none with reduced motion). */}
      {/* The landing cue (17 Dec 2026): what the studio does, as a quiet line with hairline dividers, over one frosted-glass
          pill, the nav's material, so it reads as a button on any frame of the film and needs no dark patch. The wrapper
          lets taps through; only the pill takes them, so a tap scrolls and never pauses the film. The chevron nods three
          times, then rests (CSS, none with reduced motion). */}
      {/* Smaller and quieter (owner, 17 Dec 2026): a 36px pill with a mouse, 44px on touch (the tap minimum), and the line
          at 70% white. Full height so it holds with the film. */}
      <div className="pin-clip pointer-events-none absolute inset-0 z-20">
      <div className="pin-fixed absolute inset-0 flex flex-col items-center justify-end gap-3 px-6 pb-[calc(max(2rem,env(safe-area-inset-bottom))+var(--chapter-r))]">
        <p className="flex items-center text-xs font-medium tracking-[0.03em] text-white/70 [text-shadow:0_1px_12px_rgb(0_0_0/.8),0_0_3px_rgb(0_0_0/.4)] sm:text-[13px]">
          {['Films', 'Branding', 'AI', 'Production'].map((w, i) => (
            <span key={w} className={i ? "relative ml-3 pl-3 before:absolute before:left-0 before:top-1/2 before:h-2.5 before:w-px before:-translate-y-1/2 before:bg-white/35 before:content-['']" : ''}>{w}</span>
          ))}
        </p>
        <a href="#about" aria-label="Let’s Fly: scroll to the introduction" className="pointer-events-auto inline-flex h-9 items-center gap-1.5 rounded-full bg-white/10 pl-4 pr-3 text-sm font-medium tracking-[-0.01em] text-white ring-1 ring-inset ring-white/25 backdrop-blur-md transition-colors duration-300 hover:bg-white/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white [@media(pointer:coarse)]:h-11 [@media(pointer:coarse)]:pl-5">
          Let’s Fly
          <ChevronDown aria-hidden="true" size={16} strokeWidth={2} className="cue" />
        </a>
      </div>
      </div>

      {/* Seen only when focused with the keyboard (WCAG 2.2.2: the looping film can be paused). */}
      <button
        type="button"
        onClick={toggleVideo}
        className={`${SKIP} focus:left-1/2 focus:top-24 focus:z-20 focus:-translate-x-1/2 focus:whitespace-nowrap`}
      >
        {paused ? 'Play the background video' : 'Pause the background video'}
      </button>
    </header>
  )
}
