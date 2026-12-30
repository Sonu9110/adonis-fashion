'use client'

import { SITE, waLink } from '@/lib/site'
import Logo from './Logo'
import { scrollToId } from '@/lib/lenis'

const LINKS = [
  { label: 'Collection', id: 'collection' },
  { label: 'Brands', id: 'brands' },
  { label: 'Offer', id: 'offer' },
  { label: 'Visit', id: 'visit' },
]

export default function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-coal">
      <div className="mx-auto max-w-[1600px] px-5 py-16 md:px-10 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <span className="text-[16px]">
              <Logo />
            </span>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-bone/45">
              {SITE.tagline} Levi’s, U.S. Polo Assn. and Rare Rabbit — beside Bank
              of Maharashtra, Gandhi Chowk, Raichur.
            </p>

            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-bone/20 px-6 py-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-bone transition-all hover:border-bone hover:bg-bone hover:text-ink"
            >
              Chat on WhatsApp
            </a>
          </div>

          <div className="md:col-span-3 md:col-start-7">
            <p className="eyebrow">Explore</p>
            <ul className="mt-5 space-y-3">
              {LINKS.map((l) => (
                <li key={l.id}>
                  <button
                    onClick={() => scrollToId(l.id)}
                    className="link-underline text-sm text-bone/60 transition-colors hover:text-bone"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="eyebrow">Contact</p>
            <ul className="mt-5 space-y-3 text-sm text-bone/60">
              <li>
                <a
                  href={waLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline"
                >
                  +91 94489 75236
                </a>
              </li>
              <li>
                <a
                  href={SITE.instagram.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline"
                >
                  {SITE.instagram.handle}
                </a>
              </li>
              <li className="leading-relaxed text-bone/40">
                Beside Bank of Maharashtra,
                <br />
                Gandhi Chowk, Raichur – 584101
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-white/[0.07] pt-7 text-[10px] uppercase tracking-[0.24em] text-bone/30 sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Adonis Fashion. All rights reserved.</span>
          <span>Raichur · Karnataka · India</span>
        </div>
      </div>
    </footer>
  )
}
