import Image from 'next/image'
import { SITE, waLink } from '@/lib/site'
import { Reveal, Words } from './Reveal'

export default function Brands() {
  return (
    <section id="brands" className="scroll-mt-24 bg-ink py-16 md:py-24">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="eyebrow">Signature Labels</p>
            </Reveal>
            <h2 className="mt-5 font-display text-[clamp(2.2rem,5vw,4.25rem)] leading-[1] tracking-tight">
              <Words text="Brands we carry" />
            </h2>
          </div>

          <Reveal delay={0.15}>
            <p className="max-w-xs text-sm leading-relaxed text-bone/50">
              Three labels. One standard — pieces worth keeping.
            </p>
          </Reveal>
        </div>

        <div className="mt-10 grid gap-4 md:mt-12 md:grid-cols-3 md:gap-5">
          {SITE.brands.map((brand, i) => (
            <Reveal key={brand.name} delay={i * 0.1}>
              <a
                href={waLink(
                  `Hi Adonis Fashion! I'd like to know more about the ${brand.name} collection at your Raichur store.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="EXPLORE"
                className="group relative block aspect-[3/4] overflow-hidden rounded-sm bg-coal"
              >
                <Image
                  src={brand.img}
                  alt={`${brand.name} at Adonis Fashion Raichur`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  quality={72}
                  className="object-cover transition-[transform,filter] duration-1000 ease-out group-hover:scale-[1.09] group-hover:brightness-110"
                />

                <span aria-hidden className="pointer-events-none absolute inset-3 z-[1] rounded-sm border border-bone/0 transition-all duration-500 group-hover:inset-5 group-hover:border-bone/35" />

                <div className="absolute left-5 top-5 z-10 flex h-12 min-w-24 items-center justify-center rounded-sm border border-ink/5 bg-bone px-4 md:left-7 md:top-7">
                  {brand.logo ? (
                    <Image src={brand.logo} alt={`${brand.name} logo`} width={120} height={52} className="h-8 w-auto max-w-[112px] object-contain" />
                  ) : (
                    <span className="max-w-[112px] font-display text-center text-[13px] font-bold leading-none tracking-[0.14em] text-ink">RARE<br />RABBIT</span>
                  )}
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <span className="mb-3 block h-px w-8 bg-gold transition-all duration-700 group-hover:w-16" />

                  <h3 className="font-display text-2xl leading-tight tracking-tight text-bone md:text-[1.75rem]">
                    {brand.name}
                  </h3>

                  <p className="mt-1.5 text-[10px] uppercase tracking-[0.24em] text-bone/50">
                    {brand.note}
                  </p>

                  <span className="mt-5 inline-flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.24em] text-gold opacity-0 transition-all duration-500 group-hover:opacity-100">
                    Enquire on WhatsApp
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
