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
function Bubbles({ links, className = '' }) {
  return (
    <ul className={`flex items-center gap-2.5 ${className}`}>
      {links.map(([name, href]) => {
        // IMDb is the same round bubble as the others, with the network's name in place of an icon.
        const imdb = name === 'IMDb'
        const cls = `relative grid h-8 w-8 place-items-center before:absolute before:-inset-x-0.5 before:-inset-y-1.5 before:content-[''] rounded-full bg-white/[0.07] text-white/80 ring-1 ring-inset ring-white/10 transition-colors duration-300 sm:h-9 sm:w-9 ${imdb ? 'text-[9.5px] font-black leading-none tracking-[-0.05em] sm:text-[10.5px]' : ''} ${href ? 'hover:bg-white hover:text-black' : ''}`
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
// colour back, 30 percent richer than before (saturate .65 to .85); touch screens keep the approved black and white.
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
      style={person.sat ? { '--sat': person.sat } : undefined}
      className={`${frame} object-cover grayscale ${person.pos ?? 'object-top'} ${colour ? 'saturate-[var(--sat,.85)] contrast-[.94] motion-safe:transition-[filter] motion-safe:duration-700 [@media(hover:hover)]:group-hover:grayscale-0' : ''}`}
    />
  )
}

// From 768px: three across, name, craft, paragraph, then the round links under the paragraph, all level across the three.
// Below 768px (phones and small tablets) three narrow columns would squeeze the words, so each founder is one stacked
// editorial row: portrait left, name and craft right, and an arrow that opens that founder's paragraph and links
// underneath. One founder opens at a time in the flow of the page; nothing else moves.
function Founder({ p }) {
  const [open, setOpen] = useState(false)
  return (
    <li className={`group grid min-w-0 grid-cols-[5.75rem_minmax(0,1fr)] gap-x-4 border-b border-white/10 pb-6 last:border-0 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-x-6 md:row-span-5 md:grid-cols-[minmax(0,1fr)] md:grid-rows-subgrid md:gap-x-0 md:border-0 md:pb-0`}>
      <div className="row-span-3 md:row-span-1">
        <Portrait person={p} colour sizes="(min-width: 1024px) 360px, (min-width: 768px) 220px, 128px" />
      </div>
      <h3 className="text-left text-lg font-normal leading-tight md:mt-5 md:text-center md:text-heading lg:mt-6">{p.name}</h3>
      <p className="mt-1.5 text-left [overflow-wrap:anywhere] text-[13px] leading-relaxed text-white/55 md:mt-2 md:text-center">
        {p.craft.map((c, i) => (
          <span key={c}>
            {i > 0 && ' · '}
            {c}
          </span>
        ))}
      </p>
      <button type="button" aria-expanded={open} aria-controls={`bio-${p.img}`} onClick={() => setOpen((o) => !o)} className="-ml-3 mt-1 inline-flex h-11 items-center gap-1 self-start justify-self-start rounded-full px-3 text-[13px] text-white/70 transition-colors duration-300 hover:text-white md:hidden">
        {open ? 'Less' : 'About'}
        <ChevronDown aria-hidden="true" size={16} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <p id={`bio-${p.img}`} className={`col-span-2 mt-4 max-w-[60ch] text-pretty text-left text-[15px] leading-relaxed text-white/80 md:col-span-1 md:mx-auto md:block md:max-w-[34ch] md:text-balance md:text-center ${open ? '' : 'hidden'}`}>{p.bio}</p>
      <Bubbles links={p.links} className={`col-span-2 mt-4 justify-start md:col-span-1 md:mt-5 md:justify-center ${open ? '' : 'max-md:hidden'}`} />
    </li>
  )
}
function Founders() {
  return (
    <ul className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-y-6 sm:mt-14 md:mt-16 md:grid-cols-3 md:gap-x-6 md:gap-y-0 lg:mt-[4.5rem] lg:gap-x-12">
      {TEAM.map((p) => <Founder key={p.name} p={p} />)}
    </ul>
  )
}

// One associate: portrait, name, role and a chevron. The chevron opens the films, the award and the line in the flow of the
// page; the tiles sit at the top of their row, so opening one never changes another's size. Someone with nothing to
// say yet (no work, no line) has no chevron: add the words in content.js and it appears.
function Associate({ a }) {
  const [open, setOpen] = useState(false)
  const id = `more-${a.name.toLowerCase().replace(/\W+/g, '-')}`
  return (
    <li className="min-w-0 text-center">
      <div className="mx-auto w-full max-w-[7.5rem] sm:max-w-[11rem] lg:max-w-[13.5rem]">
        <Portrait person={a} sizes="(min-width: 1024px) 216px, (min-width: 640px) 176px, 120px" />
      </div>
      <h3 className="mt-3 text-[15px] font-medium leading-tight sm:mt-4 sm:text-[1.125rem]">{a.name}</h3>
      <p className="mt-1 text-[13px] text-white/60 sm:text-sm">{a.role}</p>
      {(a.work || a.line) && (
        <>
          <button type="button" aria-expanded={open} aria-controls={id} aria-label={`${open ? 'Hide' : 'Show'} more about ${a.name}`} onClick={() => setOpen((o) => !o)} className="mx-auto mt-1 grid h-11 w-11 place-items-center rounded-full text-white/70 transition-colors duration-200 active:bg-white/15 [@media(hover:hover)]:hover:text-white">
            <ChevronDown size={18} className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
          </button>
          <div id={id} hidden={!open} className="mx-auto mt-1 max-w-[30ch] text-balance">
            {a.work && <p className="text-[13px] font-medium leading-snug text-white/85 sm:text-[14px]">{a.work}</p>}
            {a.award && <p className="mt-1 text-xs leading-snug text-white/60 sm:text-[13px]">{a.award}</p>}
            {a.line && <p className="mt-3 text-xs leading-snug text-white/60 sm:text-[13px] sm:leading-relaxed">{a.line}</p>}
          </div>
        </>
      )}
    </li>
  )
}

// Four across from 1024px; two by two on phones and tablets. Quieter and smaller than the founders.
function Associates() {
  return (
    <div className="mx-auto mt-20 max-w-5xl border-t border-white/10 pt-16 sm:mt-28 sm:pt-20 lg:mt-32">
      <header className="story-rise text-center">
        <h2 className="text-balance text-title">Our associates</h2>
        <p className={`mx-auto mt-4 max-w-md ${BODY} text-white/60`}>People whose work we admire, and always look forward to creating with.</p>
      </header>
      <ul className="mx-auto mt-12 grid max-w-2xl grid-cols-2 items-start gap-x-4 gap-y-10 sm:mt-14 sm:gap-x-10 lg:max-w-5xl lg:grid-cols-4 lg:gap-x-8">
        {ASSOCIATES.filter((a) => !a.hidden).map((a) => <Associate key={a.name} a={a} />)}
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
