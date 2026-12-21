import type { ImageAsset } from '@/core/types'
import type { Project, ProjectRepository } from '@/features/projects/types'

/**
 * NEXORA — Portfolio (mock implementation of `ProjectRepository`)
 * -----------------------------------------------------------------------------
 * Imagery is the code-authored brand art emitted by
 * `scripts/generate-brand-art.mjs` into `public/art/`. Swapping in real
 * photography is a data change here only — the components read `ImageAsset.src`.
 */

/** Portrait card crop (matches the generated artifacts). */
const cover = (slug: string, alt: ImageAsset['alt']): ImageAsset => ({
  src: `/art/${slug}-cover.svg`,
  alt,
  width: 1000,
  height: 1300,
})

/** Landscape comparison crop (matches the generated artifacts). */
const panel = (slug: string, kind: 'before' | 'after', alt: ImageAsset['alt']): ImageAsset => ({
  src: `/art/${slug}-${kind}.svg`,
  alt,
  width: 1400,
  height: 1000,
})

const projects: readonly Project[] = [
  {
    id: 'p-01',
    slug: 'aurum-tower',
    client: 'Aurum Holdings',
    title: { en: 'Aurum Tower Headquarters', ar: 'المقر الرئيسي لبرج أوروم' },
    location: { city: { en: 'Riyadh', ar: 'الرياض' }, country: { en: 'Saudi Arabia', ar: 'السعودية' } },
    year: 2024,
    areaSqm: 4200,
    category: 'commercial',
    disciplines: ['interior', 'architecture'],
    summary: {
      en: 'A 14-floor corporate headquarters where the client’s brass-and-stone identity is carried through every threshold.',
      ar: 'مقر مؤسسي من 14 طابقًا تُنقَل فيه هوية العميل المتمثلة في النحاس والحجر عبر كل مدخل.',
    },
    challenge: {
      en: 'Unify fourteen floors of existing shell-and-core into one continuous brand narrative while keeping the building occupied.',
      ar: 'توحيد أربعة عشر طابقًا من الهيكل القائم في سرد واحد متصل للعلامة مع إبقاء المبنى قيد التشغيل.',
    },
    outcome: {
      en: 'A phased fit-out delivered without a single lost working day, now NEXORA’s benchmark workplace programme.',
      ar: 'تجهيز على مراحل أُنجز دون فقدان يوم عمل واحد، وأصبح اليوم البرنامج المرجعي بيئةَ عملٍ لدى نيكسورا.',
    },
    cover: cover('aurum-tower', { en: 'Aurum Tower headquarters interiors', ar: 'تصميم المقر الرئيسي لبرج أوروم' }),
    gallery: [
      panel('aurum-tower', 'after', { en: 'Aurum Tower executive floor', ar: 'الطابق التنفيذي في برج أوروم' }),
    ],
    moodboard: [cover('aurum-tower', { en: 'Aurum Tower moodboard', ar: 'لوحة مزاج برج أوروم' })],
    beforeAfter: {
      before: panel('aurum-tower', 'before', { en: 'Aurum Tower 3D vision', ar: 'تصور ثلاثي الأبعاد لبرج أوروم' }),
      after: panel('aurum-tower', 'after', { en: 'Aurum Tower delivered', ar: 'برج أوروم بعد التسليم' }),
    },
    metrics: [
      { label: { en: 'Area', ar: 'المساحة' }, value: '4,200 m²' },
      { label: { en: 'Floors', ar: 'الطوابق' }, value: '14' },
      { label: { en: 'Programme', ar: 'البرنامج الزمني' }, value: '9 months' },
    ],
    services: ['commercial-office', 'custom-furniture', 'turnkey-management'],
    featured: true,
    completedAt: '2024-11-18',
  },
  {
    id: 'p-02',
    slug: 'maison-vela',
    client: 'Private client',
    title: { en: 'Maison Vela Residence', ar: 'إقامة ميزون فيلا' },
    location: { city: { en: 'Jeddah', ar: 'جدة' }, country: { en: 'Saudi Arabia', ar: 'السعودية' } },
    year: 2025,
    areaSqm: 1150,
    category: 'residential',
    disciplines: ['interior', 'custom-furniture', 'landscape'],
    summary: {
      en: 'A seaside family residence organised around a double-height majlis and a carved stone stair.',
      ar: 'إقامة عائلية على البحر تتمحور حول مجلس بارتفاع مزدوج وسلّم حجري منحوت.',
    },
    challenge: {
      en: 'Reconcile a deep plan and coastal glare with the family’s need for open, layered hospitality.',
      ar: 'التوفيق بين مخطط عميق ووهج ساحلي مع حاجة العائلة إلى ضيافة مفتوحة متعددة الطبقات.',
    },
    outcome: {
      en: 'A calm, material-led home where every fixed piece was drawn and made by the studio.',
      ar: 'منزل هادئ تقوده المواد، حيث رُسمت كل قطعة ثابتة وصُنعت داخل الاستوديو.',
    },
    cover: cover('maison-vela', { en: 'Maison Vela residence interiors', ar: 'تصميم إقامة ميزون فيلا' }),
    gallery: [
      panel('maison-vela', 'after', { en: 'Maison Vela majlis', ar: 'مجلس ميزون فيلا' }),
    ],
    moodboard: [cover('maison-vela', { en: 'Maison Vela moodboard', ar: 'لوحة مزاج ميزون فيلا' })],
    beforeAfter: {
      before: panel('maison-vela', 'before', { en: 'Maison Vela 3D vision', ar: 'تصور ثلاثي الأبعاد لميزون فيلا' }),
      after: panel('maison-vela', 'after', { en: 'Maison Vela delivered', ar: 'ميزون فيلا بعد التسليم' }),
    },
    metrics: [
      { label: { en: 'Area', ar: 'المساحة' }, value: '1,150 m²' },
      { label: { en: 'Bedrooms', ar: 'غرف النوم' }, value: '6' },
      { label: { en: 'Bespoke pieces', ar: 'قطع مخصصة' }, value: '24' },
    ],
    services: ['luxury-residential', 'custom-furniture', 'landscape'],
    featured: true,
    completedAt: '2025-03-02',
  },
  {
    id: 'p-03',
    slug: 'the-atrium-hotel',
    client: 'Meridian Hotels',
    title: { en: 'The Atrium Hotel', ar: 'فندق الأتريوم' },
    location: { city: { en: 'Dubai', ar: 'دبي' }, country: { en: 'United Arab Emirates', ar: 'الإمارات' } },
    year: 2024,
    areaSqm: 8600,
    category: 'hospitality',
    disciplines: ['interior', 'architecture'],
    summary: {
      en: 'A 180-key boutique hotel where a shattered-glass atrium drives the arrival sequence.',
      ar: 'فندق بوتيك بـ180 غرفة يقوده أتريوم من الزجاج المكسور في تسلسل الوصول.',
    },
    challenge: {
      en: 'Deliver hospitality-grade durability and a memorable arrival on a compressed 11-month programme.',
      ar: 'تحقيق متانة بمستوى الضيافة ووصول لا يُنسى في برنامج زمني مضغوط مدته 11 شهرًا.',
    },
    outcome: {
      en: 'Opened on schedule to a full first season, with the lobby named a regional design highlight.',
      ar: 'افتُتح في موعده لموسم أول كامل، واختيرت الردهة ضمن أبرز التصاميم في المنطقة.',
    },
    cover: cover('the-atrium-hotel', { en: 'The Atrium Hotel lobby', ar: 'ردهة فندق الأتريوم' }),
    gallery: [cover('the-atrium-hotel', { en: 'The Atrium Hotel suite', ar: 'جناح فندق الأتريوم' })],
    moodboard: [cover('the-atrium-hotel', { en: 'The Atrium Hotel moodboard', ar: 'لوحة مزاج فندق الأتريوم' })],
    metrics: [
      { label: { en: 'Keys', ar: 'الغرف' }, value: '180' },
      { label: { en: 'Area', ar: 'المساحة' }, value: '8,600 m²' },
      { label: { en: 'Programme', ar: 'البرنامج الزمني' }, value: '11 months' },
    ],
    services: ['hospitality', 'custom-furniture', 'turnkey-management'],
    featured: true,
    completedAt: '2024-09-27',
  },
  {
    id: 'p-04',
    slug: 'souq-noor',
    client: 'Noor Retail Group',
    title: { en: 'Souq Noor Flagship', ar: 'متجر سوق نور الرئيسي' },
    location: { city: { en: 'Riyadh', ar: 'الرياض' }, country: { en: 'Saudi Arabia', ar: 'السعودية' } },
    year: 2023,
    areaSqm: 940,
    category: 'retail',
    disciplines: ['interior', 'custom-furniture'],
    summary: {
      en: 'A flagship where modular fittings let the display reset four times a season without a rebuild.',
      ar: 'متجر رئيسي تتيح تجهيزاته المعيارية تغيير العرض أربع مرات في الموسم دون إعادة بناء.',
    },
    challenge: {
      en: 'Create a flexible, premium retail language that survives high-traffic wear and rapid seasonal change.',
      ar: 'ابتكار لغة تجزئة فاخرة مرنة تصمد أمام الاستخدام الكثيف والتغيير الموسمي السريع.',
    },
    outcome: {
      en: 'A repeatable fixture kit now deployed across three further locations.',
      ar: 'طقم تجهيزات قابل للتكرار يُطبَّق اليوم في ثلاثة مواقع أخرى.',
    },
    cover: cover('souq-noor', { en: 'Souq Noor flagship store', ar: 'متجر سوق نور الرئيسي' }),
    gallery: [cover('souq-noor', { en: 'Souq Noor display detail', ar: 'تفصيل العرض في سوق نور' })],
    moodboard: [cover('souq-noor', { en: 'Souq Noor moodboard', ar: 'لوحة مزاج سوق نور' })],
    metrics: [
      { label: { en: 'Area', ar: 'المساحة' }, value: '940 m²' },
      { label: { en: 'Fixture kit', ar: 'طقم التجهيزات' }, value: 'Modular' },
    ],
    services: ['retail', 'custom-furniture'],
    featured: false,
    completedAt: '2023-06-14',
  },
  {
    id: 'p-05',
    slug: 'terra-pavilion',
    client: 'AlUla Cultural Authority',
    title: { en: 'Terra Pavilion', ar: 'جناح تيرا' },
    location: { city: { en: 'AlUla', ar: 'العلا' }, country: { en: 'Saudi Arabia', ar: 'السعودية' } },
    year: 2025,
    areaSqm: 2100,
    category: 'hospitality',
    disciplines: ['architecture', 'landscape'],
    summary: {
      en: 'A desert event pavilion whose rammed-earth walls are shaded by a tensile canopy.',
      ar: 'جناح للمناسبات في الصحراء تُظلّل جدرانه الترابية المدكوكة بمظلة مشدودة.',
    },
    challenge: {
      en: 'Build with local earth and minimal water on a protected heritage site.',
      ar: 'البناء بالتراب المحلي وبأقل قدر من المياه في موقع تراثي محمي.',
    },
    outcome: {
      en: 'A net-cooling structure that holds 30°C below ambient at midday.',
      ar: 'منشأ ذو تبريد ذاتي يحافظ على درجة حرارة أقل بـ30 درجة من المحيط عند الظهيرة.',
    },
    cover: cover('terra-pavilion', { en: 'Terra Pavilion exterior', ar: 'الواجهة الخارجية لجناح تيرا' }),
    gallery: [cover('terra-pavilion', { en: 'Terra Pavilion courtyard', ar: 'فناء جناح تيرا' })],
    moodboard: [cover('terra-pavilion', { en: 'Terra Pavilion moodboard', ar: 'لوحة مزاج جناح تيرا' })],
    metrics: [
      { label: { en: 'Area', ar: 'المساحة' }, value: '2,100 m²' },
      { label: { en: 'Materials', ar: 'المواد' }, value: 'Rammed earth' },
    ],
    services: ['landscape', 'hospitality'],
    featured: false,
    completedAt: '2025-01-20',
  },
  {
    id: 'p-06',
    slug: 'atelier-noir',
    client: 'Private client',
    title: { en: 'Atelier Noir', ar: 'أتيليه نوار' },
    location: { city: { en: 'Jeddah', ar: 'جدة' }, country: { en: 'Saudi Arabia', ar: 'السعودية' } },
    year: 2023,
    areaSqm: 320,
    category: 'residential',
    disciplines: ['interior', 'custom-furniture'],
    summary: {
      en: 'A collector’s apartment in dark timber and brass, lit like a private gallery.',
      ar: 'شقة جامع أعمال من الخشب الداكن والنحاس، مُضاءة كمعرض خاص.',
    },
    challenge: {
      en: 'Display a rotating art collection without competing with it.',
      ar: 'عرض مجموعة فنية متغيّرة دون منافستها.',
    },
    outcome: {
      en: 'A near-monochrome envelope that lets the collection do all the talking.',
      ar: 'غلاف شبه أحادي اللون يترك للمجموعة أن تتحدث بالكامل.',
    },
    cover: cover('atelier-noir', { en: 'Atelier Noir apartment', ar: 'شقة أتيليه نوار' }),
    gallery: [cover('atelier-noir', { en: 'Atelier Noir gallery wall', ar: 'جدار المعرض في أتيليه نوار' })],
    moodboard: [cover('atelier-noir', { en: 'Atelier Noir moodboard', ar: 'لوحة مزاج أتيليه نوار' })],
    metrics: [
      { label: { en: 'Area', ar: 'المساحة' }, value: '320 m²' },
      { label: { en: 'Bespoke pieces', ar: 'قطع مخصصة' }, value: '18' },
    ],
    services: ['luxury-residential', 'custom-furniture'],
    featured: false,
    completedAt: '2023-10-05',
  },
]

export const mockProjectRepository: ProjectRepository = {
  async list() {
    return projects
  },
  async listFeatured() {
    return projects.filter((project) => project.featured)
  },
  async listByCategory(category) {
    return category === 'all'
      ? projects
      : projects.filter((project) => project.category === category)
  },
  async findBySlug(slug) {
    return projects.find((project) => project.slug === slug) ?? null
  },
  async listSlugs() {
    return projects.map((project) => project.slug)
  },
}
