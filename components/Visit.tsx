import { SITE, mapsDirections, mapsEmbed, waLink } from '@/lib/site'
import { Reveal, Words } from './Reveal'

const HOURS = [
  { day: 'Monday – Saturday', time: '10:30 AM – 9:30 PM' },
  { day: 'Sunday', time: '11:00 AM – 9:00 PM' },
]

export default function Visit() {
  return (
    <section id="visit" className="scroll-mt-24 bg-ivory py-16 text-ink md:py-24">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="grid min-w-0 gap-12 lg:grid-cols-2 lg:items-stretch lg:gap-16">
          {/* Left — details */}
          <div className="min-w-0">
            <Reveal>
              <p className="eyebrow text-ink/40">Visit the Store</p>
            </Reveal>

            <h2 className="mt-5 font-display text-[clamp(2.2rem,5vw,4rem)] leading-[1.02] tracking-tight">
              <Words text="Find us at" />
              <br />
              <Words text="Gandhi Chowk." className="italic text-gold" delay={0.1} />
            </h2>

            <Reveal delay={0.2}>
              <address className="mt-10 not-italic">
                <p className="font-display text-2xl leading-snug md:text-[1.75rem]">
                  Adonis Fashion
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-ink/65">
                  Beside Bank of Maharashtra
                  <br />
                  Gandhi Chowk, Raichur – 584101
                  <br />
                  Karnataka, India
                </p>
              </address>
            </Reveal>

            <Reveal delay={0.28}>
              <div className="mt-10 grid gap-8 border-t border-ink/10 pt-10 sm:grid-cols-2">
                <div>
                  <p className="eyebrow text-ink/35">Store Hours</p>
                  <ul className="mt-4 space-y-2">
                    {HOURS.map((h) => (
                      <li key={h.day} className="text-sm text-ink/65">
                        <span className="block text-[11px] uppercase tracking-[0.2em] text-ink/40">
                          {h.day}
                        </span>
                        {h.time}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="eyebrow text-ink/35">Reach Us</p>
                  <ul className="mt-4 space-y-2 text-sm text-ink/65">
                    <li>
                      <a
                        href={waLink()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline"
                      >
                        WhatsApp · +91 94489 75236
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
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.36}>
              <div className="mt-10 flex flex-wrap gap-3">
                <a
                  href={mapsDirections}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-bone transition-colors hover:bg-gold hover:text-ink"
                >
                  Get Directions
                </a>
                <a
                  href={waLink("Hi Adonis Fashion! I'd like to visit the store — could you share the exact location?")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink transition-colors hover:border-ink hover:bg-ink hover:text-bone"
                >
                  Ask on WhatsApp
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right — map */}
          <Reveal delay={0.15} className="min-w-0 lg:h-full">
            <div className="group relative h-[380px] w-full min-w-0 overflow-hidden rounded-sm border border-ink/10 bg-coal sm:h-[460px] lg:h-full lg:min-h-[560px]">
              <iframe
                title="Adonis Fashion location on Google Maps"
                src={mapsEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0 transition-transform duration-700 group-hover:scale-[1.025]"
                style={{ filter: 'invert(0.92) hue-rotate(180deg) contrast(0.92)' }}
              />
              <div className="pointer-events-none absolute left-4 top-4 flex items-center gap-3 rounded-sm border border-ink/10 bg-ivory/95 px-4 py-3 shadow-lg backdrop-blur-sm sm:left-6 sm:top-6">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gold text-ink" aria-hidden>
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.7">
                    <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </span>
                <span>
                  <span className="block font-display text-base leading-tight">Adonis Fashion</span>
                  <span className="mt-1 block text-[9px] uppercase tracking-[0.18em] text-ink/50">Gandhi Chowk · Raichur</span>
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
