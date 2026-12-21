import type { HomeContent, HomeRepository } from '@/features/home/types'

/**
 * NEXORA — Home content (mock implementation of `HomeRepository`).
 * Replace this object with a CMS adapter to make the landing page editable.
 */

const content: HomeContent = {
  stats: [
    { id: 'years', value: '15+', label: { en: 'Years in practice', ar: 'عامًا من الممارسة' } },
    { id: 'projects', value: '240+', label: { en: 'Spaces delivered', ar: 'مساحة مُسلَّمة' } },
    { id: 'countries', value: '6', label: { en: 'Countries', ar: 'دول' } },
    { id: 'disciplines', value: '7', label: { en: 'Disciplines', ar: 'تخصصات' } },
  ],
  clients: [
    { id: 'c-01', name: 'Aurum Holdings', sector: { en: 'Investment', ar: 'الاستثمار' } },
    { id: 'c-02', name: 'Meridian Hotels', sector: { en: 'Hospitality', ar: 'الضيافة' } },
    { id: 'c-03', name: 'Noor Retail Group', sector: { en: 'Retail', ar: 'التجزئة' } },
    { id: 'c-04', name: 'AlUla Cultural Authority', sector: { en: 'Culture', ar: 'الثقافة' } },
    { id: 'c-05', name: 'Vertex Properties', sector: { en: 'Real estate', ar: 'العقارات' } },
    { id: 'c-06', name: 'Lumen Studios', sector: { en: 'Media', ar: 'الإعلام' } },
    { id: 'c-07', name: 'Sahara Ventures', sector: { en: 'Venture capital', ar: 'رأس المال الجريء' } },
    { id: 'c-08', name: 'Beit Al Fan', sector: { en: 'Art foundation', ar: 'مؤسسة فنية' } },
  ],
  testimonials: [
    {
      id: 't-01',
      author: 'Faisal Al-Rashid',
      role: { en: 'Group CEO', ar: 'الرئيس التنفيذي للمجموعة' },
      company: 'Aurum Holdings',
      quote: {
        en: 'NEXORA handed back fourteen floors without a single lost working day. The design is unmistakably ours — and unmistakably theirs.',
        ar: 'سلّمتنا نيكسورا أربعة عشر طابقًا دون فقدان يوم عمل واحد. التصميم يحمل بصمتنا بوضوح — وبصمتهم كذلك.',
      },
    },
    {
      id: 't-02',
      author: 'Layla Haddad',
      role: { en: 'Managing Director', ar: 'المدير العام' },
      company: 'Meridian Hotels',
      quote: {
        en: 'They think like operators, not decorators. Eleven months, on budget, and the lobby still stops people at the door.',
        ar: 'يفكّرون كمشغّلين لا كمزيّنين. أحد عشر شهرًا، ضمن الميزانية، وما زالت الردهة توقف الناس عند الباب.',
      },
    },
    {
      id: 't-03',
      author: 'Omar Bin Saleh',
      role: { en: 'Founder', ar: 'المؤسس' },
      company: 'Noor Retail Group',
      quote: {
        en: 'Their fixture system reset our stores four times a season. That is retail strategy delivered as furniture.',
        ar: 'أعاد نظام تجهيزاتهم ضبط متاجرنا أربع مرات في الموسم. تلك استراتيجية تجزئة مُنفَّذة على هيئة أثاث.',
      },
    },
  ],
}

export const mockHomeRepository: HomeRepository = {
  async getContent() {
    return content
  },
}
