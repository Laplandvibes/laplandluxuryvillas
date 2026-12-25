/**
 * Kahdeksan huvilaa ja sviittiä. Jokainen tieto on hotellin omalta sivulta (luettu 12/2026, lähteet kansiossa tekstit-luxuryvillas-20261226).
 * Hintaa ei kerrota, koska hotellit eivät julkaise pysyvää alkaen-hintaa. Uusi huvila tarvitsee oikean majoituspaikan ja sen varaussivun
 * (src/data/properties.ts), tekstit 12 kielellä (content.<kieli>.ts) ja otsikot (locales/seo).
 */
import { PROPERTY_SEARCH, type Lang } from './affiliate'
import { overlayVilla } from './villaI18n'

export type VillaCategory = 'glass-roof' | 'designer-suite' | 'alpine-chalet' | 'lakeside-retreat'

export interface Villa {
  slug: string
  name: string
  destination: string
  category: VillaCategory
  /** Näytetään etusivulla, kun kävijä ei ole valinnut mitään. */
  etusivulla?: true
  tagline: string
  copy: [string, string]
  /** Kuusi asiaa, jotka vieras voi todeta paikan päällä. */
  signature: string[]
  /** Enimmäismäärä hotellin omalta sivulta, lisävuoteet mukana. Makuuhuoneita ei kerrota, koska hotellit eivät julkaise niitä. */
  sleeps: number
  bookingUrl?: string
  /** Avain hotellin kuviin (src/data/villaImages.ts). */
  imageKey?: string
  image?: string
}

export const getVillas = (lang: Lang = 'en'): Villa[] => {
  const PS = PROPERTY_SEARCH(lang)
  const _list: Villa[] = [
  {
    slug: 'kakslauttanen-glass-igloo-suite',
    name: 'Kakslauttanen Kelo-Glass Igloo',
    destination: 'Saariselkä',
    category: 'glass-roof',
    etusivulla: true,
    tagline: "A cabin built of kelo pine logs with a glass roof over the bedroom. It has its own sauna and fireplace.",
    copy: [
      "The Kelo-Glass Igloo is half log cabin and half glass igloo. In the bedroom you look up through a glass roof. The log side has a fireplace, a private sauna and a kitchenette. It takes up to six guests.",
      "Kakslauttanen is south of Saariselkä, and the nearest airport is Ivalo. The resort has a restaurant and a smoke sauna. Parking is free. Ask what the airport transfer costs before you book.",
    ],
    signature: [
      "Glass roof over the bedroom",
      "Private sauna in the cabin",
      "Fireplace and kitchenette",
      "Room for up to six guests",
      "Walls of kelo pine logs",
      "Free parking",
    ],
    sleeps: 6,
    bookingUrl: PS.kakslauttanen,
    imageKey: 'kakslauttanen',
    image: '/images/villas/kakslauttanen-sembo-4.webp',
  },
  {
    slug: 'arctic-treehouse-suite',
    name: 'ArcticScene Executive Suite',
    destination: 'Rovaniemi',
    category: 'designer-suite',
    etusivulla: true,
    tagline: "A spacious forest suite in Rovaniemi. It has its own sauna and a glazed terrace with a fireplace.",
    copy: [
      "The ArcticScene Executive Suite has a separate bedroom and living room. The bed is 180 cm wide, and extra beds take three more. The sauna has a view, and you can sit by the fireplace on the glazed terrace.",
      "You can walk to Santa Claus Village. Breakfast at Rakas restaurant is included, and you can borrow outdoor gear. Check-in is at 4 pm and check-out at 11 am.",
    ],
    signature: [
      "Separate bedroom and living room",
      "Private sauna and bath",
      "Glazed terrace with a fireplace",
      "Extra beds for three",
      "Breakfast at Rakas restaurant included",
      "Santa Claus Village within walking distance",
    ],
    sleeps: 5,
    bookingUrl: PS.arcticTreeHouse,
    imageKey: 'arcticTreeHouse',
    image: '/images/villas/arcticTreeHouse-sembo-1.webp',
  },
  {
    slug: 'aurora-village-glass-cabin',
    name: 'Aurora Village Glass Cabin',
    destination: 'Inari',
    category: 'glass-roof',
    tagline: "A glass-roof cabin in Ivalo, about 15 minutes by car from the airport.",
    copy: [
      "The cabin is 28 square metres. It is planned for two but takes up to four. The glass roof is heated, so snow does not stay on it. There is a private bathroom with a shower, and blackout curtains.",
      "Breakfast is included all year. A three-course dinner is included from 1 September to 10 April. From December to March the age limit is 12. An app tells you when the aurora appears.",
    ],
    signature: [
      "Bed under a heated glass roof",
      "28 square metres, up to four guests",
      "Private bathroom with shower",
      "Blackout curtains",
      "Breakfast all year",
      "Saunas, hot tub and snowshoes for guests",
    ],
    sleeps: 4,
    bookingUrl: PS.auroraVillage,
    imageKey: 'auroraVillage',
    image: '/images/villas/auroraVillage-sembo-1.webp',
  },
  {
    slug: 'levin-iglut-golden-crown',
    name: 'Levin Iglut Golden Crown',
    destination: 'Levi',
    category: 'glass-roof',
    etusivulla: true,
    tagline: "Glass igloos on the slope of Utsuvaara, ten kilometres from Levi village.",
    copy: [
      "There are 27 glass igloos at 340 metres above sea level. Some look over the valley and some towards the forest. A Suite Igloo is 53 square metres and has its own jacuzzi on the terrace. It fits two adults and two children.",
      "You need a car or a ride to reach the slopes and the village restaurants. Breakfast is included, and the on-site restaurant is called Utsu. The igloos are open from late August to early April.",
    ],
    signature: [
      "View over the valley or the forest",
      "Ten kilometres to Levi village",
      "Utsu restaurant on site",
      "Jacuzzi on the terrace of the Suite Igloo",
      "Breakfast included",
      "Open from late August to early April",
    ],
    sleeps: 4,
    bookingUrl: PS.levinIglut,
    imageKey: 'levinIglut',
    image: '/images/villas/levinIglut-sembo-1.webp',
  },
  {
    slug: 'wilderness-hotel-nellim-aurora-bubble',
    name: 'Nellim Aurora Cabin',
    destination: 'Inari',
    category: 'glass-roof',
    tagline: "A glass-roof cabin in Nellim village, near Lake Inari.",
    copy: [
      "In the Aurora Cabin the bed is under a glass roof that opens to the north. Heating keeps snow off the glass. There is a double bed, a sofa bed and a private bathroom with a shower.",
      "The winter season runs from late November to early April. The hotel arranges trips, and children can join from the age of four. Parking is free.",
    ],
    signature: [
      "Glass roof directly above the bed",
      "The roof opens to the north",
      "Double bed and sofa bed",
      "Private bathroom with shower",
      "Trips arranged by the hotel",
      "Free parking",
    ],
    sleeps: 4,
    bookingUrl: PS.nellim,
    // Hotellista ei ole vapaata eikä kumppanin kuvaa. Kortissa on revontulet Inarijärven yllä, ja kortti sanoo sen (photo.nellimLake).
    image: '/images/villas/nellim-inari-aurora.webp',
  },
  {
    slug: 'star-arctic-suite',
    name: 'Star Arctic Scenic View Suite',
    destination: 'Saariselkä',
    category: 'designer-suite',
    etusivulla: true,
    tagline: "A two-floor suite on Kaunispää fell in Saariselkä. The bed is in the loft, next to a large window.",
    copy: [
      "The Scenic View Suite is 30 square metres. The loft has the bed and a window to the north. The lower floor has a sofa bed and a window to the south. It fits two adults and two children aged 11 or under. The stairs to the loft are steep.",
      "If you want your own sauna, look at the hotel's Sauna Suite or Aurora Sauna Suite. Husky and reindeer rides start from the hotel's Wilderness Center, about 15 minutes away by car.",
    ],
    signature: [
      "Loft window facing north",
      "Private balcony",
      "30 square metres on two floors",
      "Two adults and two children",
      "Lower-floor window facing south",
      "Steep stairs to the loft",
    ],
    sleeps: 4,
    bookingUrl: PS.starArctic,
    imageKey: 'starArctic',
    image: '/images/villas/starArctic-sembo-1.webp',
  },
  {
    slug: 'apukka-resort-aurora-cabin',
    name: 'Apukka Aurora Cabin',
    destination: 'Rovaniemi',
    category: 'lakeside-retreat',
    tagline: "A glass igloo at Apukka Resort in Rovaniemi, with a private bathroom and a heated glass roof.",
    copy: [
      "The Aurora Cabin is a glass igloo of 24 square metres. It has twin beds that can be put together and a pull-out sofa, and it takes up to four guests. Larger families can choose the Family model for six.",
      "The huskies and reindeer are on site, so you can join a trip without a car. There are saunas by the lake that you can book from early September to early April. The resort has its own restaurants.",
    ],
    signature: [
      "Heated glass roof",
      "24 square metres, up to four guests",
      "Private bathroom",
      "Full curtains",
      "Huskies and reindeer on site",
      "Lakeside sauna to book from autumn to spring",
    ],
    sleeps: 4,
    bookingUrl: PS.apukka,
    imageKey: 'apukka',
    image: '/images/villas/apukka-sembo-2.webp',
  },
  {
    slug: 'lapland-hotels-saaga-apartment',
    name: 'Saaga Holiday Apartment',
    destination: 'Ylläs',
    category: 'alpine-chalet',
    tagline: "Your own apartment in Ylläsjärvi, 300 metres from the gondola lift.",
    copy: [
      "Lapland Hotels Saaga rents apartments for one to eight people. They are on the hotel grounds or about 300 metres away. The apartments have their own sauna, and the southern slopes of Ylläs are next door.",
      "Breakfast, bed linen and final cleaning are included. You pay separately for the hotel spa. In early summer and late autumn only the apartments are open, and the spa and restaurants are closed.",
    ],
    signature: [
      "Gondola lift 300 metres away",
      "Apartments for 1–8 people",
      "Private sauna",
      "Hotel spa for an extra charge",
      "The ski bus stops at the hotel",
      "Three restaurants in the hotel",
    ],
    // Hotelli ilmoittaa huoneistoja yhdestä kahdeksaan hengelle, joten 8 on yläraja.
    sleeps: 8,
    bookingUrl: PS.laplandHotelsSaaga,
    imageKey: 'laplandHotelsSaaga',
    image: '/images/villas/laplandHotelsSaaga-sembo-2.webp',
  },
  ]
  return _list.map((v) => overlayVilla(v, lang))
}

/** Englanninkielinen luettelo määrien laskemiseen (copyCounts.ts). */
export const VILLAS: Villa[] = getVillas('en')

export const villaBySlug = (slug: string, lang: Lang = 'en') =>
  getVillas(lang).find((v) => v.slug === slug)

export const villasByDestination = (destination: string, lang: Lang = 'en') =>
  getVillas(lang).filter((v) => v.destination.toLowerCase() === destination.toLowerCase())

export const signatureVillas = (lang: Lang = 'en') =>
  getVillas(lang).filter((v) => v.etusivulla).slice(0, 4)
