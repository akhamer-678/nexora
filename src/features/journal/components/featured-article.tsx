'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

import { localePath } from '@/core/i18n/config'
import { useDictionary, useLocale } from '@/core/i18n/locale-provider'
import type { JournalArticle } from '@/features/journal/types'

/** The lead entry: a full-bleed split card reserved for the featured article. */
export function FeaturedArticle({ article }: { readonly article: JournalArticle }) {
  const { locale } = useLocale()
  const dictionary = useDictionary()

  return (
    <Link
      href={localePath(locale, `/journal/${article.slug}`)}
      className="group grid overflow-hidden rounded-lg border border-hairline bg-surface/40 transition-colors duration-300 ease-architectural hover:border-gold/30 lg:grid-cols-2"
    >
      <div className="relative aspect-[16/11] overflow-hidden lg:aspect-auto lg:h-full lg:min-h-[22rem]">
        <Image
          src={article.cover.src}
          alt={article.cover.alt[locale]}
          fill
          unoptimized
          sizes="(max-width: 1024px) 92vw, 48vw"
          className="object-cover transition-transform duration-700 ease-architectural group-hover:scale-[1.04]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian/70 via-transparent to-transparent lg:bg-gradient-to-r" />
      </div>

      <div className="flex flex-col justify-center p-8 lg:p-12">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-pill border border-gold/30 px-3 py-1 text-[0.55rem] font-semibold tracking-luxe text-gold uppercase">
            {dictionary.journal.featuredLabel}
          </span>
          <span className="text-[0.6rem] tracking-luxe text-muted uppercase">
            {dictionary.journal.categories[article.category]}
          </span>
        </div>

        <h2 className="mt-5 text-2xl leading-tight lg:text-3xl">{article.title[locale]}</h2>
        <p className="mt-4 max-w-lg text-sm leading-relaxed text-muted">{article.excerpt[locale]}</p>

        <div className="mt-6 flex items-center justify-between gap-4">
          <span className="text-[0.6rem] tracking-luxe text-muted uppercase">
            {article.dateLabel[locale]} · {article.readingMinutes} {dictionary.journal.readingTime}
          </span>
          <span className="inline-flex items-center gap-2 text-xs text-gold">
            {dictionary.actions.readArticle}
            <ArrowUpRight className="directional-icon h-4 w-4" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  )
}
