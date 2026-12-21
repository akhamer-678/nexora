import { cn } from '@/lib/utils/cn'

interface MonogramProps {
  readonly className?: string
  /** Accessible name. Pass `null` for decorative instances (parent supplies the label). */
  readonly title?: string | null
  /** Draws the architectural frame around the 'N'. */
  readonly framed?: boolean
}

/**
 * NEXORA geometric line-art monogram.
 * Inherits `currentColor`, so the same mark renders gold in the header, alabaster
 * in the footer and dimmed in the preloader — no duplicated assets.
 */
export function Monogram({ className, title = 'NEXORA', framed = true }: MonogramProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      className={cn('h-8 w-8', className)}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinecap="square"
      strokeLinejoin="miter"
      role={title ? 'img' : 'presentation'}
      aria-label={title ?? undefined}
      aria-hidden={title ? undefined : true}
    >
      {framed && <rect x="1.5" y="1.5" width="37" height="37" />}
      {/* The signature 'N': two stems resolved by a single diagonal. */}
      <path d="M13 28V12l14 16V12" />
      {/* Bauhaus accent — a small rotated square, echoing the brand motif. */}
      <rect
        x="30.2"
        y="6.2"
        width="3.6"
        height="3.6"
        transform="rotate(45 32 8)"
        fill="currentColor"
        stroke="none"
      />
    </svg>
  )
}
