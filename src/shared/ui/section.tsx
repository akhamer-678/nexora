import type { ReactNode } from 'react'
import { cn } from '@/lib/utils/cn'

interface SectionProps {
  readonly id?: string
  readonly className?: string
  readonly children: ReactNode
}

/**
 * Vertical rhythm primitive. Every landing section sits inside one of these so
 * spacing stays consistent from the 375px baseline upward.
 */
export function Section({ id, className, children }: SectionProps) {
  return (
    <section id={id} className={cn('py-16 sm:py-20 lg:py-28', className)}>
      {children}
    </section>
  )
}
