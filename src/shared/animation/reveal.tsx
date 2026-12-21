'use client'

import { motion, type Variants } from 'framer-motion'
import type { ReactNode } from 'react'
import { fadeInUp, viewportOnce } from '@/core/design/motion'

interface RevealProps {
  readonly children: ReactNode
  readonly className?: string
  /** Override the default fade+rise. Import presets from `@/core/design/motion`. */
  readonly variants?: Variants
}

/**
 * Scroll-triggered reveal.
 * Fires once, slightly before the element is fully in view. Sequenced groups
 * should instead use `staggerContainer` + `fadeInUp` from the motion language.
 */
export function Reveal({ children, className, variants = fadeInUp }: RevealProps) {
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={viewportOnce}
    >
      {children}
    </motion.div>
  )
}
