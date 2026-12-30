'use client'

import { SITE, waLink } from '@/lib/site'
import Logo from './Logo'
import { scrollToId } from '@/lib/lenis'

const LINKS = [
  { label: 'Collection', id: 'collection' },
  { label: 'Brands', id: 'brands' },
  { label: 'Offer', id: 'offer' },
  { label: 'Visit us', id: 'visit' },
]

export default function Footer() {
  return (
    <footer id="footer" className="relative isolate overflow-hidden border-t border-white/[0.08] bg-[#0b0b0c]">
      <div aria-hidden className="pointer-events-none absolute -right-28 -top-48 -z-10 h-[34rem] w-[34rem] rounded-full bg-gold/[0.08] blur-[110px]" />
      <div className="mx-auto max-w-[1600px] px-5 pb-7 pt-16 md:px-10 md:pt-24">
        <div className="mb-16 flex flex-col justify-between gap-8 border-b border-white/[0.09] pb-12 md:mb-20 md:flex-row md:items-end md:pb-16">
          <div>
            <p className="eyebrow">The final touch</p>
            <h2 className="mt-5 max-w-3xl font-display text-4xl leading-[1.05] text-bone sm:text-5xl md:text-7xl">
              Find your <span className="italic text-gold">own</span> kind of style.
            </h2>
          </div>
          <button
            onClick={() => scrollToId('collection')}
            className="group inline-flex w-fit items-center gap-4 border-b border-gold/50 pb-3 text-[10px] font-semibold uppercase tracking-[0.24em] text-bone transition-colors hover:text-gold"
          >
            Explore the collection
            <span aria-hidden className="text-lg transition-transform group-hover:translate-x-1">↗</span>
          </button>
        </div>

        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-5">
            <span className="inline-block text-[16px]"><Logo /></span>
            <p className="mt-6 max-w-sm text-sm leading-7 text-bone/55">
              {SITE.tagline} Levi’s, U.S. Polo Assn. and Rare Rabbit, all in the heart of Raichur.
            </p>
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center gap-3 rounded-full border border-gold/40 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-bone transition-all hover:border-gold hover:bg-gold hover:text-ink"
            >
              <span aria-hidden className="text-sm">↗</span> Chat with our team
            </a>
          </div>

          <div className="lg:col-span-2 lg:col-start-7">
            <p className="eyebrow">Explore</p>
            <ul className="mt-5 space-y-3.5">
              {LINKS.map((link) => (
                <li key={link.id}>
                  <button onClick={() => scrollToId(link.id)} className="link-underline text-sm text-bone/60 transition-colors hover:text-bone">
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <p className="eyebrow">Come say hello</p>
            <ul className="mt-5 space-y-3.5 text-sm">
              <li>
                <a href={waLink()} target="_blank" rel="noopener noreferrer" className="link-underline text-bone/75 hover:text-bone">
                  +91 94489 75236
                </a>
              </li>
              <li>
                <a href={SITE.instagram.url} target="_blank" rel="noopener noreferrer" className="link-underline text-bone/75 hover:text-bone">
                  {SITE.instagram.handle}
                </a>
              </li>
              <li className="max-w-xs pt-1 leading-6 text-bone/45">
                {SITE.address.line1}, {SITE.address.line2}<br />
                {SITE.address.city} — {SITE.address.pin}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/[0.09] pt-6 text-[9px] uppercase tracking-[0.2em] text-bone/35 sm:flex-row sm:items-center sm:justify-between md:mt-20">
          <span>© {new Date().getFullYear()} Adonis Fashion. All rights reserved.</span>
          <span>Raichur <span className="px-1 text-gold/70">·</span> Karnataka <span className="px-1 text-gold/70">·</span> India</span>
        </div>
      </div>
    </footer>
  )
}
