import type { Metadata } from 'next'
import { ArrowRight } from 'lucide-react'

import { getDictionary } from '@/core/i18n'
import { defaultLocale, isLocale, localePath } from '@/core/i18n/config'
import { ProcessTimeline } from '@/features/services/components/process-timeline'
import { ServiceGrid } from '@/features/services/components/service-grid'
import { mockServiceRepository } from '@/features/services/repository/mock-service-repository'
import { architecturalFirm, serviceNode } from '@/lib/seo/structured-data'
import { ButtonLink } from '@/shared/ui/button'
import { Container } from '@/shared/ui/container'
import { JsonLd } from '@/shared/ui/json-ld'
import { Section } from '@/shared/ui/section'
import { SectionHeading } from '@/shared/ui/section-heading'

/**
 * Services — the full practice.
 * A server component: the discipline catalogue and the six-stage turnkey
 * timeline are resolved through the `ServiceRepository` port (statically), then
 * handed to interactive client grids. The firm and each service are described
 * once as JSON-LD for rich results.
 */
export async function generateMetadata({
  params,
}: PageProps<'/[locale]/services'>): Promise<Metadata> {
  const { locale } = await params
  const activeLocale = isLocale(locale) ? locale : defaultLocale
  const dictionary = getDictionary(activeLocale)

  return {
    title: dictionary.services.meta.title,
    description: dictionary.services.meta.description,
    alternates: {
      canonical: `/${activeLocale}/services`,
      languages: {
        en: '/en/services',
        ar: '/ar/services',
        'x-default': '/en/services',
      },
    },
    openGraph: {
      title: `${dictionary.services.meta.title} · NEXORA`,
      description: dictionary.services.meta.description,
      url: `/${activeLocale}/services`,
    },
  }
}

export default async function ServicesPage({ params }: PageProps<'/[locale]/services'>) {
  const { locale } = await params
  const activeLocale = isLocale(locale) ? locale : defaultLocale
  const dictionary = getDictionary(activeLocale)
  const [services, process] = await Promise.all([
    mockServiceRepository.listServices(),
    mockServiceRepository.listProcess(),
  ])

  const jsonLd = [architecturalFirm(activeLocale), ...services.map((service) => serviceNode(activeLocale, service))]

  return (
    <>
      <JsonLd data={jsonLd} />

      <main className="flex flex-1 flex-col">
        <Section>
          <Container>
            <SectionHeading
              eyebrow={dictionary.services.eyebrow}
              title={dictionary.services.title}
              subtitle={dictionary.services.subtitle}
            />
            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted">
              {dictionary.services.intro}
            </p>
            <div className="mt-10 lg:mt-14">
              <ServiceGrid services={services} />
            </div>
          </Container>
        </Section>

        <Section className="border-t border-hairline">
          <Container>
            <SectionHeading
              eyebrow={dictionary.services.process.eyebrow}
              title={dictionary.services.process.title}
              subtitle={dictionary.services.process.subtitle}
            />
            <div className="mt-12">
              <ProcessTimeline steps={process} />
            </div>
          </Container>
        </Section>

        <Section className="border-t border-hairline">
          <Container>
            <div className="flex flex-col items-start gap-6 rounded-lg border border-hairline bg-surface/40 p-8 sm:flex-row sm:items-center sm:justify-between lg:p-12">
              <div>
                <h2 className="text-2xl leading-tight lg:text-3xl">
                  {dictionary.services.cta.title}
                </h2>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                  {dictionary.services.cta.subtitle}
                </p>
              </div>
              <ButtonLink href={localePath(activeLocale, '/consultation')} className="shrink-0">
                {dictionary.actions.startProject}
                <ArrowRight className="directional-icon h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </Container>
        </Section>
      </main>
    </>
  )
}
