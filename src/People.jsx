import { useState } from 'react'
import { siBehance, siInstagram } from 'simple-icons'
import { ChevronDown } from 'lucide-react'
import { ASSOCIATES, TEAM, src } from './content.js'
import { BODY, SECTION } from './ui.js'

// Round links under each founder. simple-icons no longer carries LinkedIn, so its "in" is drawn here. A network with no
// address yet still shows its bubble, but as plain art: it links once the address is added in content.js (TEAM).
const ICON = {
  Instagram: <path d={siInstagram.path} />,
  Behance: <path d={siBehance.path} />,
  LinkedIn: (
    <>
      <circle cx="4.4" cy="4.4" r="2.2" />
      <rect x="2.4" y="9" width="4" height="12" />
      <path d="M9.4 9h3.8v1.8c.7-1.2 2.100-2.100 4-2.100 3.600 0 4.400 2.400 4.400 5.400V21h-4v-5.800c0-1.500-.3-2.700-1.900-2.700-1.700 0-2.300 1.200-2.300 2.700V21h-4z" />
    </>
  ),
}
function Bubbles({ links }) {
  return (
    <ul className="mt-2.5 flex items-center justify-center gap-1.5 sm:mt-4 sm:justify-start sm:gap-2.5">
      {links.map(([name, href]) => {
        // IMDb is drawn as its own badge: a cream tile with the name in black, the way the network shows itself.
        const imdb = name === 'IMDb'
        const cls = imdb
          ? `grid h-8 place-items-center rounded-[9px] bg-[#f5eada] px-2.5 text-[13px] font-black leading-none tracking-[-0.06em] text-black transition-opacity duration-300 sm:h-9 sm:px-3 sm:text-[14px] ${href ? 'hover:opacity-80' : ''}`
          : `grid h-8 w-8 place-items-center rounded-full bg-white/[0.07] text-white/80 ring-1 ring-inset ring-white/10 transition-colors duration-300 sm:h-9 sm:w-9 ${href ? 'hover:bg-white hover:text-black' : ''}`
        const icon = imdb ? 'IMDb' : <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">{ICON[name]}</svg>
        return (
          <li key={name}>
            {href ? <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${name} (opens in a new tab)`} className={cls}>{icon}</a> : <span aria-hidden="true" className={cls}>{icon}</span>}
          </li>
        )
      })}
    </ul>
  )
}

// Founders and associates. Founders are name, craft, one paragraph (the owner's brief, 8 December).
// All the words are in content.js; this file is only the two layouts and the one portrait they share.

// Every portrait is the same 4:5 frame, black and white. Where the original is in colour (`colour`), a mouse brings the
// colour back; touch screens keep the approved black and white.
function Portrait({ person, sizes, colour }) {
  const frame = 'aspect-[4/5] w-full rounded-lg sm:rounded-2xl'
  if (!person.img)
    // No photograph supplied yet: initials on a plain tile, never a stand-in face.
    return (
      <div aria-hidden="true" className={`${frame} grid place-items-center bg-white/[0.05] text-title font-light text-white/40 ring-1 ring-inset ring-white/10`}>
        {person.name.split(' ').map((w) => w[0]).join('')}
      </div>
    )
  return (
    <img
      src={src(person.img)}
      srcSet={person.width > 480 ? `${src(`${person.img}-480`)} 480w, ${src(person.img)} ${person.width}w` : undefined}
      sizes={sizes}
      width="800"
      height="1000"
      alt={`Portrait of ${person.name}`}
      loading="lazy"
      className={`${frame} object-cover grayscale ${person.pos ?? 'object-top'} ${colour ? 'saturate-[.65] contrast-[.94] motion-safe:transition-[filter] motion-safe:duration-700 [@media(hover:hover)]:group-hover:grayscale-0' : ''}`}
    />
  )
}

// Three across on every screen, phones included, with name, links and paragraph level across all three. Desktop and
// tablets: name, craft, the round links, then the paragraph. Phones: the columns are too narrow for the crafts and
// paragraphs, so the links stand under each name and one arrow opens all three paragraphs together.
function Founders() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <ul className="mx-auto mt-12 grid max-w-6xl grid-cols-3 gap-x-2 sm:mt-16 sm:gap-x-6 lg:mt-[4.5rem] lg:gap-x-12">
        {TEAM.map((p) => (
          <li key={p.name} className="group row-span-5 grid min-w-0 grid-cols-[minmax(0,1fr)] grid-rows-subgrid">
            <Portrait person={p} colour sizes="(min-width: 1024px) 360px, (min-width: 640px) 220px, 120px" />
            <h3 className="mt-3 text-center text-[15px] font-normal leading-tight sm:mt-5 sm:text-left sm:text-heading lg:mt-6">{p.name}</h3>
            <p className="mt-1.5 hidden [overflow-wrap:anywhere] text-[13px] leading-relaxed text-white/55 sm:mt-2 sm:block">
              {p.craft.map((c, i) => (
                <span key={c}>
                  {i > 0 && ' · '}
                  {c}
                </span>
              ))}
            </p>
            <Bubbles links={p.links} />
            <p id={`bio-${p.img}`} className={`mt-4 text-pretty text-xs leading-snug text-white/80 sm:block sm:text-[15px] sm:leading-relaxed ${open ? '' : 'hidden'}`}>{p.bio}</p>
          </li>
        ))}
      </ul>
      <div className="mt-3 flex justify-center sm:hidden">
        <button type="button" aria-expanded={open} aria-controls={TEAM.map((p) => `bio-${p.img}`).join(' ')} aria-label={open ? 'Show less about the founders' : 'Show more about the founders'} onClick={() => setOpen((o) => !o)} className="grid h-11 w-11 place-items-center rounded-full text-white/80 ring-1 ring-inset ring-white/20 transition-colors duration-300 active:bg-white active:text-black">
          <ChevronDown size={18} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </button>
      </div>
    </>
  )
}

// Smaller than the founders: two across on phones, tablets and narrow windows; four in one row from 1024px. Portrait, name, role, one line, then the credits.
function Associates() {
  return (
    <div className="mx-auto mt-20 max-w-5xl border-t border-white/10 pt-16 sm:mt-28 sm:pt-20 lg:mt-32">
      <header className="story-rise text-center">
        <h2 className="text-balance text-title">Our associates</h2>
        <p className={`mx-auto mt-4 max-w-md ${BODY} text-white/60`}>People whose work we admire, and always look forward to creating with.</p>
      </header>
      <ul className="assoc mx-auto mt-12 grid max-w-2xl grid-cols-2 gap-x-4 gap-y-12 sm:mt-14 sm:gap-x-10 sm:gap-y-16 lg:max-w-4xl lg:grid-cols-3 lg:gap-x-10">
        {ASSOCIATES.filter((a) => !a.hidden).map((a) => (
          <li key={a.name} className="min-w-0">
            <Portrait person={a} sizes="(min-width: 1024px) 300px, (min-width: 640px) 300px, 180px" />
            {/* Three layers: the name with its role as one; the films and award; the line about them. */}
            <h3 className="mt-4 text-[17px] font-medium leading-tight sm:mt-5 sm:text-[1.375rem]">{a.name}</h3>
            <p className="mt-1 text-[13px] text-white/60 sm:text-sm">{a.role}</p>
            <p className="mt-4 text-[13px] font-medium leading-snug text-white/85 sm:text-[15px]">{a.work}</p>
            {a.award && <p className="mt-1 text-xs leading-snug text-white/60 sm:text-[13px]">{a.award}</p>}
            <p className="mt-4 text-xs leading-snug text-white/55 sm:text-[13px] sm:leading-relaxed">{a.line}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function People() {
  return (
    <section id="team" aria-labelledby="team-title" className={`${SECTION} md:pb-28 [@media(orientation:portrait)_and_(max-width:1100px)]:pt-12 [@media(orientation:portrait)_and_(max-width:1100px)]:scroll-mt-8`}>
      <header className="story-rise mx-auto max-w-5xl text-center">
        <h2 id="team-title" className="text-balance text-title">Who we are</h2>
      </header>
      <Founders />
      <Associates />
    </section>
  )
}
