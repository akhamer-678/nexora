import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { defaultLocale, isLocale } from '@/core/i18n/config'
import { JournalArticleView } from '@/features/journal/components/journal-article'
import { mockJournalRepository } from '@/features/journal/repository/mock-journal-repository'

/**
 * A single journal entry, fully resolved at build time.
 * `generateStaticParams` enumerates every slug so all entries are pre-rendered
 * per locale, with metadata drawn from the article for accurate OG cards.
 */
export async function generateStaticParams() {
  const slugs = await mockJournalRepository.listSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({
  params,
}: PageProps<'/[locale]/journal/[slug]'>): Promise<Metadata> {
  const { locale, slug } = await params
  const activeLocale = isLocale(locale) ? locale : defaultLocale
  const article = await mockJournalRepository.findBySlug(slug)
  if (!article) return {}

  const title = article.title[activeLocale]
  const description = article.excerpt[activeLocale]

  return {
    title,
    description,
    alternates: {
      canonical: `/${activeLocale}/journal/${slug}`,
      languages: {
        en: `/en/journal/${slug}`,
        ar: `/ar/journal/${slug}`,
        'x-default': `/en/journal/${slug}`,
      },
    },
    openGraph: {
      type: 'article',
      title: `${title} · NEXORA`,
      description,
      url: `/${activeLocale}/journal/${slug}`,
      images: [
        {
          url: article.cover.src,
          width: article.cover.width,
          height: article.cover.height,
          alt: article.cover.alt[activeLocale],
        },
      ],
    },
  }
}

export default async function JournalArticlePage({
  params,
}: PageProps<'/[locale]/journal/[slug]'>) {
  const { slug } = await params
  const article = await mockJournalRepository.findBySlug(slug)
  if (!article) notFound()

  const all = await mockJournalRepository.list()
  const sameCategory = all.filter(
    (item) => item.slug !== slug && item.category === article.category,
  )
  const others = all.filter((item) => item.slug !== slug && item.category !== article.category)
  const related = [...sameCategory, ...others].slice(0, 3)

  return (
    <main className="flex flex-1 flex-col">
      <JournalArticleView article={article} related={related} />
    </main>
  )
}
