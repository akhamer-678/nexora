import { cn } from '@/lib/utils/cn'

/**
 * A gold hairline interrupted by the NEXORA rotated-square motif.
 * Used between sections and inside the footer/drawer so the monogram reads as a
 * structural element of the layout, not decoration bolted on top.
 */
export function MonogramDivider({ className }: { readonly className?: string }) {
  return (
    <div className={cn('flex items-center gap-3', className)} aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/35" />
      <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/35" />
    </div>
  )
}
