import type { LocalizedText } from '@/core/types'
import type { ProjectCategory, ProjectCategoryOption } from '../types'

/**
 * NEXORA — Portfolio categories
 * -----------------------------------------------------------------------------
 * The single source of truth for category labels, shared by the project card and
 * the gallery's filter rail so the two can never disagree.
 */

export const CATEGORY_LABELS: Record<ProjectCategory, LocalizedText> = {
  commercial: { en: 'Commercial', ar: 'تجاري' },
  residential: { en: 'Residential', ar: 'سكني' },
  hospitality: { en: 'Hospitality', ar: 'ضيافة' },
  retail: { en: 'Retail', ar: 'تجزئة' },
}

const CATEGORY_ORDER: readonly ProjectCategory[] = [
  'commercial',
  'residential',
  'hospitality',
  'retail',
]

/** Filter options for the gallery: "All" followed by every category. */
export const PROJECT_CATEGORY_OPTIONS: readonly ProjectCategoryOption[] = [
  { value: 'all', label: { en: 'All', ar: 'الكل' } },
  ...CATEGORY_ORDER.map((category) => ({ value: category, label: CATEGORY_LABELS[category] })),
]
