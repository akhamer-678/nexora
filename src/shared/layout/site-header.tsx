'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu } from 'lucide-react'
import { motion, useScroll } from 'framer-motion'

import { primaryCta, primaryNav } from '@/core/config/navigation'
import { localePath } from '@/core/i18n/config'
import { useLocale } from '@/core/i18n/locale-provider'
import { cn } from '@/lib/utils/cn'
import { useScrolled } from '@/shared/hooks/use-scrolled'
import { ButtonLink } from '@/shared/ui/button'
import { Container } from '@/shared/ui/container'
import { Monogram } from '@/shared/ui/monogram'

import { LanguageSwitcher } from './language-switcher'
import { MobileMenuDrawer } from './mobile-menu-drawer'
import { NavLink } from './nav-link'

/**
 * Responsive application header.
 * Mobile: brand + language + hamburger (thumb-reachable at the inline-end edge).
 * Desktop (lg+): brand, inline nav and the persistent "Book Consultation" CTA.
 * The gold hairline at the base is a scroll-progress indicator, not decoration.
 */
export function SiteHeader() {
  const { locale, direction, dictionary } = useLocale()
  const scrolled = useScrolled(8)
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()

  const desktopNav = primaryNav.filter((entry) => entry.key !== 'consultation')

  return (
    <>
      <header
        className={cn(
          'sticky top-0 z-header w-full transition-colors duration-500',
          scrolled ? 'glass border-b border-hairline' : 'border-b border-transparent',
        )}
        data-scrolled={scrolled || undefined}
      >
        <Container className="flex h-[var(--header-h)] items-center justify-between gap-4 lg:h-[4.5rem]">
          <div className="flex items-center gap-4 lg:gap-8">
            <Link
              href={localePath(locale, '/')}
              className="flex items-center gap-2.5"
              aria-label={dictionary.nav.home}
            >
              <Monogram className="h-8 w-8 text-gold" title={null} />
              <span className="flex flex-col leading-none">
                <span className="font-display text-base tracking-[0.3em] text-alabaster">NEXORA</span>
                <span className="mt-1 hidden text-[0.5rem] tracking-luxe text-muted sm:block">
                  {dictionary.footer.tagline}
                </span>
              </span>
            </Link>

            <nav className="hidden items-center gap-7 lg:flex">
              {desktopNav.map((entry) => (
                <NavLink
                  key={entry.key}
                  href={entry.href}
                  className="text-sm text-muted transition-colors hover:text-alabaster"
                  activeClassName="text-gold"
                >
                  {dictionary.nav[entry.key]}
                </NavLink>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <LanguageSwitcher className="hidden sm:inline-flex" />
            <ButtonLink
              href={localePath(locale, primaryCta.href)}
              size="sm"
              className="hidden lg:inline-flex"
            >
              {dictionary.actions.bookConsultation}
            </ButtonLink>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label={dictionary.actions.openMenu}
              aria-haspopup="dialog"
              aria-expanded={menuOpen}
              className="tap-target inline-flex items-center justify-center rounded-pill text-alabaster transition-colors hover:text-gold lg:hidden"
            >
              <Menu className="h-6 w-6" />
            </button>
          </div>
        </Container>

        <motion.span
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-px bg-gold/70"
          style={{
            scaleX: scrollYProgress,
            transformOrigin: direction === 'rtl' ? 'right' : 'left',
          }}
        />
      </header>

      <MobileMenuDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  )
}
