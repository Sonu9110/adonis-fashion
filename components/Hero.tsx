'use client'

import Image from 'next/image'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { IMG, SITE, waLink } from '@/lib/site'
import { EASE } from '@/lib/motion'
import { scrollToId } from '@/lib/lenis'

const LETTERS = 'ADONIS'.split('')

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  })

  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%'])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '36%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0])

  return (
    <section
      ref={ref}
      id="top"
      className="relative h-[100svh] min-h-[660px] w-full overflow-hidden bg-ink"
    >
      {/* Background */}
      <motion.div
        style={{ y: imgY }}
        className="absolute inset-x-0 -top-[10%] h-[120%]"
      >
        <Image
          src={IMG.hero}
          alt="Adonis Fashion — premium menswear editorial"
          fill
          priority
          sizes="100vw"
          quality={72}
          className="object-cover object-[62%_center] opacity-[0.58]"
        />
      </motion.div>

      {/* Gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/50" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,rgba(0,0,0,0.65)_100%)]" />

      {/* Content */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-center px-5 md:px-10"
      >
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.8, ease: EASE }}
          className="eyebrow flex items-center gap-3"
        >
          <span className="h-px w-10 bg-sand/50" />
          Est. Raichur · Karnataka
        </motion.p>

        <h1 className="mt-6 flex overflow-hidden bg-gradient-to-r from-bone via-bone to-gold bg-clip-text font-display text-[clamp(3.6rem,15vw,12.5rem)] font-medium leading-[0.8] tracking-[-0.045em] text-transparent drop-shadow-[0_8px_32px_rgba(0,0,0,0.28)]">
          {LETTERS.map((l, i) => (
            <span key={i} className="inline-block overflow-hidden">
              <motion.span
                className="inline-block"
                initial={{ y: '112%' }}
                animate={{ y: 0 }}
                transition={{ duration: 1.15, ease: EASE, delay: 0.35 + i * 0.055 }}
              >
                {l}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.9, duration: 0.75, ease: EASE }}
          className="mt-4 flex items-center gap-3 pl-1"
        >
          <span className="h-px w-8 bg-gold/80 md:w-12" />
          <span className="font-display text-sm uppercase tracking-[0.42em] text-gold md:text-base md:tracking-[0.52em]">
            Fashion
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.05, duration: 0.9, ease: EASE }}
          className="mt-6 max-w-2xl"
        >
          <p className="max-w-xl text-[15px] leading-relaxed text-bone/75 md:text-[17px]">
            Raichur’s destination for considered menswear. Discover three distinct labels, brought together under one roof by Adonis Fashion.
          </p>

          <div aria-label="Featured brands" className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 md:gap-x-7">
            {SITE.brands.map((brand) => (
              <div key={brand.name} className="flex min-h-9 items-center gap-2.5 text-bone">
                {brand.logo ? (
                  <Image
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    width={120}
                    height={40}
                    sizes="120px"
                    className="h-7 w-auto max-w-[112px] object-contain md:h-8"
                  />
                ) : (
                  <span className="font-display text-[17px] tracking-[0.04em] md:text-xl">
                    {brand.name}
                  </span>
                )}
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              Shop on WhatsApp
            </a>
            <button onClick={() => scrollToId('collection')} className="btn-ghost">
              View Collection
            </button>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.9 }}
        className="absolute inset-x-0 bottom-0 z-10"
      >
        <div className="mx-auto flex max-w-[1600px] items-center justify-between px-5 pb-8 md:px-10">
          <span className="flex items-center gap-3 text-[10px] uppercase tracking-[0.34em] text-bone/45">
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="block h-6 w-px bg-bone/40"
            />
            Scroll to explore
          </span>

          <span className="text-[10px] font-medium uppercase tracking-[0.3em] text-gold md:text-[11px]">
            {SITE.offer}
          </span>
        </div>
      </motion.div>
    </section>
  )
}
