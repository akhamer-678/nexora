import Link from 'next/link'
import { cva, type VariantProps } from 'class-variance-authority'
import type { ComponentPropsWithoutRef } from 'react'
import { cn } from '@/lib/utils/cn'

/**
 * Single source of truth for button styling. `Button` renders a real <button>;
 * `ButtonLink` renders a next/link with identical visuals. Every variant keeps
 * the 44px minimum tap target via the `tap-target` utility.
 */
export const buttonVariants = cva(
  'tap-target inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-pill font-medium tracking-wide transition-colors duration-300 ease-architectural focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-gold text-obsidian hover:bg-gold-light',
        secondary: 'border border-gold/40 text-alabaster hover:border-gold hover:text-gold',
        ghost: 'text-alabaster/80 hover:text-gold',
      },
      size: {
        sm: 'px-4 text-xs',
        md: 'px-6 text-sm',
        lg: 'px-7 text-sm',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
)

type ButtonVariants = VariantProps<typeof buttonVariants>

export interface ButtonProps
  extends ComponentPropsWithoutRef<'button'>,
    ButtonVariants {}

export function Button({ className, variant, size, type = 'button', ...props }: ButtonProps) {
  return (
    <button type={type} className={cn(buttonVariants({ variant, size }), className)} {...props} />
  )
}

export interface ButtonLinkProps
  extends ComponentPropsWithoutRef<typeof Link>,
    ButtonVariants {}

export function ButtonLink({ className, variant, size, ...props }: ButtonLinkProps) {
  return <Link className={cn(buttonVariants({ variant, size }), className)} {...props} />
}
