import { Snowflake } from 'lucide-react';
import type { AdCopy, AdSpec } from '../../shared/ads/AdUnit';

// Arctic House Prestige (Levi). Paid partner placement 2026-12-17, part of the 890 € + VAT
// partner package (article + three ad placements until 31.10.2027).
// Copy, link and photo are from the approved partner package (ARTICLE-MASTER.md v6 and
// MAINOKSET.md v2). The gold/black logo and dark band are the partner's own brand assets;
// English copy is the fallback on the other locales until native translations are approved.
const UTM = 'utm_source=laplandvibes&utm_medium=display&utm_campaign=lv-partner-2027';

const FI: AdCopy = {
  eyebrow: 'Arctic House Prestige',
  headline: 'Huvila Levillä? Prestige tuo oman isännän koko lomaksi',
  sub: 'Sama isäntä on vastassa lentoasemalla, vetää retket ja kuvaa matkan, jos haluatte. Ohjelma suunnitellaan teidän toiveidenne mukaan.',
  trust: ['Oma isäntä ja auto', 'Sertifioidut oppaat', 'Isäntä myös valokuvaaja'],
  cta: 'Tutustu Prestigeen',
  poweredBy: 'Arctic House Prestige',
  imageAlt: 'Hirsimökki lumisessa metsässä ilmasta kuvattuna. Kuva: Sami Laitinen / Filved Agency',
};

const EN: AdCopy = {
  eyebrow: 'Arctic House Prestige',
  headline: 'Staying in a villa in Levi? Prestige gives you your own host',
  sub: 'The same host meets you at the airport, guides your excursions and photographs your trip if you wish. The programme is planned around you.',
  trust: ['Your own host and car', 'Certified guides', 'Your host is also a photographer'],
  cta: 'Explore Prestige',
  poweredBy: 'Arctic House Prestige',
  imageAlt: 'The log cabin in snow-covered forest, seen from the air. Photo: Sami Laitinen / Filved Agency',
};

export type ArcticHouseAdSpec = AdSpec & {
  photoCredit?: { fi: string; en: string };
};

const arctichousePrestige: ArcticHouseAdSpec = {
  key: 'arctichouse_prestige',
  brand: 'Arctic House Prestige',
  logo: '/images/partners/arctic-house-safaris.png',
  logoDark: '/images/partners/arctic-house-safaris-gold.png',
  image: '/images/partners/arctic-house-safaris-llv.webp',
  linkFor: () => `https://www.arctichousesafaris.com/prestige/hosting?${UTM}&utm_content=llv-levi`,
  accent: '#A67C52',
  accentDark: '#7A5730',
  icon: Snowflake,
  band: {
    bg: '#1A1A1A',
    logo: '/images/partners/arctic-house-safaris-gold.png',
    logoWidth: 1526,
    logoHeight: 925,
    headline: '#E9DAB9',
  },
  photoCredit: {
    fi: 'Kuva: Sami Laitinen / Filved Agency',
    en: 'Photo: Sami Laitinen / Filved Agency',
  },
  copy: {
    fi: FI,
    en: EN,
    de: EN,
    ja: EN,
    es: EN,
    'pt-BR': EN,
    'zh-CN': EN,
    ko: EN,
    fr: EN,
    it: EN,
    nl: EN,
    sv: EN,
  },
};

export default arctichousePrestige;
