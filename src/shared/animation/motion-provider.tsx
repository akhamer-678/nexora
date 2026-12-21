'use client'

import { MotionConfig } from 'framer-motion'
import type { ReactNode } from 'react'

/**
 * App-wide motion policy.
 * `reducedMotion="user"` makes every Framer animation honour the OS-level
 * "reduce motion" setting automatically — accessibility without per-component
 * branching.
 */
export function MotionProvider({ children }: { readonly children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>
}
