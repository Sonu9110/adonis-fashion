import { SITE, waLink } from '@/lib/site'
import { Reveal, Words } from './Reveal'

export default function Offer() {
  return (
    <section
      id="offer"
      className="relative scroll-mt-24 overflow-hidden border-y border-white/[0.08] bg-coal py-20 md:py-28"
    >
      {/* glow */}
      <div className="offer-glow pointer-events-none absolute left-1/2 top-1/2 h-[min(820px,95vw)] w-[min(820px,95vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(198,161,91,0.24),transparent_65%)] blur-2xl" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(8,8,10,0.9)_100%)]" />

      <div className="relative mx-auto max-w-5xl px-5 text-center md:px-10">
        <Reveal>
          <p className="eyebrow">Limited Period</p>
        </Reveal>

        <h2 className="mt-7 font-display text-[clamp(3rem,12vw,9.5rem)] font-medium leading-[0.86] tracking-[-0.03em]">
          <Words text="UP TO" />
          <br />
          <span className="inline-flex items-baseline gap-3">
            <Words text="40%" className="italic text-gold" delay={0.1} />
            <Words text="OFF" delay={0.2} />
          </span>
        </h2>

        <Reveal delay={0.3}>
          <p className="mx-auto mt-8 max-w-md text-[15px] leading-relaxed text-bone/60">
            On selected styles across Levi’s, U.S. Polo Assn. and Rare Rabbit.
            Visit the store or ask us on WhatsApp for live availability.
          </p>
        </Reveal>

        <Reveal delay={0.4}>
          <div className="mt-11 flex flex-wrap items-center justify-center gap-3">
            <a
              href={waLink(
                `Hi Adonis Fashion! I'd like to know which styles are included in the ${SITE.offer} offer.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Claim the Offer
            </a>
            <a href="#visit" className="btn-ghost">
              Store Directions
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
