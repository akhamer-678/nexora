/**
 * NEXORA — Dictionary contract
 * -----------------------------------------------------------------------------
 * Both `en` and `ar` must satisfy this interface. Adding a key here forces both
 * locale files to be updated — the compiler keeps translations in sync.
 */

export interface Dictionary {
  readonly meta: {
    readonly title: string
    readonly description: string
    readonly keywords: readonly string[]
  }
  readonly nav: {
    readonly home: string
    readonly projects: string
    readonly services: string
    readonly consultation: string
    readonly about: string
    readonly journal: string
  }
  readonly actions: {
    readonly bookConsultation: string
    readonly viewProject: string
    readonly viewAllProjects: string
    readonly exploreServices: string
    readonly startProject: string
    readonly readArticle: string
    readonly next: string
    readonly back: string
    readonly submit: string
    readonly sendMessage: string
    readonly switchLanguage: string
    readonly openMenu: string
    readonly closeMenu: string
  }
  readonly common: {
    readonly loading: string
    readonly error: string
    readonly viewAll: string
    readonly readMore: string
    readonly scrollToExplore: string
    readonly allCategories: string
    readonly before: string
    readonly after: string
    readonly year: string
    readonly area: string
    readonly location: string
  }
  readonly home: {
    readonly hero: {
      readonly eyebrow: string
      readonly title: string
      readonly subtitle: string
    }
    readonly philosophy: {
      readonly eyebrow: string
      readonly title: string
      readonly body: string
    }
    readonly services: {
      readonly eyebrow: string
      readonly title: string
      readonly subtitle: string
    }
    readonly projects: {
      readonly eyebrow: string
      readonly title: string
      readonly subtitle: string
    }
    readonly clients: {
      readonly eyebrow: string
      readonly title: string
    }
    readonly testimonials: {
      readonly eyebrow: string
      readonly title: string
    }
    readonly cta: {
      readonly eyebrow: string
      readonly title: string
      readonly subtitle: string
    }
  }
  readonly portfolio: {
    readonly eyebrow: string
    readonly title: string
    readonly subtitle: string
    readonly specHeading: string
    readonly challengeHeading: string
    readonly outcomeHeading: string
    readonly galleryHeading: string
    readonly relatedHeading: string
    readonly backToPortfolio: string
    readonly nextProject: string
    readonly emptyState: string
  }
  readonly services: {
    readonly meta: { readonly title: string; readonly description: string }
    readonly eyebrow: string
    readonly title: string
    readonly subtitle: string
    readonly intro: string
    readonly capabilitiesLabel: string
    readonly process: {
      readonly eyebrow: string
      readonly title: string
      readonly subtitle: string
      readonly stepLabel: string
      readonly deliverablesLabel: string
      readonly durationLabel: string
    }
    readonly cta: {
      readonly title: string
      readonly subtitle: string
    }
  }
  readonly about: {
    readonly meta: { readonly title: string; readonly description: string }
    readonly eyebrow: string
    readonly title: string
    readonly lead: string
    readonly founderLabel: string
    readonly storyHeading: string
    readonly story: readonly string[]
    readonly values: {
      readonly eyebrow: string
      readonly title: string
      readonly items: readonly { readonly title: string; readonly body: string }[]
    }
    readonly factsHeading: string
    readonly facts: readonly { readonly label: string; readonly value: string }[]
    readonly visitHeading: string
  }
  readonly journal: {
    readonly meta: { readonly title: string; readonly description: string }
    readonly eyebrow: string
    readonly title: string
    readonly subtitle: string
    readonly featuredLabel: string
    readonly archiveHeading: string
    readonly readingTime: string
    readonly backToJournal: string
    readonly moreHeading: string
    readonly emptyState: string
    readonly categories: {
      readonly insight: string
      readonly material: string
      readonly process: string
      readonly studio: string
    }
  }
  readonly consultation: {
    readonly eyebrow: string
    readonly title: string
    readonly subtitle: string
    readonly stepPrefix: string
    readonly ofLabel: string
    readonly sending: string
    readonly optional: string
    readonly reviewHeading: string
    readonly summaryTitle: string
    readonly successTitle: string
    readonly successBody: string
    readonly referenceLabel: string
    readonly startOver: string
    readonly areaUnit: string
    readonly areaPlaceholder: string
    readonly sidebarHeading: string
    readonly fields: {
      readonly fullName: string
      readonly email: string
      readonly phone: string
      readonly message: string
    }
    readonly errors: {
      readonly required: string
      readonly email: string
      readonly phone: string
    }
  }
  readonly footer: {
    readonly tagline: string
    readonly explore: string
    readonly studio: string
    readonly contactHeading: string
    readonly followHeading: string
    readonly rights: string
    readonly designNote: string
  }
  readonly chat: {
    readonly trigger: string
    readonly title: string
    readonly subtitle: string
    readonly placeholder: string
    readonly comingSoon: string
    readonly greeting: string
  }
}
