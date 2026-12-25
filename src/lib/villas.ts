// Curated villa + suite collection. The descriptions are editorial.
//
// 🔴 PRICES — READ `src/lib/rate.ts` BEFORE ADDING ONE
// ----------------------------------------------------
// Never write a bare number here. `fromPerNight` is a `VerifiedRate`: an
// amount, its currency, the OFFICIAL URL it was read from, and the date it was
// read. All four or nothing, enforced by the type — a hand-written estimate
// does not compile. That is deliberate.
//
// Until 2026-07-26 all eight entries below carried invented four- and
// three-figure nightly rates, written in the launch commit (880fbf1) with no
// source. They rendered on every card and detail page AND were sent to Google
// as `priceRange` structured data. They are gone. No entry sets a rate today,
// because a 2026-07-26 check of all seven named properties found that none of
// them publishes a stable, citable "from €X/night" — see `rate.ts` for the
// evidence and for what does and does not count as a source.
//
// When a rate is unset the card and the detail page render the existing "on
// request" / private-enquiry branch, which is already translated into all 12
// locales. That branch is the correct answer, not a degraded one. Anything new
// lives behind the private enquiry until a rate is genuinely verified.
//
// Never invent a star rating either. Ratings come from real Google data via
// `src/data/properties.ts`, and are always rendered with their scope stated.
//
// Where a property has a bookable listing we deep-link through the redirect
// Worker (`go.laplandvibes.com`; fi -> Sembo, other locales -> Trip.com).

import { PROPERTY_SEARCH, type Lang } from './affiliate'
import type { VerifiedRate } from './rate'
import { overlayVilla } from './villaI18n'

export type VillaCategory = 'glass-roof' | 'log-estate' | 'designer-suite' | 'alpine-chalet' | 'lakeside-retreat'
export type VillaTier = 'signature' | 'private' | 'reserve'

export interface Villa {
  /**
   * Key into `VILLA_IMAGES` — the property's whole set of partner photographs,
   * so a card can offer a gallery and two surfaces can open on different
   * frames (Vesa 2026-09-20). Absent for a property with no partner page.
   */
  imageKey?: string
  slug: string
  name: string
  destination: string
  category: VillaCategory
  tier: VillaTier
  /** One-sentence editorial — what the place actually feels like, not a brochure line. */
  tagline: string
  /** Two short paragraphs for the card-detail / villa-page overview. */
  copy: [string, string]
  /** 5–8 specifics. No marketing adjectives — only things you can verify on arrival. */
  signature: string[]
  /**
   * Verified published nightly rate. Unset = the "on request" / enquiry
   * branch renders and no `priceRange` is emitted to structured data.
   * 🔴 Never a hand-written estimate. See `src/lib/rate.ts`.
   */
  fromPerNight?: VerifiedRate
  /**
   * 🔴 OPTIONAL SINCE 2026-08-02, and that is the point. Not every property
   * publishes a bedroom count — Lapland Hotels Saaga publishes "holiday
   * apartments accommodating 1 to 8 people" and nothing more, and its
   * apartments genuinely differ. A required field here forced a number to
   * exist, and the only way to satisfy it for such a property is to make one
   * up. Unset renders no bedroom chip and emits no `numberOfRooms`.
   */
  bedrooms?: number
  sleeps: number
  /** External lodging search URL via go.lv (already built in lib/affiliate). */
  bookingUrl?: string
  /** Treat as "private enquiry" — no public listing, route to /private-inquiry. */
  inquiryOnly?: boolean
  /** Local image path (1600×1066) — placeholder gradient until generated. */
  image?: string
  imageGradient: string
}

export const getVillas = (lang: Lang = 'en'): Villa[] => {
  // Every villa deep-links to its own property page. A city-level
  // HOTEL_SEARCH fallback used to live here; it existed only for the two
  // unnamed house-inventory entries removed 2026-08-02, and its absence is
  // now the guard: a villa with no property to link is not a villa.
  const PS = PROPERTY_SEARCH(lang)
  const _list: Villa[] = [
  {
    slug: 'kakslauttanen-glass-igloo-suite',
    name: 'Kakslauttanen Kelo-Glass Suite',
    destination: 'Saariselkä',
    category: 'glass-roof',
    tier: 'signature',
    tagline: 'A cabin built of kelo pine logs with a glass roof over the bedroom. It has its own sauna and fireplace.',
    copy: [
      'The Kelo-Glass Igloo is half log cabin and half glass igloo. In the bedroom you look up through a glass roof. The log side has a fireplace, a private sauna and a kitchenette. It takes up to six guests.',
      'Kakslauttanen is south of Saariselkä, and the nearest airport is Ivalo. The resort has a restaurant and a smoke sauna. Parking is free. Ask what the airport transfer costs before you book.',
    ],
    signature: [
      'Glass roof over the bedroom',
      'Private sauna in the cabin',
      'Fireplace and kitchenette',
      'Room for up to six guests',
      'Walls of kelo pine logs',
      'Free parking',
    ],
    bedrooms: 2,
    sleeps: 4,
    bookingUrl: PS.kakslauttanen,
    imageKey: 'kakslauttanen',
    image: '/images/villas/kakslauttanen-sembo-1.webp',
    imageGradient: 'linear-gradient(135deg, #0F1F3A 0%, #1A2F4F 45%, #0A1628 100%)',
  },
  {
    slug: 'arctic-treehouse-suite',
    name: 'Arctic TreeHouse Penthouse',
    destination: 'Rovaniemi',
    category: 'designer-suite',
    tier: 'signature',
    tagline: 'A spacious forest suite in Rovaniemi. It has its own sauna and a glazed terrace with a fireplace.',
    copy: [
      'The ArcticScene Executive Suite has a separate bedroom and living room. The bed is 180 cm wide, and extra beds take three more. The sauna has a view, and you can sit by the fireplace on the glazed terrace.',
      'You can walk to Santa Claus Village. Breakfast at Rakas restaurant is included, and you can borrow outdoor gear. Check-in is at 4 pm and check-out at 11 am.',
    ],
    signature: [
      'Separate bedroom and living room',
      'Private sauna and bath',
      'Glazed terrace with a fireplace',
      'Extra beds for three',
      'Breakfast at Rakas restaurant included',
      'Santa Claus Village within walking distance',
    ],
    bedrooms: 1,
    sleeps: 2,
    bookingUrl: PS.arcticTreeHouse,
    imageKey: 'arcticTreeHouse',
    image: '/images/villas/arcticTreeHouse-sembo-1.webp',
    imageGradient: 'linear-gradient(135deg, #2A1810 0%, #1A0F08 50%, #0F0805 100%)',
  },
  {
    slug: 'aurora-village-glass-cabin',
    name: 'Aurora Village Glass Cabin',
    destination: 'Inari',
    category: 'glass-roof',
    tier: 'private',
    tagline: 'A glass-roof cabin in Ivalo, about 15 minutes by car from the airport.',
    copy: [
      'The cabin is 28 square metres. It is planned for two but takes up to four. The glass roof is heated, so snow does not stay on it. There is a private bathroom with a shower, and blackout curtains.',
      'Breakfast is included all year. A three-course dinner is included from 1 September to 10 April. From December to March the age limit is 12. An app tells you when the aurora appears.',
    ],
    signature: [
      'Bed under a heated glass roof',
      '28 square metres, up to four guests',
      'Private bathroom with shower',
      'Blackout curtains',
      'Breakfast all year',
      'Saunas, hot tub and snowshoes for guests',
    ],
    bedrooms: 1,
    sleeps: 2,
    bookingUrl: PS.auroraVillage,
    imageKey: 'auroraVillage',
    image: '/images/villas/auroraVillage-sembo-1.webp',
    imageGradient: 'linear-gradient(135deg, #0E1B2E 0%, #1B2A45 50%, #0B1424 100%)',
  },
  {
    slug: 'levin-iglut-golden-crown',
    name: 'Levin Iglut Golden Crown',
    destination: 'Levi',
    category: 'glass-roof',
    tier: 'signature',
    tagline: 'Glass igloos on the slope of Utsuvaara, ten kilometres from Levi village.',
    copy: [
      'There are 27 glass igloos at 340 metres above sea level. Some look over the valley and some towards the forest. A Suite Igloo is 53 square metres and has its own jacuzzi on the terrace. It fits two adults and two children.',
      'You need a car or a ride to reach the slopes and the village restaurants. Breakfast is included, and the on-site restaurant is called Utsu. The igloos are open from late August to early April.',
    ],
    signature: [
      'View over the valley or the forest',
      'Ten kilometres to Levi village',
      'Utsu restaurant on site',
      'Jacuzzi on the terrace of the Suite Igloo',
      'Breakfast included',
      'Open from late August to early April',
    ],
    bedrooms: 1,
    sleeps: 2,
    bookingUrl: PS.levinIglut,
    imageKey: 'levinIglut',
    image: '/images/villas/levinIglut-sembo-4.webp',
    imageGradient: 'linear-gradient(135deg, #1F1A2E 0%, #2A2240 50%, #14101F 100%)',
  },
  {
    slug: 'wilderness-hotel-nellim-aurora-bubble',
    name: 'Nellim Aurora Bubble',
    destination: 'Inari',
    category: 'glass-roof',
    tier: 'private',
    tagline: 'A glass-roof cabin in Nellim village, near Lake Inari.',
    copy: [
      'In the Aurora Cabin the bed is under a glass roof that opens to the north. Heating keeps snow off the glass. There is a double bed, a sofa bed and a private bathroom with a shower.',
      'The winter season runs from late November to early April. The hotel arranges trips, and children can join from the age of four. Parking is free.',
    ],
    signature: [
      'Glass roof directly above the bed',
      'The roof opens to the north',
      'Double bed and sofa bed',
      'Private bathroom with shower',
      'Trips arranged by the hotel',
      'Free parking',
    ],
    bedrooms: 1,
    sleeps: 2,
    bookingUrl: PS.nellim,
    // 🔴 No photograph of the property exists in any free source: Wilderness
    // Hotel Nellim has no page on either booking partner, and of the 30 Nellim
    // files on Commons not one shows the hotel (church, cemetery, bridge, war
    // memorial — checked 20.9.2026). The card first showed the VILLAGE, which
    // Vesa rightly read as odd on a page of suites, then nothing at all. He
    // then asked for "jokin parempi kuva Inarista sitten": the aurora over
    // Lake Inari, which is the thing an Aurora Bubble is built to look at, and
    // captioned as the lake rather than the hotel.
    image: '/images/villas/nellim-inari-aurora.webp',
    imageGradient: 'linear-gradient(135deg, #1A2438 0%, #243153 50%, #101830 100%)',
  },
  {
    slug: 'star-arctic-suite',
    name: 'Star Arctic Skyview Suite',
    destination: 'Saariselkä',
    category: 'designer-suite',
    tier: 'signature',
    tagline: 'A two-floor suite on Kaunispää fell in Saariselkä. The bed is in the loft, next to a large window.',
    copy: [
      'The Scenic View Suite is 30 square metres. The loft has the bed and a window to the north. The lower floor has a sofa bed and a window to the south. It fits two adults and two children aged 11 or under. The stairs to the loft are steep.',
      "If you want your own sauna, look at the hotel's Sauna Suite or Aurora Sauna Suite. Husky and reindeer rides start from the hotel's Wilderness Center, about 15 minutes away by car.",
    ],
    signature: [
      'Loft window facing north',
      'Private balcony',
      '30 square metres on two floors',
      'Two adults and two children',
      'Lower-floor window facing south',
      'Steep stairs to the loft',
    ],
    bedrooms: 1,
    sleeps: 2,
    bookingUrl: PS.starArctic,
    imageKey: 'starArctic',
    image: '/images/villas/starArctic-sembo-1.webp',
    imageGradient: 'linear-gradient(135deg, #142235 0%, #1F3050 50%, #0C1626 100%)',
  },
  {
    slug: 'apukka-resort-aurora-cabin',
    name: 'Apukka Aurora Wagon',
    destination: 'Rovaniemi',
    category: 'lakeside-retreat',
    tier: 'private',
    tagline: 'A glass igloo at Apukka Resort in Rovaniemi, with a private bathroom and a heated glass roof.',
    copy: [
      'The Aurora Cabin is a glass igloo of 24 square metres. It has twin beds that can be put together and a pull-out sofa, and it takes up to four guests. Larger families can choose the Family model for six.',
      'The huskies and reindeer are on site, so you can join a trip without a car. There are saunas by the lake that you can book from early September to early April. The resort has its own restaurants.',
    ],
    signature: [
      'Heated glass roof',
      '24 square metres, up to four guests',
      'Private bathroom',
      'Full curtains',
      'Huskies and reindeer on site',
      'Lakeside sauna to book from autumn to spring',
    ],
    bedrooms: 1,
    sleeps: 2,
    bookingUrl: PS.apukka,
    imageKey: 'apukka',
    image: '/images/villas/apukka-sembo-1.webp',
    imageGradient: 'linear-gradient(135deg, #1A1828 0%, #251F38 50%, #110E1C 100%)',
  },
  {
    // Ylläs, added 2026-08-02 (Vesa: "THERE IS VILLAS"). 🔴 EVERY LINE BELOW
    // COMES FROM THE PROPERTY'S OWN PUBLISHED PAGES (laplandhotels.com,
    // read 2026-08-02) OR FROM THE VERIFIED GOOGLE RECORD — nothing here is
    // inferred. Notably absent: a bedroom count and a named room type,
    // because the hotel publishes neither. It publishes "holiday apartments
    // accommodating 1 to 8 people", so that is exactly what this says.
    slug: 'lapland-hotels-saaga-apartment',
    name: 'Saaga Holiday Apartment',
    destination: 'Ylläs',
    category: 'alpine-chalet',
    tier: 'private',
    tagline: 'Your own apartment in Ylläsjärvi, 300 metres from the gondola lift.',
    copy: [
      'Lapland Hotels Saaga rents apartments for one to eight people. They are on the hotel grounds or about 300 metres away. The apartments have their own sauna, and the southern slopes of Ylläs are next door.',
      'Breakfast, bed linen and final cleaning are included. You pay separately for the hotel spa. In early summer and late autumn only the apartments are open, and the spa and restaurants are closed.',
    ],
    signature: [
      'Gondola lift 300 metres away',
      'Apartments for 1–8 people',
      'Private sauna',
      'Hotel spa for an extra charge',
      'The ski bus stops at the hotel',
      'Three restaurants in the hotel',
    ],
    // 🔴 No `bedrooms`: the hotel publishes a guest range, not a room count,
    // and its apartments differ. `sleeps: 8` is the published upper bound.
    sleeps: 8,
    bookingUrl: PS.laplandHotelsSaaga,
    imageKey: 'laplandHotelsSaaga',
    image: '/images/villas/laplandHotelsSaaga-sembo-1.webp',
    imageGradient: 'linear-gradient(135deg, #12212E 0%, #1D3242 50%, #0C1720 100%)',
  },
  ]
  return _list.map((v) => overlayVilla(v, lang))
}

// Backward-compat default export (EN). Components that need locale-aware
// URLs should call getVillas(lang) directly.
export const VILLAS: Villa[] = getVillas('en')

export const villaBySlug = (slug: string, lang: Lang = 'en') =>
  getVillas(lang).find((v) => v.slug === slug)

export const villasByDestination = (destination: string, lang: Lang = 'en') =>
  getVillas(lang).filter((v) => v.destination.toLowerCase() === destination.toLowerCase())

export const villasByCategory = (category: VillaCategory, lang: Lang = 'en') =>
  getVillas(lang).filter((v) => v.category === category)

export const signatureVillas = (lang: Lang = 'en') =>
  getVillas(lang).filter((v) => v.tier === 'signature').slice(0, 4)
