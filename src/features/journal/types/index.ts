import type { ImageAsset, LocalizedText } from '@/core/types'

/**
 * NEXORA — Architectural Journal domain
 * -----------------------------------------------------------------------------
 * The UI depends on `JournalRepository` (a port), never on a concrete source.
 * Swapping the mock for a CMS/RSS adapter is the whole migration.
 */

export type JournalCategory = 'insight' | 'material' | 'process' | 'studio'

export interface JournalArticle {
  readonly id: string
  readonly slug: string
  readonly title: LocalizedText
  readonly excerpt: LocalizedText
  /** Body copy, one entry per paragraph. */
  readonly body: readonly LocalizedText[]
  readonly category: JournalCategory
  readonly author: string
  readonly readingMinutes: number
  /** Pre-localized publication date — deterministic for static rendering. */
  readonly dateLabel: LocalizedText
  readonly cover: ImageAsset
  readonly featured: boolean
}

/** Data-access port for the journal. */
export interface JournalRepository {
  list(): Promise<readonly JournalArticle[]>
  listFeatured(): Promise<JournalArticle | null>
  findBySlug(slug: string): Promise<JournalArticle | null>
  listSlugs(): Promise<readonly string[]>
}
