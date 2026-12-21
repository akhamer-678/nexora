import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { defaultLocale, isLocale } from '@/core/i18n/config'
import { CaseStudy } from '@/features/projects/components/case-study'
import { mockProjectRepository } from '@/features/projects/repository/mock-project-repository'

/**
 * Case study — one project, fully resolved at build time.
 * `generateStaticParams` enumerates every slug so all case studies are
 * pre-rendered per locale; the metadata is derived from the project itself for
 * accurate, per-project OpenGraph cards.
 */
export async function generateStaticParams() {
  const slugs = await mockProjectRepository.listSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/projects/[slug]'>): Promise<Metadata> {
  const { locale, slug } = await params
  const activeLocale = isLocale(locale) ? locale : defaultLocale
  const project = await mockProjectRepository.findBySlug(slug)
  if (!project) return {}

  const title = project.title[activeLocale]
  const description = project.summary[activeLocale]

  return {
    title,
    description,
    alternates: {
      canonical: `/${activeLocale}/projects/${slug}`,
      languages: {
        en: `/en/projects/${slug}`,
        ar: `/ar/projects/${slug}`,
        'x-default': `/en/projects/${slug}`,
      },
    },
    openGraph: {
      title: `${title} · NEXORA`,
      description,
      url: `/${activeLocale}/projects/${slug}`,
      images: [
        {
          url: project.cover.src,
          width: project.cover.width,
          height: project.cover.height,
          alt: project.cover.alt[activeLocale],
        },
      ],
    },
  }
}

export default async function ProjectPage({ params }: PageProps<'/[locale]/projects/[slug]'>) {
  const { slug } = await params
  const project = await mockProjectRepository.findBySlug(slug)
  if (!project) notFound()

  const [sameCategory, all] = await Promise.all([
    mockProjectRepository.listByCategory(project.category),
    mockProjectRepository.list(),
  ])

  const related = sameCategory.filter((item) => item.slug !== project.slug).slice(0, 3)
  const index = all.findIndex((item) => item.slug === project.slug)
  const next = all[(index + 1) % all.length]

  return (
    <main className="flex flex-1 flex-col">
      <CaseStudy project={project} related={related} next={next} />
    </main>
  )
}
