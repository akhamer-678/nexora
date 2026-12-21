'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { ReactNode } from 'react'

import { localePath } from '@/core/i18n/config'
import { useLocale } from '@/core/i18n/locale-provider'
import { cn } from '@/lib/utils/cn'

interface NavLinkProps {
  /** Locale-less route, e.g. `/projects`. */
  readonly href: string
  readonly children: ReactNode
  readonly className?: string
  readonly activeClassName?: string
  /** Fired on tap — used to dismiss the mobile drawer after navigating. */
  readonly onNavigate?: () => void
}

/**
 * Locale-aware navigation link. Resolves the active route from `usePathname()`
 * so the header, drawer and tab bar share one active-state rule.
 */
export function NavLink({ href, children, className, activeClassName, onNavigate }: NavLinkProps) {
  const { locale } = useLocale()
  const pathname = usePathname()
  const target = localePath(locale, href)
  const isActive = href === '/' ? pathname === target : pathname.startsWith(target)

  return (
    <Link
      href={target}
      onClick={onNavigate}
      data-active={isActive || undefined}
      aria-current={isActive ? 'page' : undefined}
      className={cn(className, isActive && activeClassName)}
    >
      {children}
    </Link>
  )
}
