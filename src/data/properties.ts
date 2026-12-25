import type { Lang } from '../i18n/useLang'

/** Majoituspaikat huviloiden takana ja niiden sivut varauspalveluissa. Tunnukset avattu yksi kerrallaan 1.–2.8.2026. */
export type Property = {
  /** Majoituspaikan oikea nimi, ei huoneen nimi. */
  name: string
  /** Paikkakunta varahakuun, kun kumppanilla ei ole hotellin omaa sivua. Hotellin nimi ei käy tähän, koska haku ei tunnista sitä. */
  city: string
  /** Sembo suomeksi: [hotelli, alue]. Puuttuu, kun kumppanilla ei ole hotellin sivua: silloin napissa lukee "Katso vaihtoehdot". */
  sembo?: readonly [hotelCode: string, polygonId: string]
  /** Trip.com muilla kielillä: [kaupunki, hotelli]. Sama sääntö. */
  trip?: readonly [cityId: string, hotelId: string]
}

export const PROPERTIES = {
  kakslauttanen: { name: 'Kakslauttanen Arctic Resort', city: 'Saariselkä, Finland', sembo: ['1679682', '360014'], trip: ['56309', '8669535'] },
  arcticTreeHouse: { name: 'Arctic TreeHouse Hotel', city: 'Rovaniemi, Finland', sembo: ['922953', '360732'], trip: ['1794', '10035619'] },
  auroraVillage: { name: 'Aurora Village Ivalo', city: 'Ivalo, Finland', sembo: ['422560', '360477'] },
  levinIglut: { name: 'Levin Iglut', city: 'Levi, Finland', sembo: ['2512109', '360006'], trip: ['38182', '9528161'] },
  nellim: { name: 'Wilderness Hotel Nellim', city: 'Inari, Finland' },
  starArctic: { name: 'Star Arctic Hotel', city: 'Saariselkä, Finland', sembo: ['1595634', '360532'], trip: ['10196', '7402448'] },
  apukka: { name: 'Apukka Resort', city: 'Rovaniemi, Finland', sembo: ['656849', '360462'], trip: ['1794', '9940210'] },
  laplandHotelsSaaga: { name: 'Lapland Hotels Saaga', city: 'Ylläs, Finland', sembo: ['1741117', '360476'] },
} as const satisfies Record<string, Property>

export type PropertyKey = keyof typeof PROPERTIES

/** Jokaisella huvilalla on rivi tässä. */
const VILLA_PROPERTY: Record<string, PropertyKey> = {
  'kakslauttanen-glass-igloo-suite': 'kakslauttanen',
  'arctic-treehouse-suite': 'arcticTreeHouse',
  'aurora-village-glass-cabin': 'auroraVillage',
  'levin-iglut-golden-crown': 'levinIglut',
  'wilderness-hotel-nellim-aurora-bubble': 'nellim',
  'star-arctic-suite': 'starArctic',
  'apukka-resort-aurora-cabin': 'apukka',
  'lapland-hotels-saaga-apartment': 'laplandHotelsSaaga',
}

export function propertyForVilla(slug: string): Property | null {
  const key = VILLA_PROPERTY[slug]
  return key ? PROPERTIES[key] : null
}

/** Viekö varausnappi juuri tämän hotellin sivulle lukijan kielellä. Jos ei, napissa lukee "Katso vaihtoehdot" eikä "Katso hinnat". */
export function ctaPromisesProperty(property: Property | null | undefined, lang: Lang): boolean {
  return Boolean(lang === 'fi' ? property?.sembo : property?.trip)
}
