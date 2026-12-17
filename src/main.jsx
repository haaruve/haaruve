import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Sections from './Sections.jsx'
import WhatsApp from './WhatsApp.jsx'

// A plain visit opens on the landing video; a shared or reloaded #section link opens on that section; #explore-<key>
// opens that service. The browser can't jump to a section React hasn't drawn yet, so the page goes there once it has.
history.scrollRestoration = 'manual'
const goTo = (hash, behavior) => {
  const target = hash.length > 1 && !hash.startsWith('#explore-') && document.getElementById(decodeURIComponent(hash.slice(1)))
  if (target) target.scrollIntoView({ behavior })
  return Boolean(target)
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Sections />
    <WhatsApp />
  </StrictMode>,
)

if (location.hash && !location.hash.startsWith('#explore-')) {
  // React draws the page a moment after this runs: try each frame for up to ~2 s, then again once the pictures above have
  // loaded and pushed it down. An address that names no section is dropped.
  let tries = 120
  const land = () => goTo(location.hash, 'instant') || (--tries ? requestAnimationFrame(land) : history.replaceState(null, '', location.pathname + location.search))
  requestAnimationFrame(land)
  addEventListener('load', () => setTimeout(() => goTo(location.hash, 'instant'), 50), { once: true })
}
// Back and Forward between sections: the browser leaves the scrolling to us when restoration is manual.
addEventListener('hashchange', () => goTo(location.hash, 'instant'))

// A held page (index.css .pin) stays put under the page sliding over it, so the browser thinks a button on it is in
// view. When keyboard focus lands on one that is covered (Shift+Tab back), that page comes back to the top (WCAG 2.4.11).
// Its parent's top is where the page starts: a stuck page's own box is already at the top, so scrollIntoView does nothing.
// Keyboard focus only: a tap on Let's Fly focuses it too, and must not pull the page back while it scrolls away.
addEventListener('focusin', (e) => e.target.matches?.(':focus-visible') && requestAnimationFrame(() => {
  const page = e.target.closest?.('.pin, .pin-wide, #home')
  const r = e.target.getBoundingClientRect()
  const top = page && document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)
  if (top && !e.target.contains(top) && !top.contains(e.target)) scrollTo({ top: page.parentElement.getBoundingClientRect().top + scrollY, behavior: 'instant' })
}))
