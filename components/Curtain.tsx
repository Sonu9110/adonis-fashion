'use client'

import { motion } from 'framer-motion'
import { EASE } from '@/lib/motion'

export default function Curtain() {
  return (
    <motion.div
      aria-hidden
      initial={{ y: 0 }}
      animate={{ y: '-100%' }}
      transition={{ duration: 0.55, ease: EASE, delay: 0.05 }}
      className="pointer-events-none fixed inset-0 z-[200] flex items-center justify-center bg-ink"
    >
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 1, 0] }}
        transition={{ duration: 0.6, times: [0, 0.25, 0.6, 1], ease: 'easeInOut' }}
        className="font-display text-[12vw] font-medium tracking-[0.24em] text-bone/90 md:text-[7vw]"
      >
        ADONIS
      </motion.span>
    </motion.div>
  )
}
