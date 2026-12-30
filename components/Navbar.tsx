'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import Logo from './Logo'
import { SITE, waLink } from '@/lib/site'
import { scrollToId, scrollToTop } from '@/lib/lenis'
import { EASE } from '@/lib/motion'
import { cx } from '@/lib/cx'

const NAV = [
  { label: 'Collection', id: 'collection' },
  { label: 'Brands', id: 'brands' },
  { label: 'Offer', id: 'offer' },
  { label: 'Visit', id: 'visit' },
]

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  )
}

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [activeNav, setActiveNav] = useState<string | null>(null)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (id: string) => {
    setActiveNav(id)
    setOpen(false)
    // slight delay so the overlay closes before scrolling
    setTimeout(() => scrollToId(id), open ? 420 : 0)
  }

  return (
    <>
      <header
        className={cx(
          'fixed inset-x-0 top-0 z-50 transition-all duration-500',
          scrolled
            ? 'border-b border-white/[0.08] bg-ink/80 backdrop-blur-xl'
            : 'border-b border-transparent bg-transparent'
        )}
      >
        <div className="mx-auto flex h-[70px] max-w-[1600px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-5 md:h-[84px] md:px-8 xl:gap-6 xl:px-10">
          <motion.button
            onClick={scrollToTop}
            aria-label="Adonis Fashion — back to top"
            className="text-[15px] md:text-[16px]"
            whileTap={{ scale: 0.94 }}
          >
            <Logo />
          </motion.button>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5" aria-label="Brands carried by Adonis Fashion">
            {SITE.brands.map((brand) => (
              <motion.button
                key={brand.name}
                type="button"
                onClick={() => go('brands')}
                title={`${brand.name} at Adonis Fashion`}
                aria-label={`See ${brand.name} at Adonis Fashion`}
                className="flex h-8 w-10 shrink-0 items-center justify-center rounded-sm border border-bone/20 bg-bone px-1 transition-all duration-300 hover:border-gold/80 hover:shadow-[0_5px_18px_rgba(198,161,91,0.22)] md:h-12 md:w-[76px] md:px-2.5"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.92 }}
              >
                {brand.logo ? (
                  <Image
                    src={brand.logo}
                    alt=""
                    width={120}
                    height={52}
                    priority
                    className="h-5 w-auto max-w-[32px] object-contain md:h-7 md:max-w-[60px]"
                  />
                ) : (
                  <span className="text-center font-display text-[6px] font-semibold leading-[0.95] tracking-[0.04em] text-ink md:text-[9px] md:tracking-[0.12em]">
                    RARE<br />RABBIT
                  </span>
                )}
              </motion.button>
            ))}
          </div>

          <nav aria-label="Main navigation" className="hidden shrink-0 items-center gap-1 xl:flex 2xl:gap-2">
            {NAV.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => go(item.id)}
                aria-current={activeNav === item.id ? 'location' : undefined}
                className={cx(
                  'link-underline whitespace-nowrap rounded-full px-2.5 py-2.5 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors hover:bg-bone/[0.07] hover:text-bone 2xl:px-3 2xl:text-[11px] 2xl:tracking-[0.18em]',
                  activeNav === item.id ? 'text-gold' : 'text-bone/90'
                )}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.92 }}
              >
                {item.label}
              </motion.button>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2 md:gap-3">
            <motion.a
              href={SITE.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Adonis Fashion on Instagram"
              className="hidden h-11 w-11 items-center justify-center rounded-full border border-white/15 text-bone/85 transition-colors hover:border-gold/70 hover:bg-bone/[0.06] hover:text-bone md:flex"
              whileHover={{ y: -2, scale: 1.04 }}
              whileTap={{ scale: 0.9 }}
            >
              <InstagramIcon className="h-[18px] w-[18px]" />
            </motion.a>

            <motion.a
              href={waLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-2 rounded-full bg-bone px-4 py-3 text-[10px] font-semibold uppercase tracking-[0.17em] text-ink shadow-[0_4px_18px_rgba(0,0,0,0.12)] transition-colors hover:bg-gold xl:px-5"
              whileHover={{ y: -2, scale: 1.03 }}
              whileTap={{ scale: 0.95 }}
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </motion.a>

            <motion.button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-full border border-white/15 xl:hidden"
              whileTap={{ scale: 0.9 }}
            >
              <span className="h-px w-4 bg-bone" />
              <span className="h-px w-4 bg-bone" />
            </motion.button>
          </div>
        </div>

        <motion.div
          style={{ scaleX }}
          className="h-[1.5px] origin-left bg-gold"
        />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[60] flex flex-col bg-ink xl:hidden"
          >
            <div className="flex h-[70px] items-center justify-between px-5">
              <span className="text-[15px]">
                <Logo />
              </span>
              <motion.button
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-bone"
                whileTap={{ scale: 0.9 }}
              >
                <span className="relative block h-4 w-4">
                  <span className="absolute left-0 top-1/2 h-px w-4 rotate-45 bg-bone" />
                  <span className="absolute left-0 top-1/2 h-px w-4 -rotate-45 bg-bone" />
                </span>
              </motion.button>
            </div>

            <nav className="flex flex-1 flex-col justify-center gap-1 px-6">
              {NAV.map((item, i) => (
                <motion.button
                  key={item.id}
                  onClick={() => go(item.id)}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.07, duration: 0.6, ease: EASE }}
                  className="border-b border-white/[0.07] py-3.5 text-left font-display text-2xl tracking-tight text-bone sm:text-3xl"
                  whileTap={{ scale: 0.97, x: 6 }}
                >
                  {item.label}
                </motion.button>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6, ease: EASE }}
              className="space-y-3 px-6 pb-10"
            >
              <motion.a
                href={waLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-full bg-bone py-3.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink"
                whileTap={{ scale: 0.97 }}
              >
                <WhatsAppIcon className="h-4 w-4" />
                Chat on WhatsApp
              </motion.a>
              <motion.a
                href={SITE.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow Adonis Fashion on Instagram"
                className="flex w-full items-center justify-center gap-2 rounded-full border border-white/15 py-3.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-bone"
                whileTap={{ scale: 0.97 }}
              >
                <InstagramIcon className="h-4 w-4" />
                Follow on Instagram
              </motion.a>
              <p className="pt-2 text-center text-[10px] uppercase tracking-[0.3em] text-sand/60">
                Gandhi Chowk · Raichur
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
