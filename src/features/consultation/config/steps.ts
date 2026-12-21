import type { LocalizedText } from '@/core/types'
import type {
  BudgetTierId,
  ConsultationStepId,
  ProjectTypeId,
  SelectOption,
  ServiceScopeId,
  TimelineId,
} from '../types'

/**
 * NEXORA — Consultation wizard definition
 * -----------------------------------------------------------------------------
 * The step order, the question posed on each step and the answer sets are domain
 * data, kept beside the feature rather than in the global dictionary (the same
 * convention the portfolio uses for its category labels). The wizard UI is a
 * pure function of this config: add a step here and it renders itself.
 *
 * Every answer set is typed to its own id union so a step can only ever emit
 * values the draft accepts — the UI needs no casts and cannot drift from the
 * `ConsultationDraft` contract.
 */

export type ConsultationStepKind = 'single' | 'multi' | 'area' | 'contact'

interface ConsultationStepBase<
  TId extends ConsultationStepId,
  TKind extends ConsultationStepKind,
  TValue extends string,
> {
  readonly id: TId
  readonly kind: TKind
  /** The question posed on this step. */
  readonly question: LocalizedText
  /** Supporting line that sets expectations. */
  readonly help: LocalizedText
  /** Answer set for `single` / `multi` steps; empty for `area` / `contact`. */
  readonly options: readonly SelectOption<TValue>[]
}

/** Discriminated by `id`, so narrowing a step also narrows its answer values. */
export type ConsultationStep =
  | ConsultationStepBase<'projectType', 'single', ProjectTypeId>
  | ConsultationStepBase<'area', 'area', never>
  | ConsultationStepBase<'scope', 'multi', ServiceScopeId>
  | ConsultationStepBase<'budget', 'single', BudgetTierId>
  | ConsultationStepBase<'timeline', 'single', TimelineId>
  | ConsultationStepBase<'contact', 'contact', never>

export const PROJECT_TYPE_OPTIONS: readonly SelectOption<ProjectTypeId>[] = [
  { value: 'commercial', label: { en: 'Commercial & Office', ar: 'تجاري ومكاتب' } },
  { value: 'hospitality', label: { en: 'Hospitality & F&B', ar: 'ضيافة ومطاعم' } },
  { value: 'residential', label: { en: 'Residential', ar: 'سكني' } },
  { value: 'retail', label: { en: 'Retail & Flagship', ar: 'تجزئة ومتاجر رئيسية' } },
  { value: 'mixed-use', label: { en: 'Mixed-Use Development', ar: 'تطوير متعدد الاستخدامات' } },
]

export const SCOPE_OPTIONS: readonly SelectOption<ServiceScopeId>[] = [
  { value: 'commercial-office', label: { en: 'Commercial & Office Fit-Out', ar: 'تنفيذ تجاري ومكاتب' } },
  { value: 'retail', label: { en: 'Retail & Flagship', ar: 'تجزئة ومتاجر رئيسية' } },
  { value: 'hospitality', label: { en: 'Hospitality & F&B', ar: 'ضيافة ومطاعم' } },
  { value: 'luxury-residential', label: { en: 'Residential', ar: 'سكني' } },
  { value: 'landscape', label: { en: 'Landscape', ar: 'المناظر الطبيعية' } },
  { value: 'custom-furniture', label: { en: 'Custom Furniture', ar: 'أثاث مخصص' } },
  {
    value: 'turnkey-management',
    label: { en: 'Turnkey Fit-Out', ar: 'التنفيذ بنظام تسليم المفتاح' },
    helper: { en: 'Design and build under one contract', ar: 'تصميم وتنفيذ بعقد واحد' },
  },
  { value: 'design-only', label: { en: 'Design Only', ar: 'التصميم فقط' } },
]

export const BUDGET_OPTIONS: readonly SelectOption<BudgetTierId>[] = [
  { value: 'essential', label: { en: 'Up to 5,000,000 EGP', ar: 'حتى ٥٬٠٠٠٬٠٠٠ جنيه' } },
  { value: 'signature', label: { en: '5,000,000 – 15,000,000 EGP', ar: '٥٬٠٠٠٬٠٠٠ – ١٥٬٠٠٠٬٠٠٠ جنيه' } },
  { value: 'prestige', label: { en: '15,000,000 – 40,000,000 EGP', ar: '١٥٬٠٠٠٬٠٠٠ – ٤٠٬٠٠٠٬٠٠٠ جنيه' } },
  { value: 'bespoke', label: { en: 'Above 40,000,000 EGP', ar: 'أكثر من ٤٠٬٠٠٠٬٠٠٠ جنيه' } },
]

export const TIMELINE_OPTIONS: readonly SelectOption<TimelineId>[] = [
  { value: 'asap', label: { en: 'Ready to start now', ar: 'جاهز للبدء الآن' } },
  { value: 'one-to-three-months', label: { en: 'Within 1–3 months', ar: 'خلال ١–٣ أشهر' } },
  { value: 'three-to-six-months', label: { en: 'Within 3–6 months', ar: 'خلال ٣–٦ أشهر' } },
  { value: 'six-months-plus', label: { en: 'Within 6–12 months', ar: 'خلال ٦–١٢ شهرًا' } },
]

export const CONSULTATION_STEPS: readonly ConsultationStep[] = [
  {
    id: 'projectType',
    kind: 'single',
    question: { en: 'What kind of space is this?', ar: 'ما نوع المساحة؟' },
    help: {
      en: 'Choose the closest match — we will refine it together.',
      ar: 'اختر الأقرب وسنُحدّده معًا.',
    },
    options: PROJECT_TYPE_OPTIONS,
  },
  {
    id: 'area',
    kind: 'area',
    question: { en: 'How large is the space?', ar: 'ما مساحة المكان؟' },
    help: {
      en: 'An approximate figure is enough at this stage.',
      ar: 'رقم تقريبي يكفي في هذه المرحلة.',
    },
    options: [],
  },
  {
    id: 'scope',
    kind: 'multi',
    question: { en: 'What do you need from us?', ar: 'ما الذي تحتاجه منّا؟' },
    help: {
      en: 'Select every discipline in scope.',
      ar: 'اختر كل تخصص يدخل في نطاق العمل.',
    },
    options: SCOPE_OPTIONS,
  },
  {
    id: 'budget',
    kind: 'single',
    question: { en: 'What is the anticipated investment?', ar: 'ما الاستثمار المتوقع؟' },
    help: {
      en: 'This shapes the material palette and the level of detailing.',
      ar: 'يحدّد هذا لوحة المواد ومستوى التفاصيل.',
    },
    options: BUDGET_OPTIONS,
  },
  {
    id: 'timeline',
    kind: 'single',
    question: { en: 'When would you like to begin?', ar: 'متى ترغب بالبدء؟' },
    help: { en: 'It helps us reserve the right team.', ar: 'يساعدنا ذلك في حجز الفريق المناسب.' },
    options: TIMELINE_OPTIONS,
  },
  {
    id: 'contact',
    kind: 'contact',
    question: { en: 'How should we reach you?', ar: 'كيف نتواصل معك؟' },
    help: {
      en: 'We reply within two working days.',
      ar: 'نعاود التواصل خلال يومي عمل.',
    },
    options: [],
  },
]

/** Localized label for an option value, falling back to the raw value. */
export function findOptionLabel<T extends string>(
  options: readonly SelectOption<T>[],
  value: T,
  locale: 'en' | 'ar',
): string {
  return options.find((option) => option.value === value)?.label[locale] ?? value
}
