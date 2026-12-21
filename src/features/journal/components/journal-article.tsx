'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

import { localePath } from '@/core/i18n/config'
import { useDictionary, useLocale } from '@/core/i18n/locale-provider'
import { ArticleCard } from '@/features/journal/components/article-card'
import type { JournalArticle } from '@/features/journal/types'
import { Reveal } from '@/shared/animation/reveal'
import { Container } from '@/shared/ui/container'
import { Section } from '@/shared/ui/section'

interface JournalArticleViewProps {
  readonly article: JournalArticle
  readonly related: readonly JournalArticle[]
}

/**
 * A single journal entry: an editorial hero image with the masthead overlaid,
 * then a measured reading column and onward links to related entries.
 */
export function JournalArticleView({ article, related }: JournalArticleViewProps) {
  const { locale } = useLocale()
  const dictionary = useDictionary()
  const copy = dictionary.journal

  return (
    <article className="flex flex-1 flex-col">
      <header className="relative isolate overflow-hidden">
        <div className="relative aspect-[4/5] w-full sm:aspect-[16/9] lg:aspect-[21/9]">
          <Image
            src={article.cover.src}
            alt={article.cover.alt[locale]}
            fill
            unoptimized
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/45 to-obsidian/10"
          />
          <Container className="absolute inset-x-0 bottom-0 pb-10 sm:pb-14">
            <div className="max-w-3xl">
              <p className="flex items-center gap-3 text-[0.65rem] font-semibold tracking-luxe text-gold uppercase">
                <span className="h-px w-8 bg-gold/50" aria-hidden="true" />
                {copy.categories[article.category]}
              </p>
              <h1 className="mt-4 text-3xl leading-[1.08] xs:text-4xl lg:text-5xl">
                {article.title[locale]}
              </h1>
              <p className="mt-4 text-[0.7rem] tracking-luxe text-alabaster/70 uppercase">
                {article.author} · {article.dateLabel[locale]} · {article.readingMinutes}{' '}
                {copy.readingTime}
              </p>
            </div>
          </Container>
        </div>
      </header>

      <Section>
        <Container>
          <div className="mx-auto max-w-3xl">
            <Link
              href={localePath(locale, '/journal')}
              className="inline-flex items-center gap-2 text-xs tracking-wide text-muted transition-colors hover:text-gold"
            >
              <ArrowLeft className="directional-icon h-4 w-4" aria-hidden="true" />
              {copy.backToJournal}
            </Link>

            <div className="mt-8 space-y-6">
              {article.body.map((paragraph, index) => (
                <Reveal key={index}>
                  <p className="text-base leading-relaxed text-alabaster/85">{paragraph[locale]}</p>
                </Reveal>
              ))}
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-16">
              <h2 className="text-2xl leading-tight lg:text-3xl">{copy.moreHeading}</h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item) => (
                  <ArticleCard key={item.slug} article={item} />
                ))}
              </div>
            </div>
          )}
        </Container>
      </Section>
    </article>
  )
}
