'use client'

import { useDictionary, useLocale } from '@/core/i18n/locale-provider'
import type { ClientLogo } from '@/features/home/types'
import { Container } from '@/shared/ui/container'
import { Section } from '@/shared/ui/section'
import { SectionHeading } from '@/shared/ui/section-heading'

/**
 * "Trusted by" strip. The roster scrolls as an infinite marquee — two identical
 * tracks so the loop is seamless — and freezes for anyone who prefers reduced
 * motion. Edge fades keep it from reading as a hard crop.
 */
export function ClientsSection({ clients }: { readonly clients: readonly ClientLogo[] }) {
  const { locale } = useLocale()
  const dictionary = useDictionary()

  const maskImage =
    'linear-gradient(to right, transparent, black 12%, black 88%, transparent)'

  return (
    <Section className="border-t border-hairline py-14 sm:py-16 lg:py-20">
      <Container>
        <SectionHeading
          eyebrow={dictionary.home.clients.eyebrow}
          title={dictionary.home.clients.title}
          align="center"
        />
      </Container>

      <div
        className="relative mt-10 overflow-hidden"
        style={{ maskImage, WebkitMaskImage: maskImage }}
      >
        <div className="flex w-max animate-marquee motion-reduce:animate-none">
          {[0, 1].map((track) => (
            <ul key={track} className="flex shrink-0 items-center gap-10 pe-10">
              {clients.map((client) => (
                <li key={client.id} className="flex shrink-0 items-center gap-3">
                  <span className="font-display text-lg whitespace-nowrap text-alabaster/70">
                    {client.name}
                  </span>
                  <span className="text-[0.6rem] tracking-luxe whitespace-nowrap text-muted uppercase">
                    {client.sector[locale]}
                  </span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </Section>
  )
}
