import type { GeoLocation, ImageAsset, LocalizedText } from '@/core/types'

/**
 * NEXORA — Portfolio domain
 * -----------------------------------------------------------------------------
 * The UI depends on `ProjectRepository` (a port), never on a concrete data source.
 * Swapping mock data for a CMS/REST/GraphQL backend means implementing this
 * interface once — no component changes.
 */

export type ProjectCategory = 'commercial' | 'residential' | 'hospitality' | 'retail'

export type ProjectDiscipline =
  | 'interior'
  | 'architecture'
  | 'landscape'
  | 'custom-furniture'

/** Spatial metric shown on the case-study "spec sheet". */
export interface ProjectMetric {
  readonly label: LocalizedText
  readonly value: string
}

/** A 3D-render vs. delivered-reality pair for the touch Before/After slider. */
export interface BeforeAfterPair {
  readonly before: ImageAsset
  readonly after: ImageAsset
}

export interface Project {
  readonly id: string
  readonly slug: string
  readonly title: LocalizedText
  readonly client: string
  readonly location: GeoLocation
  readonly year: number
  readonly areaSqm: number
  readonly category: ProjectCategory
  readonly disciplines: readonly ProjectDiscipline[]
  readonly summary: LocalizedText
  readonly challenge: LocalizedText
  readonly outcome: LocalizedText
  readonly cover: ImageAsset
  readonly gallery: readonly ImageAsset[]
  readonly moodboard: readonly ImageAsset[]
  readonly beforeAfter?: BeforeAfterPair
  readonly metrics: readonly ProjectMetric[]
  /** References into the services catalogue. */
  readonly services: readonly string[]
  readonly featured: boolean
  /** ISO-8601 timestamp of handover. */
  readonly completedAt: string
}

export type ProjectCategoryFilter = ProjectCategory | 'all'

export interface ProjectCategoryOption {
  readonly value: ProjectCategoryFilter
  readonly label: LocalizedText
}

/** Data-access port for the portfolio. */
export interface ProjectRepository {
  list(): Promise<readonly Project[]>
  listFeatured(): Promise<readonly Project[]>
  listByCategory(category: ProjectCategoryFilter): Promise<readonly Project[]>
  findBySlug(slug: string): Promise<Project | null>
  listSlugs(): Promise<readonly string[]>
}
