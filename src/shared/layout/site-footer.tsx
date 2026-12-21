import Link from 'next/link'
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from 'lucide-react'

import { footerNav } from '@/core/config/navigation'
import { siteConfig } from '@/core/config/site'
import { getDictionary } from '@/core/i18n'
import { localePath } from '@/core/i18n/config'
import type { Locale } from '@/core/types'
import { Container } from '@/shared/ui/container'
import { CurrentYear } from '@/shared/ui/current-year'
import { Monogram } from '@/shared/ui/monogram'
import { MonogramDivider } from '@/shared/ui/monogram-divider'

/**
 * Geometric footer — server rendered (no client JS) for instant paint.
 * A 12-column architecture grid that collapses to a single column on phones, with
 * the monogram proportional divider closing the composition.
 */
export function SiteFooter({ locale }: { readonly locale: Locale }) {
  const dictionary = getDictionary(locale)

  return (
    <footer className="border-t border-hairline bg-obsidian-soft">
      <Container className="py-14 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <Monogram className="h-10 w-10 text-gold" title={null} />
              <div className="flex flex-col leading-none">
                <span className="font-display text-lg tracking-[0.3em] text-alabaster">NEXORA</span>
                <span className="mt-1.5 text-[0.55rem] tracking-luxe text-muted">
                  {dictionary.footer.tagline}
                </span>
              </div>
            </div>

            <p className="mt-6 max-w-sm text-sm leading-relaxed text-muted">
              {siteConfig.description[locale]}
            </p>

            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              {siteConfig.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-gold"
                  >
                    {social.label}
                    <ArrowUpRight
                      className="directional-icon h-3.5 w-3.5 text-gold/60"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {footerNav.map((group) => (
            <nav
              key={group.labelKey}
              className="lg:col-span-2"
              aria-label={dictionary.footer[group.labelKey]}
            >
              <h2 className="text-[0.65rem] font-semibold tracking-luxe text-gold uppercase">
                {dictionary.footer[group.labelKey]}
              </h2>
              <ul className="mt-4 space-y-3">
                {group.items.map((item) => (
                  <li key={item.key}>
                    <Link
                      href={localePath(locale, item.href)}
                      className="text-sm text-muted transition-colors hover:text-alabaster"
                    >
                      {dictionary.nav[item.key]}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="lg:col-span-4">
            <h2 className="text-[0.65rem] font-semibold tracking-luxe text-gold uppercase">
              {dictionary.footer.contactHeading}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-gold/70" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.contact.email}`}
                  className="transition-colors hover:text-alabaster"
                >
                  {siteConfig.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold/70" aria-hidden="true" />
                <a
                  href={`tel:${siteConfig.contact.phone.replace(/\s+/g, '')}`}
                  className="transition-colors hover:text-alabaster"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold/70" aria-hidden="true" />
                <span>{siteConfig.contact.address[locale]}</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold/70" aria-hidden="true" />
                <span>{siteConfig.contact.hours[locale]}</span>
              </li>
            </ul>
          </div>
        </div>

        <MonogramDivider className="my-10" />

        <div className="flex flex-col items-center justify-between gap-3 text-xs text-muted sm:flex-row">
          <p>
            © <CurrentYear /> {siteConfig.legalName}. {dictionary.footer.rights}
          </p>
          <p>{dictionary.footer.designNote}</p>
        </div>
      </Container>
    </footer>
  )
}
