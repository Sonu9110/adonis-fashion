'use client'

import Image from 'next/image'
import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { IMG, SITE } from '@/lib/site'
import { Reveal, Words } from './Reveal'
import { cx } from '@/lib/cx'

const TILES = [
  { id: IMG.lookbook[0], span: 'md:col-span-5', ratio: 'aspect-[3/4]', alt: "Levi's dark denim look", brand: "Levi's", detail: 'Denim, reworked' },
  { id: IMG.lookbook[1], span: 'md:col-span-4', ratio: 'aspect-[4/5]', alt: 'Rare Rabbit beige printed shirt', brand: 'Rare Rabbit', detail: 'Pattern in focus' },
  { id: IMG.lookbook[2], span: 'md:col-span-3', ratio: 'aspect-[3/4]', alt: 'U.S. Polo Assn. embroidered polo shirt', brand: 'U.S. Polo Assn.', detail: 'Signature sport style' },
  { id: IMG.lookbook[3], span: 'md:col-span-3', ratio: 'aspect-[3/4]', alt: "Levi's blue denim outfit", brand: "Levi's", detail: 'Everyday denim' },
  { id: IMG.lookbook[4], span: 'md:col-span-5', ratio: 'aspect-[4/3]', alt: 'Rare Rabbit black checked shirt', brand: 'Rare Rabbit', detail: 'Sharp after dark' },
  { id: IMG.lookbook[5], span: 'md:col-span-4', ratio: 'aspect-[3/4]', alt: 'Rare Rabbit striped shirt', brand: 'Rare Rabbit', detail: 'A lighter layer' },
  { id: IMG.lookbook[6], span: 'md:col-span-4', ratio: 'aspect-[4/5]', alt: "Levi's layered jacket and denim look", brand: "Levi's", detail: 'Layered for the season' },
  { id: IMG.lookbook[7], span: 'md:col-span-4', ratio: 'aspect-[4/5]', alt: 'U.S. Polo Assn. striped polo shirt', brand: 'U.S. Polo Assn.', detail: 'Sport, with polish' },
  { id: IMG.lookbook[8], span: 'md:col-span-4', ratio: 'aspect-[4/5]', alt: 'Rare Rabbit red printed shirt', brand: 'Rare Rabbit', detail: 'Make room for colour' },
]

const COLLECTIONS: Record<string, { src: string; alt: string }[]> = {
  "Levi's": [
    { src: SITE.brands[0].img, alt: "Levi's white shirt and denim" },
    { src: '/look-levis-01.jpg', alt: "Levi's dark denim outfit" },
    { src: '/look-levis-02.jpg', alt: "Levi's blue denim look" },
    { src: '/look-levis-03.jpg', alt: "Levi's layered jacket and jeans" },
    { src: '/look-levis-05.jpg', alt: "Levi's 513 blue slim straight jeans" },
    { src: '/look-levis-06.jpg', alt: "Levi's dark wash denim styling" },
    { src: '/look-levis-07.jpg', alt: "Levi's light blue straight jeans" },
    { src: '/look-levis-08.jpg', alt: "Levi's charcoal slim jeans" },
    { src: '/look-levis-09.jpg', alt: "Levi's classic blue denim" },
    { src: '/look-levis-10.jpg', alt: "Levi's indigo denim look" },
  ],
  'U.S. Polo Assn.': [
    { src: '/look-uspa-01.jpg', alt: 'U.S. Polo Assn. black polo' },
    { src: '/look-uspa-02.jpg', alt: 'U.S. Polo Assn. striped polo' },
    { src: '/look-uspa-03.jpg', alt: 'U.S. Polo Assn. embroidered polo' },
    { src: '/look-uspa-04.jpg', alt: 'U.S. Polo Assn. white striped polo' },
    { src: '/look-uspa-05.jpg', alt: 'U.S. Polo Assn. seasonal polo shirt' },
    { src: '/look-uspa-06.jpg', alt: 'U.S. Polo Assn. striped collection polo' },
    { src: '/look-uspa-07.jpg', alt: 'U.S. Polo Assn. solid polo shirt' },
    { src: '/look-uspa-08.jpg', alt: 'U.S. Polo Assn. sport polo shirt' },
    { src: '/look-uspa-09.jpg', alt: 'U.S. Polo Assn. classic polo shirt' },
    { src: '/look-uspa-10.jpg', alt: 'U.S. Polo Assn. cotton polo shirt' },
  ],
  'Rare Rabbit': [
    { src: SITE.brands[2].img, alt: 'Rare Rabbit white shirt' },
    { src: '/look-rare-01.jpg', alt: 'Rare Rabbit beige printed shirt' },
    { src: '/look-rare-02.webp', alt: 'Rare Rabbit black checked shirt' },
    { src: '/look-rare-03.jpg', alt: 'Rare Rabbit striped shirt' },
    { src: '/look-rare-04.webp', alt: 'Rare Rabbit red printed shirt' },
    { src: '/look-rare-05.webp', alt: 'Rare Rabbit black polo shirt' },
    { src: '/look-rare-06.webp', alt: 'Rare Rabbit green polo shirt' },
    { src: '/look-rare-07.jpg', alt: 'Rare Rabbit navy polo shirt' },
    { src: '/look-rare-08.jpg', alt: 'Rare Rabbit navy cotton polo' },
    { src: '/look-rare-09.webp', alt: 'Rare Rabbit beige polo shirt' },
  ],
}

export default function Lookbook() {
  const [selectedBrand, setSelectedBrand] = useState('All')
  const [openBrand, setOpenBrand] = useState<string | null>(null)
  const brands = useMemo(() => ['All', ...new Set(TILES.map((tile) => tile.brand))], [])
  const totalPhotos = Object.values(COLLECTIONS).reduce((total, photos) => total + photos.length, 0)
  const visibleTiles = selectedBrand === 'All'
    ? TILES
    : TILES.filter((tile) => tile.brand === selectedBrand)

  useEffect(() => {
    if (!openBrand) return
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenBrand(null)
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [openBrand])

  return (
    <section id="collection" className="scroll-mt-24 bg-ink py-16 md:py-24">
      <div className="mx-auto max-w-[1600px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Reveal>
              <p className="eyebrow">The Edit</p>
            </Reveal>
            <h2 className="mt-5 font-display text-[clamp(2.2rem,5vw,4.25rem)] leading-[1] tracking-tight">
              <Words text="This season’s mood" />
            </h2>
          </div>

          <Reveal delay={0.15}>
            <p className="max-w-xs text-sm leading-relaxed text-bone/50">
              Tap a label or any photo to browse that brand’s collection preview here.
            </p>
          </Reveal>
        </div>

        <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="Filter collections by brand">
          {brands.map((brand) => (
            <button
              key={brand}
              type="button"
              aria-pressed={selectedBrand === brand}
              onClick={() => setSelectedBrand(brand)}
              className={`rounded-full border px-4 py-2 text-[9px] font-medium uppercase tracking-[0.2em] transition-all duration-300 ${selectedBrand === brand ? 'border-gold bg-gold text-ink' : 'border-bone/15 text-bone/60 hover:border-gold/60 hover:text-bone'}`}
            >
              {brand === 'All' ? 'All collections' : brand}
            </button>
          ))}
          <p className="ml-auto self-center text-[10px] uppercase tracking-[0.18em] text-bone/40" aria-live="polite">
            {selectedBrand === 'All'
              ? `${visibleTiles.length} featured · ${totalPhotos} total photos`
              : `${visibleTiles.length} previews · ${COLLECTIONS[selectedBrand].length} ${selectedBrand} photos`}
          </p>
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-4">
          {visibleTiles.map((tile, i) => (
            <Reveal
              key={tile.id}
              delay={i * 0.07}
              className={cx('col-span-2 sm:col-span-1', tile.span)}
            >
              <button
                type="button"
                onClick={() => {
                  setSelectedBrand(tile.brand)
                  setOpenBrand(tile.brand)
                }}
                aria-label={`View all ${tile.brand} collection photos`}
                className={cx(
                  'group relative block w-full overflow-hidden rounded-sm bg-coal text-left',
                  tile.ratio
                )}
                data-cursor="VIEW"
              >
                <Image
                  src={tile.id}
                  alt={tile.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 40vw"
                  quality={72}
                  className="object-cover transition-[transform,filter] duration-1000 ease-out group-hover:scale-[1.08] group-hover:brightness-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent opacity-85" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 md:p-6">
                  <div>
                    <p className="text-[9px] font-medium uppercase tracking-[0.24em] text-gold">{tile.brand}</p>
                    <p className="mt-1 font-display text-lg text-bone md:text-xl">{tile.detail}</p>
                    <span className="mt-2 inline-flex items-center gap-2 text-[9px] font-semibold uppercase tracking-[0.2em] text-bone/70 transition-colors group-hover:text-gold">
                      View all photos <span aria-hidden>↗</span>
                    </span>
                  </div>
                  <span aria-hidden className="mb-1 text-lg text-bone/70">↗</span>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {openBrand && (
          <motion.div
            key={openBrand}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[110] overflow-y-auto bg-ink/95 px-4 py-6 backdrop-blur-md sm:px-8 sm:py-10"
            data-lenis-prevent
            role="dialog"
            aria-modal="true"
            aria-label={`${openBrand} collection photos`}
            onClick={() => setOpenBrand(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 14, scale: 0.98 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto max-w-[1400px]"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mb-6 flex items-start justify-between gap-5 border-b border-bone/10 pb-5 sm:mb-8 sm:pb-7">
                <div>
                  <p className="eyebrow">Collection preview · {COLLECTIONS[openBrand].length} looks</p>
                  <h3 className="mt-3 font-display text-3xl tracking-tight text-bone sm:text-5xl">{openBrand}</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setOpenBrand(null)}
                  aria-label="Close collection photos"
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-bone/20 text-2xl text-bone transition-colors hover:border-gold hover:bg-gold hover:text-ink"
                >
                  ×
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
                {COLLECTIONS[openBrand].map((photo, index) => (
                  <motion.div
                    key={photo.src}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.055, duration: 0.35 }}
                    className="group relative aspect-[3/4] overflow-hidden rounded-sm bg-coal"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                      quality={68}
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                    />
                  </motion.div>
                ))}
              </div>
              <p className="mt-7 text-center text-[9px] uppercase tracking-[0.22em] text-bone/40">Collection photos only · No prices</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
