import Image from 'next/image'
import { SITE } from '@/lib/site'
import { cx } from '@/lib/cx'

type Props = {
  className?: string
  /** 'light' = bone text (on dark), 'dark' = ink text (on light) */
  tone?: 'light' | 'dark'
}

export default function Logo({ className, tone = 'light' }: Props) {
  if (SITE.logoSrc) {
    return (
      <span className={cx('inline-flex shrink-0 items-center rounded-sm border border-gold/30 bg-bone p-1 shadow-[0_2px_12px_rgba(198,161,91,0.12)] transition-all duration-300 hover:border-gold/70 hover:shadow-[0_3px_18px_rgba(198,161,91,0.22)]', className)}>
        <Image
          src={SITE.logoSrc}
          alt="Adonis Fashion"
          width={420}
          height={120}
          priority
          className="block h-7 w-auto max-w-[118px] object-contain sm:h-8 sm:max-w-[132px] md:h-9 md:max-w-[148px]"
        />
      </span>
    )
  }

  return (
    <span
      className={cx(
        'inline-flex select-none flex-col leading-[0.9]',
        tone === 'light' ? 'text-bone' : 'text-ink',
        className
      )}
    >
      <span className="font-display text-[1.15em] font-semibold tracking-[0.2em]">
        ADONIS
      </span>
      <span
        className={cx(
          'pl-[0.14em] text-[0.52em] font-medium tracking-[0.62em]',
          tone === 'light' ? 'text-sand' : 'text-ink/50'
        )}
      >
        FASHION
      </span>
    </span>
  )
}
