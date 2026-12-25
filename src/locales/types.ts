type SimpleItem = { title: string; body: string }
type ReasonItem = { title: string; body: string }
type SectionItem = { title: string; intro: string }
type SummerCard = { title: string; copy: string }

export type SiteCopy = {
  /** Kuvien kuvaukset ruudunlukijalle ja tekijäluettelon sana "rajattu". */
  photo: {
    cropped: string
    /** Nellimin kuva on Inarijärvi eikä hotelli (Vesa 20.9.2026). */
    nellimLake: string
    /** Etusivun kuva kesällä ja talvella. */
    heroSummer: string
    heroWinter: string
    /** Alasivujen yläkuvat. */
    heroAlt: {
      aboutWinter: string
      aboutSummer: string
      destinationsWinter: string
      destinationsSummer: string
      inquiryWinter: string
      inquirySummer: string
      suites: string
      suitesWinter: string
      suitesSummer: string
      midnightSun: string
      villas: string
      experiences: string
    }
  }
  nav: {
    villas: string
    suites: string
    destinations: string
    experiences: string
    midnightSun: string
    about: string
    privateInquiry: string
    openMenu: string
    closeMenu: string
  }
  cta: {
    browseCollection: string
    beginPrivateInquiry: string
    fullCollection: string
    readProfile: string
    viewRates: string
    viewOptions: string
    /** Paikkakunnan lista, jossa on kalenteri: hotellin oma sivu voi olla täynnä kiinteinä päivinä (Vesa 19.9.2026). */
    nearbyStays: string
    /** Kortin kuvien selaus. */
    prevPhoto: string
    nextPhoto: string
    fullVillaCollection: string
    sendAnother: string
    home: string
  }
  badges: {
    sleeps: string
    arrival: string
    aurora: string
  }
  inquiry: {
    defaultTitle: string
    defaultBody: string
    inquireBtn: string
    emailLabel: string
    badges: { anonymous: string; reply: string; rates: string }
  }
  midnightSunBand: {
    h2: string
    body: string
    primary: string
  }
  affiliateDisclosure: {
    full: string
  }
  /** Yläosan tekstit sivu kerrallaan. Esirenderöinti hakee jokaiselle sivulle vain sen oman kohdan (scripts/routes.json, harvestKeys). */
  pageHero: {
    home: { eyebrow: string; title: string; lede: string; primary: string; secondary: string }
    villas: { title: string; lede: string }
    suites: { title: string; lede: string }
    destinations: { title: string; lede: string }
    experiences: { title: string; lede: string }
    midnightSun: { title: string; lede: string; primary: string; secondary: string }
    inquiry: { title: string; lede: string }
    about: { title: string; lede: string }
  }
  home: {
    /** Kolme viikkoa: majoitus, auto ja yksi ilta (Vesa 19.9.2026). */
    packages: {
      h2: string
      lede: string
      stay: string
      car: string
      night: string
      carFrom: string
      ctaCar: string
      ctaNight: string
      ctaNightInquiry: string
      items: { title: string; season: string; airport: string; story: [string, string]; night: string }[]
    }
    philosophy: {
      h2: string
      items: [SimpleItem, SimpleItem, SimpleItem]
    }
    signature: {
      h2: string
      lede: string
    }
    destinations: {
      h2: string
    }
  }
  villasPage: {
    leadTitle: string
    leadP1: string
    filters: { all: string; glassRoof: string; designerSuite: string; alpineChalet: string; lakeside: string }
    noVillas: string
    inquiryTitle: string
    inquiryBody: string
  }
  suitesPage: {
    intro: { p1Pre: string; designerSuite: string; p1Mid: string; glassRoof: string; p1Post: string }
    inquiryTitle: string
    inquiryBody: string
  }
  destinationsPage: {
    leadTitle: string
    leadP1: string
    leadP2: string
    destinationLabel: string
  }
  destinationPage: {
    arrival: string
    aurora: string
    highlights: string
    fullCollection: string
    inquiryBody: string
  }
  experiencesPage: {
    /** Kokkia ja kuljetusta ei voi varata suoraan, ja `onRequest` sanoo sen. */
    sections: {
      aurora: SectionItem
      wilderness: SectionItem
      other: SectionItem
      onRequest: { title: string; intro: string; cta: string }
    }
  }
  midnightSunPage: {
    facts: { value: string; label: string }[]
    h2: string
    reasons: [ReasonItem, ReasonItem, ReasonItem, ReasonItem]
    summerCollection: {
      h2: string
      lede: string
      cards: [SummerCard, SummerCard, SummerCard, SummerCard]
    }
    planning: {
      h2: string
      p1: string
      p2: string
      quoting: string
    }
    inquiryTitle: string
    inquiryBody: string
  }
  inquiryPage: {
    h2: string
    intro: string
    fields: {
      headcount: string
      tripIntent: string
      budget: string
      datesLabel: string
      datesHint: string
      datesPlaceholder: string
      messageLabel: string
      messageHint: string
      nameLabel: string
      namePlaceholder: string
      emailLabel: string
      emailHint: string
      emailPlaceholder: string
    }
    options: {
      headcount: string[]
      intent: string[]
      budget: string[]
    }
    submit: string
    sending: string
    successH2: string
    successBody: string
    successFollowUp: string
    errorFallback: string
    fallbackNotice: string
    fineprint: string
    trustStrip: { title: string; body: string }[]
  }
  aboutPage: {
    sections: { title: string; paragraphs: (string | { type: 'link'; pre: string; label: string; href: string; post: string })[] }[]
  }
  villaDetailPage: {
    sleeps: string
    viewRates: string
    orSendInquiry: string
    readProfile: (name: string) => string
    inquiryBody: string
  }
  contactPage: {
    eyebrow: string
    h1: string
    cards: {
      private: { eyebrow: string; body: string }
      press: { eyebrow: string; body: string }
      deals: { eyebrow: string; body: string }
      general: { eyebrow: string; body: string }
    }
    privateCta: string
    operatorEyebrow: string
    location: string
    aboutPre: string
    aboutLabel: string
    aboutPost: string
  }
  footerNote: string
  footerPillars: { name: string; href: string }[]
}
