'use client'

import { useLocale } from '@/core/i18n/locale-provider'
import { ServiceGlyph } from '@/features/services/components/service-glyph'
import type { Service } from '@/features/services/types'
import { cn } from '@/lib/utils/cn'

/**
 * A single discipline tile. Authored to fill its grid/swipe cell height so the
 * capabilities row always sits flush to the base, regardless of copy length.
 */
export function ServiceCard({
  service,
  className,
}: {
  readonly service: Service
  readonly className?: string
}) {
  const { locale } = useLocale()

  return (
    <article
      className={cn(
        'group flex h-full flex-col rounded-lg border border-hairline bg-surface/40 p-6 transition-colors duration-300 ease-architectural hover:border-gold/30',
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <span className="flex h-12 w-12 items-center justify-center rounded-md border border-gold/25 bg-obsidian text-gold">
          <ServiceGlyph name={service.icon} className="h-5 w-5" />
        </span>
        <span className="font-display text-sm text-muted">
          {String(service.order).padStart(2, '0')}
        </span>
      </div>

      <h3 className="mt-6 text-xl leading-snug">{service.title[locale]}</h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
        {service.description[locale]}
      </p>

      <ul className="mt-5 flex flex-wrap gap-2 border-t border-hairline pt-5">
        {service.capabilities.map((capability) => (
          <li
            key={capability.en}
            className="rounded-pill border border-hairline px-3 py-1 text-[0.65rem] text-muted"
          >
            {capability[locale]}
          </li>
        ))}
      </ul>
    </article>
  )
}
