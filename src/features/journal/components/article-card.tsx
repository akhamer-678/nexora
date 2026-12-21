'use client'

import Image from 'next/image'
import Link from 'next/link'

import { localePath } from '@/core/i18n/config'
import { useDictionary, useLocale } from '@/core/i18n/locale-provider'
import type { JournalArticle } from '@/features/journal/types'
import { cn } from '@/lib/utils/cn'

/** A single journal entry as a portrait card for the archive grid. */
export function ArticleCard({
  article,
  className,
}: {
  readonly article: JournalArticle
  readonly className?: string
}) {
  const { locale } = useLocale()
  const dictionary = useDictionary()

  return (
    <Link href={localePath(locale, `/journal/${article.slug}`)} className={cn('group block', className)}>
      <div className="relative aspect-[10/13] overflow-hidden rounded-lg border border-hairline bg-obsidian">
        <Image
          src={article.cover.src}
          alt={article.cover.alt[locale]}
          fill
          unoptimized
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
          className="object-cover transition-transform duration-700 ease-architectural group-hover:scale-[1.05]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/10 to-transparent" />
        <span className="absolute start-4 top-4 rounded-pill border border-gold/30 bg-obsidian/60 px-3 py-1 text-[0.55rem] font-semibold tracking-luxe text-gold uppercase backdrop-blur-sm">
          {dictionary.journal.categories[article.category]}
        </span>
      </div>

      <div className="mt-4">
        <p className="text-[0.6rem] tracking-luxe text-muted uppercase">
          {article.dateLabel[locale]} · {article.readingMinutes} {dictionary.journal.readingTime}
        </p>
        <h3 className="mt-2 text-lg leading-snug">{article.title[locale]}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{article.excerpt[locale]}</p>
      </div>
    </Link>
  )
}
