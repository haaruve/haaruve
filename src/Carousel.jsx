import { useEffect, useRef } from 'react'
import { ArrowRight, X } from 'lucide-react'
import { src } from './content.js'
import { BUTTON } from './ui.js'

// One discipline's picture and write-up, full screen over the page.
export default function Carousel({ area, onClose }) {
  const dialog = useRef(null)

  useEffect(() => {
    const d = dialog.current
    // Grow out of the tile that was pressed.
    const tile = document.querySelector(`#horizon a[href="#explore-${area.key}"]`)?.getBoundingClientRect()
    if (tile) d.style.transformOrigin = `${tile.x + tile.width / 2}px ${tile.y + tile.height / 2}px`
    d.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
      d.close()
    }
  }, [area])

  return (
    <dialog
      ref={dialog}
      aria-label={area.title}
      // The close event arrives late; ignore it if the dialog has been opened again meanwhile.
      onClose={() => !dialog.current?.open && onClose()}
      className="m-0 h-[100dvh] max-h-none w-screen max-w-none overflow-hidden bg-black p-0 font-albert text-white motion-safe:animate-[pop_.45s_cubic-bezier(.2,.8,.2,1)_both]"
    >
      <button type="button" onClick={() => dialog.current.close()} aria-label="Close" className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur transition-colors duration-300 hover:bg-white hover:text-black md:right-8 md:top-6">
        <X size={20} />
      </button>
      {/* Phones and tablets: the picture, then the words under it; the picture takes whatever height the words leave, so no
          black is left under them. Scrolls when the words are long. Desktop: words centred on the picture's quiet left side. */}
      <div tabIndex={0} className="h-full overflow-y-auto">
        <figure className="relative flex min-h-full flex-col lg:block lg:h-full">
          <img src={src(area.img)} srcSet={area.srcSet} sizes="100vw" alt={area.alt} className={`min-h-[46dvh] w-full flex-1 object-cover [mask-image:linear-gradient(black_75%,transparent)] lg:h-full lg:[mask-image:none] ${area.pos}`} />
          <figcaption className="scrim [--a:.9] [--dir:to_left] [--e:70%] px-6 pb-12 pt-4 md:px-12 lg:absolute lg:inset-y-0 lg:left-0 lg:flex lg:w-[min(42rem,56%)] lg:flex-col lg:overflow-y-auto lg:py-20 lg:pl-16 lg:pr-24">
            <div className="max-w-xl lg:my-auto">
              <h2 className="text-title">{area.title}</h2>
              <p className="mt-2 text-[15px] text-white/60">{area.line}</p>
              {/* Three layers, not four: the title, the kinds of work under it, and one paragraph. */}
              <p className="mt-5 text-[15px] leading-relaxed text-white/80">{area.about}</p>
              {/* The next step: the work itself, or a conversation. */}
              <div className="mt-8 flex flex-wrap gap-3">
                <a href={area.work} onClick={(e) => (e.preventDefault(), onClose(area.work))} className={BUTTON}>
                  See the work <ArrowRight size={16} />
                </a>
                <a href="#contact" onClick={(e) => (e.preventDefault(), onClose('#contact'))} className="inline-flex h-11 items-center rounded-full px-6 text-sm font-medium ring-1 ring-inset ring-white/30 transition-colors duration-300 hover:bg-white hover:text-black">
                  Start a conversation
                </a>
              </div>
            </div>
          </figcaption>
        </figure>
      </div>
    </dialog>
  )
}
