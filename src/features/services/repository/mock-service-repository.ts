import type { Service, ServiceRepository, ProcessStep } from '@/features/services/types'

/**
 * NEXORA — Services catalogue (mock implementation of `ServiceRepository`)
 * -----------------------------------------------------------------------------
 * The UI only ever talks to the `ServiceRepository` port. Replacing this file
 * with a CMS/REST adapter is the whole migration — no component changes.
 */

const services: readonly Service[] = [
  {
    id: 'commercial-office',
    icon: 'Building',
    order: 1,
    title: { en: 'Commercial & Office', ar: 'المشاريع التجارية والمكاتب' },
    description: {
      en: 'Corporate headquarters and workplaces composed for performance, brand presence and long-term flexibility.',
      ar: 'مقرات الشركات وبيئات العمل مصممة للأداء الحضور المؤسسي والمرونة على المدى الطويل.',
    },
    capabilities: [
      { en: 'Workplace strategy', ar: 'استراتيجية بيئة العمل' },
      { en: 'Space planning', ar: 'تخطيط المساحات' },
      { en: 'Acoustic & MEP coordination', ar: 'تنسيق الصوتيات والأنظمة الكهروميكانيكية' },
    ],
  },
  {
    id: 'hospitality',
    icon: 'Hotel',
    order: 2,
    title: { en: 'Hospitality', ar: 'الضيافة' },
    description: {
      en: 'Hotels, restaurants and lounges where atmosphere is engineered as carefully as structure.',
      ar: 'فنادق ومطاعم وصالات يُهندَس فيها الجو العام بدقة البنية الإنشائية نفسها.',
    },
    capabilities: [
      { en: 'Guest journey design', ar: 'تصميم تجربة الضيف' },
      { en: 'F&B concepts', ar: 'مفاهيم المطاعم' },
      { en: 'Lighting scenography', ar: 'سينوغرافيا الإضاءة' },
    ],
  },
  {
    id: 'luxury-residential',
    icon: 'Home',
    order: 3,
    title: { en: 'Luxury Residential', ar: 'السكن الفاخر' },
    description: {
      en: 'Villas, apartments and majlis interiors tailored to the rituals and rhythm of those who live within.',
      ar: 'فلل وشقق وداخل مجالس مُصمّمة وفق عادات وإيقاع من يسكنونها.',
    },
    capabilities: [
      { en: 'Bespoke joinery', ar: 'نجارة مخصصة' },
      { en: 'Bathroom & spa suites', ar: 'أجنحة الحمامات والسبا' },
      { en: 'Smart-home integration', ar: 'دمج المنزل الذكي' },
    ],
  },
  {
    id: 'retail',
    icon: 'ShoppingBag',
    order: 4,
    title: { en: 'Retail & Flagship', ar: 'التجزئة والمتاجر الرئيسية' },
    description: {
      en: 'Stores and showrooms where merchandising, movement and materiality converge into one brand gesture.',
      ar: 'متاجر وصالات عرض تلتقي فيها العرضة والحركة والمواد في إيماءة واحدة للعلامة.',
    },
    capabilities: [
      { en: 'Concept & fixture design', ar: 'تصميم المفهوم والتجهيزات' },
      { en: 'Visual merchandising', ar: 'العرض البصري' },
      { en: 'Roll-out standards', ar: 'معايير التوسّع' },
    ],
  },
  {
    id: 'landscape',
    icon: 'Trees',
    order: 5,
    title: { en: 'Landscape & Exterior', ar: 'المناظر الطبيعية والمعمار الخارجي' },
    description: {
      en: 'Gardens, courtyards and facades treated as extensions of the interior language.',
      ar: 'حدائق وأفنية وواجهات تُعد امتدادًا للغة التصميم الداخلي.',
    },
    capabilities: [
      { en: 'Hardscape & softscape', ar: 'التشكيل الصلب والنباتي' },
      { en: 'Water features', ar: 'العناصر المائية' },
      { en: 'Facade lighting', ar: 'إضاءة الواجهات' },
    ],
  },
  {
    id: 'custom-furniture',
    icon: 'Armchair',
    order: 6,
    title: { en: 'Custom Furniture', ar: 'الأثاث المخصص' },
    description: {
      en: 'Pieces drawn, prototyped and finished in-house to resolve the exact detail a space demands.',
      ar: 'قطع تُرسم وتُصمّم نموذجها وتُنجز داخليًا لتحقيق التفصيل الذي تتطلبه المساحة بدقة.',
    },
    capabilities: [
      { en: 'Bespoke millwork', ar: 'أعمال خشبية مخصصة' },
      { en: 'Upholstery & stone', ar: 'التنجيد والحجر' },
      { en: 'Prototyping', ar: 'صناعة النماذج الأولية' },
    ],
  },
  {
    id: 'turnkey-management',
    icon: 'ClipboardCheck',
    order: 7,
    title: { en: 'Turnkey Management', ar: 'الإدارة بنظام تسليم المفتاح' },
    description: {
      en: 'One accountable studio from first sketch to final handover — procurement, trades and snagging included.',
      ar: 'استوديو واحد مسؤول من أول رسم حتى التسليم النهائي — بما يشمل المشتريات والمقاولين وملاحظات التسليم.',
    },
    capabilities: [
      { en: 'Procurement & cost control', ar: 'المشتريات وضبط التكلفة' },
      { en: 'Site supervision', ar: 'الإشراف الميداني' },
      { en: 'Handover & aftercare', ar: 'التسليم وخدمات ما بعده' },
    ],
  },
]

const process: readonly ProcessStep[] = [
  {
    id: 'discovery',
    index: 1,
    title: { en: 'Discovery', ar: 'الاستكشاف' },
    description: {
      en: 'We interrogate the brief, the site and the budget to define what success actually looks like.',
      ar: 'نُحلّل الموجز والموقع والميزانية لتحديد معنى النجاح بدقة.',
    },
    deliverables: [
      { en: 'Brief & feasibility report', ar: 'تقرير الموجز والجدوى' },
      { en: 'Site survey', ar: 'مسح الموقع' },
    ],
    durationLabel: { en: '1–2 weeks', ar: 'أسبوع إلى أسبوعين' },
  },
  {
    id: 'concept',
    index: 2,
    title: { en: 'Concept & Narrative', ar: 'المفهوم والسرد' },
    description: {
      en: 'A single organising idea, expressed through plan, material palette and mood.',
      ar: 'فكرة تنظيمية واحدة تُعبّر عنها المخططات ولوحة المواد والجو العام.',
    },
    deliverables: [
      { en: 'Concept boards', ar: 'لوحات المفهوم' },
      { en: 'Space planning', ar: 'تخطيط المساحات' },
    ],
    durationLabel: { en: '2–3 weeks', ar: 'أسبوعان إلى ثلاثة' },
  },
  {
    id: 'design-development',
    index: 3,
    title: { en: 'Design Development', ar: 'تطوير التصميم' },
    description: {
      en: 'The concept is resolved into buildable detail — drawings, schedules and coordinated systems.',
      ar: 'يُحوّل المفهوم إلى تفاصيل قابلة للتنفيذ — رسومات وجداول وأنظمة منسّقة.',
    },
    deliverables: [
      { en: 'Full drawing set', ar: 'مجموعة الرسومات الكاملة' },
      { en: 'Material & FF&E schedules', ar: 'جداول المواد والأثاث والتجهيزات' },
    ],
    durationLabel: { en: '4–6 weeks', ar: 'أربعة إلى ستة أسابيع' },
  },
  {
    id: 'documentation',
    index: 4,
    title: { en: 'Documentation & Approvals', ar: 'التوثيق والموافقات' },
    description: {
      en: 'Tender-ready documentation and authority approvals, priced against the agreed budget.',
      ar: 'توثيق جاهز للمناقصة وموافقات الجهات، مُسعّر وفق الميزانية المتفق عليها.',
    },
    deliverables: [
      { en: 'Tender package', ar: 'حزمة المناقصة' },
      { en: 'Permit drawings', ar: 'رسومات التصاريح' },
    ],
    durationLabel: { en: '3–5 weeks', ar: 'ثلاثة إلى خمسة أسابيع' },
  },
  {
    id: 'execution',
    index: 5,
    title: { en: 'Execution & Fit-Out', ar: 'التنفيذ والتجهيز' },
    description: {
      en: 'Our site team builds the design under one contract, with weekly quality reporting.',
      ar: 'يبني فريق الموقع التصميم بعقد واحد مع تقارير جودة أسبوعية.',
    },
    deliverables: [
      { en: 'Weekly progress reports', ar: 'تقارير تقدّم أسبوعية' },
      { en: 'Quality inspections', ar: 'فحوصات الجودة' },
    ],
    durationLabel: { en: 'Per programme', ar: 'حسب البرنامج الزمني' },
  },
  {
    id: 'handover',
    index: 6,
    title: { en: 'Handover & Aftercare', ar: 'التسليم وخدمات ما بعده' },
    description: {
      en: 'We hand over a completed, snag-free space and remain accountable through the warranty period.',
      ar: 'نُسلّم مساحة مكتملة خالية من الملاحظات ونبقى مسؤولين طوال فترة الضمان.',
    },
    deliverables: [
      { en: 'O&M manuals', ar: 'أدلة التشغيل والصيانة' },
      { en: 'Warranty & aftercare', ar: 'الضمان وخدمات ما بعد التسليم' },
    ],
    durationLabel: { en: 'Ongoing', ar: 'مستمرة' },
  },
]

export const mockServiceRepository: ServiceRepository = {
  async listServices() {
    return services
  },
  async listProcess() {
    return process
  },
}
