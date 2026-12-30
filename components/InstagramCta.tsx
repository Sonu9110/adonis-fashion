'use client'

import { motion } from 'framer-motion'
import { SITE } from '@/lib/site'
import { Reveal, Words } from './Reveal'

export default function InstagramCta() {
  return (
    <section className="relative overflow-hidden border-t border-white/[0.08] bg-ink py-16 md:py-24">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(198,161,91,0.10),transparent_60%)]" />

      <div className="relative mx-auto max-w-[1600px] px-5 text-center md:px-10">
        <Reveal>
          <p className="eyebrow">Follow the store</p>
        </Reveal>

        <motion.a
          href={SITE.instagram.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-7 inline-block"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
        >
          <h2 className="font-display text-[clamp(1.9rem,6vw,4.5rem)] leading-[1.05] tracking-tight">
            <Words text="@adonisfashion.raichur" />
          </h2>
          <span className="mt-4 block h-px w-0 bg-gold transition-all duration-700 group-hover:w-full" />
        </motion.a>

        <Reveal delay={0.2}>
          <p className="mx-auto mt-7 max-w-md text-sm leading-relaxed text-bone/50">
            New arrivals, restocks and offer drops — posted first on Instagram.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
