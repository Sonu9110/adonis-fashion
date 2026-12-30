import { SITE } from '@/lib/site'

const ITEMS = [
  "Levi's",
  'U.S. Polo Assn.',
  'Rare Rabbit',
  'Up to 40% Off',
  'Gandhi Chowk · Raichur',
  'New Arrivals Weekly',
]

export default function Marquee() {
  return (
    <div className="relative flex overflow-hidden border-y border-white/[0.08] bg-coal py-4">
      <div className="flex w-max animate-marquee items-center will-change-transform">
        {[0, 1].map((row) => (
          <div key={row} className="flex items-center" aria-hidden={row === 1}>
            {ITEMS.map((item, i) => (
              <span key={i} className="flex items-center">
                <span className="whitespace-nowrap px-7 text-[10px] uppercase tracking-[0.34em] text-bone/55 md:px-9 md:text-[11px]">
                  {item}
                </span>
                <span className="text-[7px] text-gold">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}