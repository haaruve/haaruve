import { useEffect, useRef } from 'react'

// A background video starts by itself, plays while it is in view and rests while it is not. A browser that refuses
// autoplay (a phone in Low Power Mode or saving data) leaves the poster up; the video is retried when it becomes
// playable, when the tab returns, and on the first touch, click or key anywhere on the page, so nobody has to find the
// video itself. Returns a toggle for the visitor; their pause sticks. onRefused lets the page show something else.
export default function useViewportVideo(ref, onRefused) {
  const wanted = useRef(true)
  useEffect(() => {
    const v = ref.current
    let inView = false
    const go = () => {
      if (wanted.current && inView && v.paused) v.play().catch((e) => { if (e.name === 'NotAllowedError') onRefused?.() })
    }
    const seen = new IntersectionObserver((entries) => {
      inView = entries.at(-1).isIntersecting
      if (inView) go()
      else v.pause()
    }, { threshold: 0.2 })
    seen.observe(v)
    // A film further down (preload="none") starts downloading one screen before it is reached, not with the page.
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) (v.preload = 'auto'), near.disconnect() }, { rootMargin: '100% 0px' })
    near.observe(v)
    const retry = ['canplay', 'loadeddata']
    retry.forEach((e) => v.addEventListener(e, go))
    const again = ['pointerup', 'touchend', 'click', 'keydown', 'pageshow']
    again.forEach((e) => addEventListener(e, go, { passive: true }))
    document.addEventListener('visibilitychange', go)
    return () => {
      seen.disconnect()
      near.disconnect()
      retry.forEach((e) => v.removeEventListener(e, go))
      again.forEach((e) => removeEventListener(e, go))
      document.removeEventListener('visibilitychange', go)
    }
  }, [ref, onRefused])
  return () => {
    const v = ref.current
    wanted.current = v.paused
    if (v.paused) v.play().catch(() => {})
    else v.pause()
  }
}
