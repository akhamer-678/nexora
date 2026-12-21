'use client'

import { Compass, Home, LayoutGrid, PhoneCall, type LucideIcon } from 'lucide-react'

import { ROUTES, type NavKey } from '@/core/config/navigation'
import { useDictionary } from '@/core/i18n/locale-provider'

import { NavLink } from './nav-link'

interface TabDefinition {
  readonly key: NavKey
  readonly href: string
  readonly icon: LucideIcon
}

const TABS: readonly TabDefinition[] = [
  { key: 'home', href: ROUTES.home, icon: Home },
  { key: 'projects', href: ROUTES.projects, icon: LayoutGrid },
  { key: 'services', href: ROUTES.services, icon: Compass },
  { key: 'consultation', href: ROUTES.consultation, icon: PhoneCall },
]

/**
 * Native-style bottom tab bar (phones/tablets only).
 * Fixed above the device safe area; the app reserves equivalent space on routed
 * content via the `pb-mobile-bar` utility.
 */
export function MobileTabBar() {
  const dictionary = useDictionary()

  return (
    <nav
      className="glass fixed inset-x-0 bottom-0 z-header border-t border-hairline lg:hidden"
      style={{ paddingBottom: 'var(--safe-bottom)' }}
    >
      <ul className="flex items-stretch">
        {TABS.map((tab) => (
          <li key={tab.key} className="flex-1">
            <NavLink
              href={tab.href}
              className="tap-target flex h-[var(--bottom-bar-h)] flex-col items-center justify-center gap-1 text-[0.6rem] tracking-wide text-muted transition-colors active:text-alabaster"
              activeClassName="text-gold"
            >
              <tab.icon className="h-5 w-5" aria-hidden="true" />
              <span>{dictionary.nav[tab.key]}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
