import type { Lang } from './affiliate'
import { overlayDestination } from './villaI18n'
import { seasonal } from './season'

export interface Destination {
  slug: string
  name: string
  /** Editorial framing — the angle for our high-end audience, not a tourist board line. */
  position: string
  /** 2 paragraphs — what makes this destination land for a luxury guest. */
  copy: [string, string]
  /** 4 highlights, each one a specific verifiable thing. */
  highlights: string[]
  /** Nearest airport with private-charter capability. */
  arrival: string
  /**
   * What the aurora is actually like HERE — horizon, light pollution, the shape
   * of the sky. Never a frequency number.
   *
   * 🔴 Until 2026-08-01 every entry ended in an invented statistic ("~200 /
   * ~220 / ~150 / ~180 clear-sky aurora nights per season"), written at launch
   * with no source and translated into eleven more languages. The phrasing also
   * conflated two different things: how often the aurora is ACTIVE, which the
   * Finnish Meteorological Institute does publish, and how often the sky is
   * CLEAR, which it does not publish per village.
   *
   * The frequency claim now comes from `shared/destinations/facts.ts`, which
   * quotes FMI's own scale for its own reference points and places each
   * destination in the band its latitude sits in. This field says the part that
   * is genuinely local and checkable.
   */
  auroraNote: string
  /** Image placeholder gradient (fallback when image unavailable). */
  imageGradient: string
  /** Local 4:5 portrait WebP. */
  /** Resolved for the visitor's season at call time (see `seasonal`). */
  image?: string
  /**
   * Real photographs per season (Vesa 19.9.2026: "niihin varmaan löytyisi aidot
   * tunnelmalliset kuvat?"). Winter 1 Oct to 30 Apr, summer 1 May to 30 Sep.
   * Receipts in src/data/photoCredits.ts; the AI renders they replace are
   * archived under _reissu-2026-07/_ai-originals-backup/.
   */
  imageWinter?: string
  imageSummer?: string
}

export const DESTINATIONS: Destination[] = [
  {
    slug: 'saariselka',
    name: 'Saariselkä',
    position: 'A small fell village next to Urho Kekkonen National Park. The airport is in Ivalo.',
    copy: [
      'From Saariselkä you can walk or ski straight into Urho Kekkonen National Park. There are several glass-roof places to stay. Star Arctic Hotel is up on Kaunispää fell and Kakslauttanen is south of the village.',
      'The village is small and you can get around on foot. Ivalo airport is 25 kilometres away, about half an hour by car. If you stay outside the village, book a transfer or rent a car.',
    ],
    highlights: [
      'Glass-roof log cabins at Kakslauttanen',
      'Star Arctic Hotel on Kaunispää fell',
      'Urho Kekkonen National Park starts at the edge of the village',
      'Ivalo airport half an hour away by car',
    ],
    arrival: 'Ivalo airport (IVL) is 25 kilometres away. The drive takes about half an hour.',
    auroraNote: 'At the latitude of Sodankylä the aurora shows on average every second dark and clear night. From the top of a fell you see far to the north. Walk away from the village lights and you will see more.',
    imageGradient: 'linear-gradient(135deg, #0F1F3A 0%, #1A2F4F 50%, #0A1628 100%)',
    imageWinter: '/images/destinations/saariselka-winter.webp',
    imageSummer: '/images/destinations/saariselka-summer.webp',
  },
  {
    slug: 'inari',
    name: 'Inari',
    position: 'Our northernmost destination, with Lake Inari, Sámi culture and a dark winter sky.',
    copy: [
      'Inari village is on the shore of Lake Inari. The lake has more than 3,000 islands. Inari is also the centre of Sámi culture in Finland, and the Siida museum is a good place to learn about it.',
      'The places on our list are outside Inari village. Aurora Village is in Ivalo and Wilderness Hotel Nellim is in the village of Nellim. Distances are long, so you need a car or a transfer booked in advance.',
    ],
    highlights: [
      'Aurora Village glass-roof cabins in Ivalo',
      'Wilderness Hotel Nellim in Nellim village',
      'Siida, the Sámi museum, and its open-air museum',
      'Lake Inari, over 3,000 islands and summer cruises',
    ],
    arrival: 'Ivalo airport (IVL) is 50 kilometres from Inari village. The drive takes about 45 minutes.',
    auroraNote: 'The further north you go, the more often the aurora shows. Inari lies between Sodankylä and Utsjoki. Out on the lake ice you see a wide sky without trees, but ask first if the ice is safe.',
    imageGradient: 'linear-gradient(135deg, #0E1B2E 0%, #1B2A45 50%, #0B1424 100%)',
    imageWinter: '/images/destinations/inari-winter.webp',
    imageSummer: '/images/destinations/inari-summer.webp',
  },
  {
    slug: 'rovaniemi',
    name: 'Rovaniemi',
    position: 'The capital of Lapland and easy to fly to. Suites and glass igloos in the forest outside the city.',
    copy: [
      'There are daily flights to Rovaniemi from Helsinki and direct flights from many European cities. The airport is about ten kilometres from the centre. By taxi or car it takes 10 to 15 minutes.',
      'Arctic TreeHouse Hotel is within walking distance of Santa Claus Village. At Apukka Resort the huskies and reindeer are on site. Rovaniemi suits families and short trips.',
    ],
    highlights: [
      'Arctic TreeHouse Hotel near Santa Claus Village',
      'Glass igloos at Apukka Resort',
      'Airport 10 to 15 minutes from the centre',
    ],
    arrival: 'Rovaniemi airport (RVN) is about ten kilometres from the centre. The drive takes 10 to 15 minutes.',
    auroraNote: 'Rovaniemi is our southernmost destination, so the aurora shows less often than in Inari. The city lights also get in the way. Stay out in the forest or join a guided trip in the evening.',
    imageGradient: 'linear-gradient(135deg, #1A1A28 0%, #25243C 50%, #10101C 100%)',
    imageWinter: '/images/destinations/rovaniemi-winter.webp',
    imageSummer: '/images/destinations/rovaniemi-summer.webp',
  },
  {
    slug: 'levi',
    name: 'Levi',
    position: 'A ski resort where the slopes, restaurants and hotels are all in one village. The glass igloos are outside the village.',
    copy: [
      'In Levi you can leave the car parked, because the slopes, shops and restaurants are within walking distance of each other. The ski season starts in October and lasts until early May. There are about 230 kilometres of cross-country tracks.',
      'Our list has Levin Iglut, ten kilometres from the village on the slope of Utsuvaara. Choose it if you want quiet and a dark sky. If you want to ski from the door, stay in the village.',
    ],
    highlights: [
      'Levin Iglut on the slope of Utsuvaara',
      'Slopes right beside the village',
      'About 230 kilometres of tracks, 28 of them lit',
      'Kittilä airport 15 kilometres away',
    ],
    arrival: 'Kittilä airport (KTT) is 15 kilometres away. The drive takes about 20 minutes.',
    auroraNote: 'The lights of the village and the slopes get in the way of the aurora. Go a few kilometres out in the evening or stay outside the village. At the latitude of Sodankylä the aurora shows on average every second dark and clear night.',
    imageGradient: 'linear-gradient(135deg, #1F1A2E 0%, #2A2240 50%, #14101F 100%)',
    imageWinter: '/images/destinations/levi-winter.webp',
    imageSummer: '/images/destinations/levi-summer.webp',
  },
  {
    slug: 'yllas',
    name: 'Ylläs',
    position: 'Two small villages on opposite sides of the fell, next to Pallas-Yllästunturi National Park.',
    copy: [
      'Ylläs has more than 60 slopes. The longest are over three kilometres, and according to Ylläs they are the longest in Finland. Äkäslompolo is on one side of the fell and Ylläsjärvi on the other. Choose your village first.',
      'There are about 300 kilometres of tracks, more than 30 of them lit. The apartment on our list is in Ylläsjärvi, close to the gondola lift. It suits you if you want to cook for yourself and get to the slopes quickly.',
    ],
    highlights: [
      'Pallas-Yllästunturi National Park beside the fell',
      'Äkäslompolo and Ylläsjärvi, villages on opposite sides of the fell',
      'Over 60 slopes, the longest more than three kilometres',
      'About 300 kilometres of tracks, over 30 of them lit',
    ],
    arrival: 'Ylläsjärvi is 35 kilometres from Kittilä airport (KTT) and Äkäslompolo 50 kilometres. The drive to Äkäslompolo takes about 50 minutes.',
    auroraNote: 'The villages are small, so darkness is never far away. Walk out along a track or to the lakeshore when the sky is clear. At the latitude of Sodankylä the aurora shows on average every second dark and clear night.',
    imageGradient: 'linear-gradient(135deg, #1A2A1F 0%, #243A2E 50%, #0F1A14 100%)',
    imageWinter: '/images/destinations/yllas-winter.webp',
    imageSummer: '/images/destinations/yllas-summer.webp',
  },
]

/**
 * object-position for a destination photo whose subject is off-centre. The CC BY-SA
 * files are whole photographs, never cropped (26.9.2026: a crop is an adapted work),
 * so the card frames them with object-cover. Saariselkä's reindeer stands at 43-73 %
 * of the width (the old square crop was 1433-4766 of 5000 px); 67 % puts it in the
 * middle of the 4:5 home card and the phone hero (measured in a 390 px render 26.9.:
 * 86 %, the old crop's own offset, pushed the head to the left edge).
 *
 * 🔴 Keys are normalised at load: scripts/version-images.mjs stamps ?v= on every
 * '/images/…webp' string in the bundle, map keys included (the photoCredits.ts trap).
 */
const IMAGE_POSITION: Record<string, string> = Object.fromEntries(
  Object.entries({
    '/images/destinations/saariselka-summer.webp': '67% 50%',
    // Luosujärvi + Ylläs (Commons, uncropped 3:2): keep the fell top in a square card.
    '/images/destinations/yllas-summer.webp': '50% 40%',
  }).map(([k, v]) => [k.split('?')[0], v]),
)
export const imagePosition = (src?: string): string | undefined =>
  src ? IMAGE_POSITION[src.split('?')[0]] : undefined

export const getDestinations = (lang: Lang = 'en'): Destination[] =>
  DESTINATIONS.map((d) => overlayDestination({ ...d, image: seasonal(d.imageWinter, d.imageSummer) }, lang))
export const destinationBySlug = (slug: string, lang: Lang = 'en') => getDestinations(lang).find((d) => d.slug === slug)
