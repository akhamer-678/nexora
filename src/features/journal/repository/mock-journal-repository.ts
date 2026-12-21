import type { ImageAsset } from '@/core/types'
import type { JournalArticle, JournalRepository } from '@/features/journal/types'

/**
 * NEXORA — Architectural Journal (mock implementation of `JournalRepository`)
 * -----------------------------------------------------------------------------
 * Imagery reuses the code-authored brand art in `public/art/`. Swapping in real
 * editorial photography is a data change here only.
 */

const cover = (slug: string, alt: ImageAsset['alt']): ImageAsset => ({
  src: `/art/${slug}-cover.svg`,
  alt,
  width: 1000,
  height: 1300,
})

const articles: readonly JournalArticle[] = [
  {
    id: 'j-01',
    slug: 'material-honesty',
    category: 'material',
    author: 'NEXORA Studio',
    readingMinutes: 6,
    dateLabel: { en: 'March 2025', ar: 'مارس 2025' },
    featured: true,
    title: {
      en: 'Material Honesty: Why We Specify What Things Are',
      ar: 'صدق المادة: لماذا نحدّد ما تكونه الأشياء',
    },
    excerpt: {
      en: 'A veneer that pretends to be something else is a lie told in the details. We specify materials for how they will age.',
      ar: 'القشرة التي تتنكّر لتبدو شيئًا آخر كذبة تُروى في التفاصيل. نحن نختار المواد وفق كيف ستتقادم.',
    },
    body: [
      {
        en: 'There is a temptation, when a budget tightens, to reach for the imitation — the laminate that mimics marble, the vinyl that aspires to oak. It photographs convincingly. It rarely survives a decade.',
        ar: 'هناك إغراء، حين تضيق الميزانية، باللجوء إلى التقليد — الصفيحة التي تحاكي الرخام، والفينيل الذي يطمح لأن يكون بلوطًا. يبدو مقنعًا في الصور، لكنه نادرًا ما يصمد عشر سنوات.',
      },
      {
        en: 'We take the opposite position. A material should be specified for what it truly is: a solid surface that patinas, a brass that oxidises with grace, a stone that carries its own grain. Honest materials acquire character as they wear; imitations merely degrade.',
        ar: 'نتّخذ الموقف المعاكس. ينبغي اختيار المادة على ما هي عليه حقًا: سطح صلب يكتسب طبقة زمن، ونحاس يتأكسد بأناقة، وحجر يحمل عروقه الخاصة. المواد الصادقة تكسب شخصية مع الاستعمال؛ أما التقليد فيتدهور فحسب.',
      },
      {
        en: 'This is not nostalgia. It is economics and it is design: a detail drawn for its tenth year costs less over the life of a project, and it reads as intent rather than compromise. Honesty, it turns out, is the most durable finish of all.',
        ar: 'هذا ليس حنينًا إلى الماضي، بل هو اقتصاد وتصميم معًا: التفصيل المرسوم لسنته العاشرة أقل كلفة على مدى عمر المشروع، ويُقرأ كقصد لا كتسوية. تبيّن أن الصدق هو أكثر التشطيبات متانة على الإطلاق.',
      },
    ],
    cover: cover('studio-craft', {
      en: 'Brushed brass and stone detail study',
      ar: 'دراسة تفصيل من النحاس المصقول والحجر',
    }),
  },
  {
    id: 'j-02',
    slug: 'composing-with-light',
    category: 'insight',
    author: 'NEXORA Studio',
    readingMinutes: 5,
    dateLabel: { en: 'February 2025', ar: 'فبراير 2025' },
    featured: false,
    title: { en: 'Composing With Light', ar: 'التكوين بالضوء' },
    excerpt: {
      en: 'Light is the first material we draw with — before stone, before timber, before any finish is named.',
      ar: 'الضوء هو أول مادة نرسم بها — قبل الحجر والخشب وقبل تسمية أي تشطيب.',
    },
    body: [
      {
        en: 'Ask what makes a space feel expensive and the honest answer is rarely the furniture. It is how daylight lands on a wall at four in the afternoon, and how carefully that moment was planned.',
        ar: 'اسأل عم يشعر المساحة بالفخامة، والجواب الصادق نادرًا ما يكون الأثاث. إنه في كيفية سقوط ضوء النهار على جدار في الرابعة عصرًا، ومدى العناية بتخطيط تلك اللحظة.',
      },
      {
        en: 'We model a room around its apertures before we place a single piece. The grain of a marble, the nap of a rug and the curve of a soffit are all judgements about light — what it will graze, what it will wash.',
        ar: 'نُنمذج الغرفة حول فتحاتها قبل أن نضع أي قطعة. عرق الرخام، واتجاه وبر السجادة، وانحناءة السقف، كلها أحكام على الضوء — ما سيكشفه وما سيغمره.',
      },
      {
        en: 'Get the light right and almost everything else forgives you. Get it wrong and no amount of styling will rescue the room. It is the quietest, and the most powerful, move in the whole composition.',
        ar: 'إذا أحسنت هندسة الضوء غفر لك كل شيء تقريبًا، وإن أخفقت فلا شيء يُنقذ الغرفة. إنه أهدأ حركة في التكوين كله وأقواها.',
      },
    ],
    cover: cover('studio-vision', {
      en: 'Daylight study across a stone wall',
      ar: 'دراسة ضوء النهار على جدار حجري',
    }),
  },
  {
    id: 'j-03',
    slug: 'one-contract-one-signature',
    category: 'process',
    author: 'NEXORA Studio',
    readingMinutes: 7,
    dateLabel: { en: 'January 2025', ar: 'يناير 2025' },
    featured: false,
    title: { en: 'One Contract, One Signature', ar: 'عقد واحد، وبصمة واحدة' },
    excerpt: {
      en: 'The costliest mistakes live in the gap between designer and builder. We close that gap by contract.',
      ar: 'أغلى الأخطاء تسكن في الفجوة بين المصمّم والمقاول. نحن نغلق تلك الفجوة بالعقد.',
    },
    body: [
      {
        en: 'Most projects split design from construction. A studio draws; a contractor interprets; a client referees. Every translation between the two is a place where intent quietly leaks away.',
        ar: 'معظم المشاريع تفصل التصميم عن التنفيذ. استوديو يرسم، ومقاول يفسّر، وعميل يحكم بينهما. وكل ترجمة بين الطرفين هي موضع يتسرّب منه القصد بهدوء.',
      },
      {
        en: 'Turnkey means we hold both ends. The team that draws the detail is the team that makes it, so a question on site is answered by the person who intended it — not by a broker reading a drawing for the first time.',
        ar: 'نظام تسليم المفتاح يعني أننا نمسك الطرفين. الفريق الذي يرسم التفصيل هو من ينفّذه، فيُجيب على السؤال في الموقع من قصده أصلًا — لا وسيط يقرأ الرسم لأول مرة.',
      },
      {
        en: 'Accountability is not a slogan here; it is a contract structure. When one signature owns design, procurement and handover, quality stops being a negotiation and becomes a standard.',
        ar: 'المسؤولية هنا ليست شعارًا، بل بنية تعاقدية. حين تملك بصمة واحدة التصميم والمشتريات والتسليم، تتوقف الجودة عن كونها تفاوضًا وتصبح معيارًا.',
      },
    ],
    cover: cover('aurum-tower', {
      en: 'Coordinated ceiling and services on site',
      ar: 'تنسيق السقف والأنظمة في الموقع',
    }),
  },
  {
    id: 'j-04',
    slug: 'majlis-reimagined',
    category: 'studio',
    author: 'NEXORA Studio',
    readingMinutes: 5,
    dateLabel: { en: 'December 2024', ar: 'ديسمبر 2024' },
    featured: false,
    title: { en: 'The Majlis, Reimagined', ar: 'المجلس بصيغة جديدة' },
    excerpt: {
      en: 'A room built for gathering deserves more than a formula. How we design the majlis for how it is actually used.',
      ar: 'غرفة بُنيت للاجتماع تستحق أكثر من وصفة جاهزة. كيف نصمّم المجلس وفق طريقة استخدامه فعلًا.',
    },
    body: [
      {
        en: 'The majlis is the most socially loaded room in the home, and the most often copied from a catalogue. We begin instead with the family’s own rhythm: who arrives, how they sit, how the room empties.',
        ar: 'المجلس أكثر غرف المنزل حمولة اجتماعية، وأكثرها نسخًا من الكتالوجات. نبدأ بدلًا من ذلك من إيقاع العائلة نفسها: من يصل، وكيف يجلس، وكيف تفرغ الغرفة.',
      },
      {
        en: 'That interrogation reshapes everything — the double-height volume that lets a large gathering breathe, the layered lighting that shifts from formal to intimate, the joinery that stores a season’s hospitality without a trace.',
        ar: 'هذا التحليل يعيد تشكيل كل شيء — فضاء بارتفاع مزدوج يتيح للجمع الكبير أن يتنفّس، وإضاءة متعددة الطبقات تنتقل من الرسمي إلى الحميمي، ونجارة تخزّن ضيافة موسم كامل دون أثر.',
      },
      {
        en: 'Tradition is not a constraint to be preserved under glass. It is a living brief, and the best majlis is one that honours its rituals while making them effortless.',
        ar: 'التقليد ليس قيدًا يُحفظ تحت الزجاج، بل موجز حيّ. وأفضل مجلس هو من يكرّم طقوسه ويجعلها في الوقت ذاته سهلة.',
      },
    ],
    cover: cover('maison-vela', {
      en: 'Double-height majlis interior',
      ar: 'مجلس بارتفاع مزدوج',
    }),
  },
  {
    id: 'j-05',
    slug: 'rammed-earth-in-the-desert',
    category: 'material',
    author: 'NEXORA Studio',
    readingMinutes: 6,
    dateLabel: { en: 'November 2024', ar: 'نوفمبر 2024' },
    featured: false,
    title: { en: 'Rammed Earth in the Desert', ar: 'التراب المدكوك في الصحراء' },
    excerpt: {
      en: 'Building with the ground under your feet — what Terra Pavilion taught us about local material.',
      ar: 'البناء من الأرض التي تقف عليها — ما علّمنا إياه جناح تيرا عن المادة المحلية.',
    },
    body: [
      {
        en: 'On a protected heritage site, importing material is both an expense and an insult. We built Terra Pavilion from the earth beneath it, stabilised and rammed in courses that still carry the imprint of the formwork.',
        ar: 'في موقع تراثي محمي، يُعدّ استيراد المواد كلفة وإساءة في آن. بنينا جناح تيرا من تراب الموقع نفسه، مثبَّتًا ومدكوكًا في طبقات ما زالت تحمل أثر القوالب.',
      },
      {
        en: 'Rammed earth is slow, unforgiving and utterly honest. It is also thermally extraordinary: the mass that holds the desert’s heat also keeps it out, holding the interior far cooler than the air around it.',
        ar: 'التراب المدكوك بطيء ولا يرحم وصادق تمامًا. وهو أيضًا استثنائي حراريًا: الكتلة التي تحبس حرارة الصحراء تمنعها من الدخول، فتبقى الداخلية أبرد بكثير من الهواء حولها.',
      },
      {
        en: 'The lesson is not that every project should be earthen. It is that the most convincing material is usually the one already at hand — local, legible and specific to its place.',
        ar: 'الدرس ليس أن كل مشروع يجب أن يكون ترابيًا، بل أن أكثر المواد إقناعًا هي غالبًا الموجودة بالفعل في المتناول — محلية ومقروءة وخاصة بمكانها.',
      },
    ],
    cover: cover('terra-pavilion', {
      en: 'Rammed-earth pavilion walls',
      ar: 'جدران الجناح الترابية المدكوكة',
    }),
  },
  {
    id: 'j-06',
    slug: 'retail-that-resets',
    category: 'process',
    author: 'NEXORA Studio',
    readingMinutes: 5,
    dateLabel: { en: 'October 2024', ar: 'أكتوبر 2024' },
    featured: false,
    title: { en: 'Retail That Resets Every Season', ar: 'تجزئة تتجدّد كل موسم' },
    excerpt: {
      en: 'A flagship should flex without rebuilding. How a modular fixture kit keeps a store fresh for years.',
      ar: 'يجب أن يتكيّف المتجر الرئيسي دون إعادة بناء. كيف يحافظ طقم التجهيزات المعياري على حيوية المتجر سنوات.',
    },
    body: [
      {
        en: 'A retail interior is judged twice: once on opening day, and every season thereafter, as the display is reworked. Most fit-outs are designed only for the first verdict.',
        ar: 'يُقيَّم التصميم الداخلي للمتجر مرتين: في يوم الافتتاح، وكل موسم بعده مع تغيّر العرض. ومعظم التجهيزات مصمّمة للحكم الأول فحسب.',
      },
      {
        en: 'Souq Noor was drawn as a kit, not a set. Standards for shelving, lighting and a modular wall system let the merchandising team reset the entire floor four times a year — without a single call to a contractor.',
        ar: 'صُمّم سوق نور كطقم لا كمجموعة ثابتة. معايير للرفوف والإضاءة ونظام جداري معياري تتيح لفريق العرض تغيير الأرضية كاملة أربع مرات سنويًا دون أي اتصال بمقاول.',
      },
      {
        en: 'The result is a store that always looks newly considered, on a maintenance budget rather than a capital one. Good retail design is not the display you see today; it is the one you can install tomorrow.',
        ar: 'النتيجة متجر يبدو دائمًا وكأنه أُعيد التفكير فيه، ضمن ميزانية صيانة لا ميزانية إنشاء. التصميم التجاري الجيد ليس العرض الذي تراه اليوم، بل الذي تستطيع تركيبه غدًا.',
      },
    ],
    cover: cover('souq-noor', {
      en: 'Modular flagship fixtures',
      ar: 'تجهيزات المتجر الرئيسي المعيارية',
    }),
  },
]

export const mockJournalRepository: JournalRepository = {
  async list() {
    return articles
  },
  async listFeatured() {
    return articles.find((article) => article.featured) ?? null
  },
  async findBySlug(slug) {
    return articles.find((article) => article.slug === slug) ?? null
  },
  async listSlugs() {
    return articles.map((article) => article.slug)
  },
}
