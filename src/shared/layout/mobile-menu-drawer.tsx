'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Mail, MapPin, Phone, X } from 'lucide-react'

import { primaryCta, primaryNav } from '@/core/config/navigation'
import { siteConfig } from '@/core/config/site'
import { DURATION, EASE } from '@/core/design/motion'
import { localePath } from '@/core/i18n/config'
import { useLocale } from '@/core/i18n/locale-provider'
import { useBodyScrollLock } from '@/shared/hooks/use-body-scroll-lock'
import { ButtonLink } from '@/shared/ui/button'
import { Monogram } from '@/shared/ui/monogram'
import { MonogramDivider } from '@/shared/ui/monogram-divider'

import { LanguageSwitcher } from './language-switcher'
import { NavLink } from './nav-link'

interface MobileMenuDrawerProps {
  readonly open: boolean
  readonly onClose: () => void
}

const NAV_ITEMS = primaryNav.filter((entry) => entry.key !== 'consultation')

/**
 * App-like, full-screen navigation drawer for phones/tablets.
 * Locks background scroll, closes on Escape, and staggers its links in with the
 * architectural (non-bouncy) ease. The monogram sits at the head as a divider.
 */
export function MobileMenuDrawer({ open, onClose }: MobileMenuDrawerProps) {
  const { locale, dictionary } = useLocale()
  useBodyScrollLock(open)

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={dictionary.actions.openMenu}
          className="architectural-grid fixed inset-0 z-drawer flex flex-col bg-obsidian lg:hidden"
          style={{ paddingTop: 'var(--safe-top)' }}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 28 }}
          transition={{ duration: DURATION.base, ease: EASE.ARCHITECTURAL }}
        >
          <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between px-5">
            <Link
              href={localePath(locale, '/')}
              onClick={onClose}
              className="flex items-center gap-2.5"
              aria-label={dictionary.nav.home}
            >
              <Monogram className="h-8 w-8 text-gold" title={null} />
              <span className="font-display text-base tracking-[0.3em] text-alabaster">NEXORA</span>
            </Link>
            <button
              type="button"
              onClick={onClose}
              aria-label={dictionary.actions.closeMenu}
              className="tap-target inline-flex items-center justify-center rounded-pill border border-gold/20 text-alabaster transition-colors hover:text-gold"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <MonogramDivider className="mx-5 shrink-0" />

          <nav className="flex flex-1 flex-col justify-center gap-1 overflow-y-auto px-5">
            {NAV_ITEMS.map((entry, index) => (
              <motion.div
                key={entry.key}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: 0.06 + index * 0.05,
                  duration: DURATION.base,
                  ease: EASE.ARCHITECTURAL,
                }}
              >
                <NavLink
                  href={entry.href}
                  onNavigate={onClose}
                  className="group flex items-center justify-between border-b border-hairline py-4 text-muted transition-colors"
                  activeClassName="text-gold"
                >
                  <span className="font-display text-2xl tracking-wide">
                    {dictionary.nav[entry.key]}
                  </span>
                  <ArrowUpRight
                    className="directional-icon h-5 w-5 text-gold/50 transition-colors group-hover:text-gold"
                    aria-hidden="true"
                  />
                </NavLink>
              </motion.div>
            ))}
          </nav>

          <div
            className="shrink-0 space-y-5 px-5 pt-4"
            style={{ paddingBottom: 'calc(var(--safe-bottom) + 1.5rem)' }}
          >
            <ButtonLink
              href={localePath(locale, primaryCta.href)}
              size="lg"
              className="w-full"
              onClick={onClose}
            >
              {dictionary.actions.bookConsultation}
            </ButtonLink>

            <LanguageSwitcher />

            <MonogramDivider />

            <address className="space-y-2 text-xs not-italic text-muted">
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-2 transition-colors hover:text-alabaster"
              >
                <Mail className="h-3.5 w-3.5 text-gold/70" aria-hidden="true" />
                {siteConfig.contact.email}
              </a>
              <a
                href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 transition-colors hover:text-alabaster"
              >
                <Phone className="h-3.5 w-3.5 text-gold/70" aria-hidden="true" />
                {siteConfig.contact.phone}
              </a>
              <span className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-gold/70" aria-hidden="true" />
                {siteConfig.contact.address[locale]}
              </span>
            </address>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
