import type { ReactNode } from 'react'
import { cn } from '@/lib/utils/cn'

interface ContainerProps {
  readonly children: ReactNode
  readonly className?: string
}

/**
 * Horizontal rhythm primitive.
 * Mobile-first: tighter gutters on phones (matches the 44px architectural grid),
 * widening once there is room. Every section composes inside a Container.
 */
export function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn('mx-auto w-full max-w-7xl px-5 sm:px-6 lg:px-10', className)}>{children}</div>
  )
}
