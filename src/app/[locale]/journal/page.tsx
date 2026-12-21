import type { Metadata } from 'next'

import { getDictionary } from '@/core/i18n'
import { defaultLocale, isLocale } from '@/core/i18n/config'
import { ArticleCard } from '@/features/journal/components/article-card'
import { FeaturedArticle } from '@/features/journal/components/featured-article'
import { mockJournalRepository } from '@/features/journal/repository/mock-journal-repository'
import { Container } from '@/shared/ui/container'
import { Section } from '@/shared/ui/section'
import { SectionHeading } from '@/shared/ui/section-heading'

/**
 * Journal index — the architectural archive.
 * A server component: every entry is resolved through the `JournalRepository`
 * port (statically), with the featured entry promoted to a lead card.
 */
export async function generateMetadata({
  params,
}: PageProps<'/[locale]/journal'>): Promise<Metadata> {
  const { locale } = await params
  const activeLocale = isLocale(locale) ? locale : defaultLocale
  const dictionary = getDictionary(activeLocale)

  return {
    title: dictionary.journal.meta.title,
    description: dictionary.journal.meta.description,
    alternates: {
      canonical: `/${activeLocale}/journal`,
      languages: {
        en: '/en/journal',
        ar: '/ar/journal',
        'x-default': '/en/journal',
      },
    },
    openGraph: {
      title: `${dictionary.journal.meta.title} · NEXORA`,
      description: dictionary.journal.meta.description,
      url: `/${activeLocale}/journal`,
    },
  }
}

export default async function JournalPage({ params }: PageProps<'/[locale]/journal'>) {
  const { locale } = await params
  const activeLocale = isLocale(locale) ? locale : defaultLocale
  const dictionary = getDictionary(activeLocale)

  const [featured, all] = await Promise.all([
    mockJournalRepository.listFeatured(),
    mockJournalRepository.list(),
  ])
  const archive = all.filter((article) => article.slug !== featured?.slug)

  return (
    <main className="flex flex-1 flex-col">
      <Section>
        <Container>
          <SectionHeading
            eyebrow={dictionary.journal.eyebrow}
            title={dictionary.journal.title}
            subtitle={dictionary.journal.subtitle}
          />

          {featured && (
            <div className="mt-10 lg:mt-14">
              <FeaturedArticle article={featured} />
            </div>
          )}

          {!featured && all.length === 0 && (
            <p className="mt-10 text-sm text-muted">{dictionary.journal.emptyState}</p>
          )}
        </Container>
      </Section>

      {archive.length > 0 && (
        <Section className="border-t border-hairline">
          <Container>
            <h2 className="text-2xl leading-tight lg:text-3xl">
              {dictionary.journal.archiveHeading}
            </h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {archive.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          </Container>
        </Section>
      )}
    </main>
  )
}
