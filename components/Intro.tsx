import Image from 'next/image'
import { SITE } from '@/lib/site'
import { Reveal, Words } from './Reveal'

export default function Intro() {
  return (
    <section className="relative bg-ivory py-16 text-ink md:py-24">
      <div className="mx-auto grid max-w-[1600px] gap-14 px-5 md:grid-cols-12 md:gap-10 md:px-10">
        <div className="md:col-span-5">
          <Reveal>
            <p className="eyebrow text-ink/40">The Store</p>
          </Reveal>

          <h2 className="mt-6 font-display text-[clamp(2.2rem,4.6vw,3.9rem)] leading-[1.05] tracking-tight">
            <Words text="Considered style," />
            <br />
            <Words text="made accessible." className="italic text-gold" delay={0.12} />
          </h2>

          <Reveal delay={0.25}>
            <div className="mt-10 h-px w-24 bg-ink/15" />
          </Reveal>

          <Reveal delay={0.32}>
            <figure className="group relative mt-8 overflow-hidden border border-gold/25 bg-ink shadow-[0_24px_60px_rgba(24,22,19,0.14)]">
              <div className="relative aspect-[3/1] w-full">
                <Image
                  src="/shop-image.png"
                  alt="Adonis Fashion storefront in Raichur, featuring Levi’s, U.S. Polo Assn. and Rare Rabbit"
                  fill
                  sizes="(max-width: 768px) 100vw, 42vw"
                  className="object-cover object-center saturate-[0.82] transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-ink/20 via-transparent to-gold/10 mix-blend-multiply" />
                <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-bone/15" />
              </div>
              <figcaption className="flex items-center justify-between gap-3 border-t border-gold/20 bg-ink px-4 py-3 text-[9px] uppercase tracking-[0.24em] text-bone/70 md:px-5">
                <span>Adonis Fashion</span>
                <span className="text-gold">Raichur · Karnataka</span>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <div className="md:col-span-6 md:col-start-7">
          <Reveal delay={0.1}>
            <p className="text-[17px] leading-[1.75] text-ink/70 md:text-lg">
              Adonis Fashion is a multi-brand menswear store in Raichur,
              bringing Levi’s, U.S. Polo Assn. and Rare Rabbit together under
              one roof. Browse each label’s collection with a personal,
              unhurried shopping experience, from everyday denim to occasion
              dressing.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-5 text-[15px] leading-[1.75] text-ink/55">
              Walk in at Gandhi Chowk, try it on, and leave with something that
              actually fits your life. Or simply message us on WhatsApp and
              we’ll guide you from there.
            </p>
          </Reveal>

          <div className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
            {SITE.brands.map((brand, i) => (
              <Reveal key={brand.name} delay={0.1 + i * 0.08}>
                <div className="group flex items-center justify-between py-5">
                  <span className="flex min-w-0 items-center gap-4 transition-transform duration-500 group-hover:translate-x-1">
                    {brand.logo ? (
                      <Image
                        src={brand.logo}
                        alt={`${brand.name} logo`}
                        width={150}
                        height={54}
                        className="h-9 w-auto max-w-[138px] object-contain md:h-10 md:max-w-[156px]"
                      />
                    ) : (
                      <span className="inline-flex min-w-[138px] flex-col leading-[0.9] text-ink md:min-w-[156px]">
                        <span className="font-display text-[17px] font-semibold tracking-[0.18em] md:text-lg">RARE</span>
                        <span className="mt-1 text-[8px] font-semibold tracking-[0.46em] text-gold md:text-[9px]">RABBIT</span>
                      </span>
                    )}
                    <span className="sr-only">{brand.name}</span>
                  </span>
                  <span className="text-right text-[10px] uppercase tracking-[0.25em] text-ink/40 md:text-[11px]">
                    {brand.note}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
