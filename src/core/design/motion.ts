import type { Transition, Variants } from 'framer-motion'
import { nexoraEase } from '@/core/design/tokens'

/**
 * NEXORA — Motion language
 * -----------------------------------------------------------------------------
 * Architectural, weighted and precise. No generic "bouncy" spring effects.
 * Every reveal should feel like a structural element settling into place.
 */

type CubicBezier = [number, number, number, number]

export const EASE: { ARCHITECTURAL: CubicBezier; PRECISE: CubicBezier; SIGNATURE: CubicBezier } = {
  ARCHITECTURAL: [0.22, 1, 0.36, 1],
  PRECISE: [0.65, 0, 0.35, 1],
  SIGNATURE: [0.16, 1, 0.3, 1],
}

export const DURATION = {
  fast: 0.28,
  base: 0.55,
  slow: 0.9,
  cinematic: 1.4,
} as const

/** Default transition applied to most reveals. */
export const baseTransition: Transition = {
  duration: DURATION.base,
  ease: EASE.ARCHITECTURAL,
}

/** Fade + rise. Use for cards, copy blocks and list items. */
export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: baseTransition },
}

/** Softer fade + rise for dense/nested content. */
export const fadeInUpSmall: Variants = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { ...baseTransition, duration: DURATION.fast } },
}

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: baseTransition },
}

/** Image/panel reveal via an architectural wipe (clip-path). */
export const curtainReveal: Variants = {
  hidden: { clipPath: 'inset(0% 0% 100% 0%)', opacity: 0 },
  visible: {
    clipPath: 'inset(0% 0% 0% 0%)',
    opacity: 1,
    transition: { duration: DURATION.slow, ease: EASE.SIGNATURE },
  },
}

/** Scale-in used for media cards. */
export const scaleReveal: Variants = {
  hidden: { opacity: 0, scale: 1.04 },
  visible: { opacity: 1, scale: 1, transition: { duration: DURATION.slow, ease: EASE.ARCHITECTURAL } },
}

/** A gold hairline that draws itself — used on dividers and section markers. */
export const lineGrow: Variants = {
  hidden: { scaleX: 0 },
  visible: { scaleX: 1, transition: { duration: DURATION.slow, ease: EASE.SIGNATURE } },
}

/** Parent orchestrator: staggers direct children. */
export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09, delayChildren: 0.05 },
  },
}

export const staggerContainerSlow: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.14, delayChildren: 0.1 },
  },
}

/** Shared viewport config so reveals only fire once, slightly before fully in view. */
export const viewportOnce = { once: true, amount: 0.25, margin: '0px 0px -10% 0px' } as const

/**
 * Returns the transition timing curve as a CSS string — handy for non-Framer surfaces
 * (CSS transitions, canvas, the preloader overlay).
 */
export function cssEase(token: keyof typeof nexoraEase = 'architectural'): string {
  return nexoraEase[token]
}
