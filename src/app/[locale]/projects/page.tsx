import type { Metadata } from 'next'

import { getDictionary } from '@/core/i18n'
import { defaultLocale, isLocale } from '@/core/i18n/config'
import { ProjectGallery } from '@/features/projects/components/project-gallery'
import { mockProjectRepository } from '@/features/projects/repository/mock-project-repository'
import { Container } from '@/shared/ui/container'
import { Section } from '@/shared/ui/section'
import { SectionHeading } from '@/shared/ui/section-heading'

/**
 * Portfolio index — the filterable archive of every project.
 * A server component: the full list is resolved through the repository port and
 * statically rendered; the gallery filters it on the client for an instant feel.
 */
export async function generateMetadata({
  params,
}: PageProps<'/[locale]/projects'>): Promise<Metadata> {
  const { locale } = await params
  const activeLocale = isLocale(locale) ? locale : defaultLocale
  const dictionary = getDictionary(activeLocale)

  return {
    title: dictionary.portfolio.title,
    description: dictionary.portfolio.subtitle,
    alternates: {
      canonical: `/${activeLocale}/projects`,
      languages: {
        en: '/en/projects',
        ar: '/ar/projects',
        'x-default': '/en/projects',
      },
    },
    openGraph: {
      title: `${dictionary.portfolio.title} · NEXORA`,
      description: dictionary.portfolio.subtitle,
      url: `/${activeLocale}/projects`,
    },
  }
}

export default async function ProjectsPage({ params }: PageProps<'/[locale]/projects'>) {
  const { locale } = await params
  const activeLocale = isLocale(locale) ? locale : defaultLocale
  const dictionary = getDictionary(activeLocale)
  const projects = await mockProjectRepository.list()

  return (
    <main className="flex flex-1 flex-col">
      <Section>
        <Container>
          <SectionHeading
            eyebrow={dictionary.portfolio.eyebrow}
            title={dictionary.portfolio.title}
            subtitle={dictionary.portfolio.subtitle}
          />
          <div className="mt-10">
            <ProjectGallery projects={projects} />
          </div>
        </Container>
      </Section>
    </main>
  )
}
