import type { MetadataRoute } from 'next'
import { siteConfig } from '@/core/config/site'
import { ROUTES } from '@/core/config/navigation'
import { localePath, locales } from '@/core/i18n/config'
import { mockJournalRepository } from '@/features/journal/repository/mock-journal-repository'
import { mockProjectRepository } from '@/features/projects/repository/mock-project-repository'

/** Static, locale-agnostic routes. Dynamic case studies and journal entries are appended below. */
const STATIC_PATHS = [
  ROUTES.home,
  ROUTES.projects,
  ROUTES.services,
  ROUTES.consultation,
  ROUTES.about,
  ROUTES.journal,
] as const

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projectSlugs, articleSlugs] = await Promise.all([
    mockProjectRepository.listSlugs(),
    mockJournalRepository.listSlugs(),
  ])

  const paths = [
    ...STATIC_PATHS,
    ...projectSlugs.map((slug) => `${ROUTES.projects}/${slug}`),
    ...articleSlugs.map((slug) => `${ROUTES.journal}/${slug}`),
  ]

  return locales.flatMap((locale) =>
    paths.map((path) => ({
      url: `${siteConfig.url}${localePath(locale, path)}`,
      changeFrequency: 'monthly' as const,
      priority: path === ROUTES.home ? 1 : 0.7,
      alternates: {
        languages: Object.fromEntries(
          locales.map((alt) => [alt, `${siteConfig.url}${localePath(alt, path)}`]),
        ),
      },
    })),
  )
}
