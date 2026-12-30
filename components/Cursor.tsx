'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const [label, setLabel] = useState('')
  const pointerX = useMotionValue(-100)
  const pointerY = useMotionValue(-100)
  const x = useSpring(pointerX, { stiffness: 420, damping: 38, mass: 0.32 })
  const y = useSpring(pointerY, { stiffness: 420, damping: 38, mass: 0.32 })

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!finePointer.matches || reducedMotion.matches) return

    document.documentElement.classList.add('has-custom-cursor')

    const move = (event: PointerEvent) => {
      pointerX.set(event.clientX - 38)
      pointerY.set(event.clientY - 38)
      const target = event.target instanceof Element
        ? event.target.closest<HTMLElement>('[data-cursor]')
        : null
      setLabel(target?.dataset.cursor ?? '')
    }

    const leave = () => setLabel('')
    document.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', leave)

    return () => {
      document.documentElement.classList.remove('has-custom-cursor')
      document.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
    }
  }, [pointerX, pointerY])

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[120] flex h-[76px] w-[76px] items-center justify-center rounded-full border border-gold/70 bg-ink/75 text-[9px] font-semibold uppercase tracking-[0.2em] text-bone shadow-[0_0_28px_rgba(198,161,91,0.2)] backdrop-blur-sm"
      style={{ x, y }}
      animate={{ opacity: label ? 1 : 0, scale: label ? 1 : 0.65 }}
      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
    >
      <span className="max-w-[62px] text-center leading-tight">{label}</span>
    </motion.div>
  )
}
