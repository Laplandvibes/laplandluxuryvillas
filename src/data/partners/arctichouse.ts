import { Snowflake } from 'lucide-react';
import type { AdCopy, AdLang as AdCopyLang, AdSpec } from '../../shared/ads/AdUnit';

// Arctic House Prestige (Levi). Paid partner placement 2026-12-17, part of the 890 € + VAT
// partner package (article + three ad placements until 31.10.2027).
// Copy, link and photo are from the approved partner package (ARTICLE-MASTER.md v6 and
// MAINOKSET.md v2). The gold/black logo and dark band are the partner's own brand assets.
// All 12 locales have their own copy.
const UTM = 'utm_source=laplandvibes&utm_medium=display&utm_campaign=lv-partner-2027';

const FI: AdCopy = {
  eyebrow: 'Arctic House Prestige',
  headline: 'Huvila Levillä? Prestige tuo oman isännän koko lomaksi',
  sub: 'Sama isäntä on vastassa lentoasemalla, vetää retket ja kuvaa matkan, jos haluatte. Ohjelma suunnitellaan teidän toiveidenne mukaan.',
  trust: ['Oma isäntä ja auto', 'Sertifioidut oppaat', 'Isäntä myös valokuvaaja', 'Koko loma hoidettuna'],
  cta: 'Tutustu Prestigeen',
  readMore: 'Lue artikkeli',
  poweredBy: 'Arctic House Prestige',
  imageAlt: 'Hirsimökki lumisessa metsässä ilmasta kuvattuna. Kuva: Sami Laitinen / Filved Agency',
};

const EN: AdCopy = {
  eyebrow: 'Arctic House Prestige',
  headline: 'Staying in a villa in Levi? Prestige gives you your own host',
  sub: 'The same host meets you at the airport, guides your excursions and photographs your trip if you wish. The programme is planned around you.',
  trust: ['Your own host and car', 'Certified guides', 'Host also photographs', 'Whole stay handled'],
  cta: 'Explore Prestige',
  readMore: 'Read the article',
  poweredBy: 'Arctic House Prestige',
  imageAlt: 'The log cabin in snow-covered forest, seen from the air. Photo: Sami Laitinen / Filved Agency',
};

const DE: AdCopy = {
  eyebrow: 'Arctic House Prestige',
  headline: 'Eine Villa in Levi? Prestige bringt Ihren eigenen Gastgeber mit',
  sub: 'Derselbe Gastgeber empfängt Sie am Flughafen, leitet Ihre Ausflüge und fotografiert auf Wunsch Ihre Reise. Das Programm wird ganz nach Ihnen geplant.',
  trust: ['Gastgeber mit Auto', 'Zertifizierte Guides', 'Auch Ihr Fotograf', 'Rundum betreut'],
  cta: 'Prestige entdecken',
  readMore: 'Artikel lesen',
  poweredBy: 'Arctic House Prestige',
  imageAlt: 'Das Blockhaus im verschneiten Wald aus der Luft. Foto: Sami Laitinen / Filved Agency',
};

const JA: AdCopy = {
  eyebrow: 'Arctic House Prestige',
  headline: 'レヴィのヴィラに滞在？Prestigeなら専任ホストが付きます',
  sub: '同じホストが空港でお迎えし、ツアーを案内し、ご希望があれば旅の写真も撮影します。プログラムはご要望に合わせて組みます。',
  trust: ['専任ホストと専用車', '認定ガイド', 'ホストが写真も撮影', '滞在をまるごと手配'],
  cta: 'Prestigeを見る',
  readMore: '記事を読む',
  poweredBy: 'Arctic House Prestige',
  imageAlt: '雪の森に建つログキャビンを空から撮影。写真：Sami Laitinen / Filved Agency',
};

const ES: AdCopy = {
  eyebrow: 'Arctic House Prestige',
  headline: '¿Se aloja en una villa en Levi? Prestige le pone su propio anfitrión',
  sub: 'El mismo anfitrión le recibe en el aeropuerto, guía sus excursiones y, si quiere, fotografía el viaje. El programa se planifica a su medida.',
  trust: ['Anfitrión y coche', 'Guías certificados', 'Anfitrión y fotógrafo', 'Estancia resuelta'],
  cta: 'Descubrir Prestige',
  readMore: 'Leer el artículo',
  poweredBy: 'Arctic House Prestige',
  imageAlt: 'La cabaña de troncos en el bosque nevado, vista desde el aire. Foto: Sami Laitinen / Filved Agency',
};

const PT_BR: AdCopy = {
  eyebrow: 'Arctic House Prestige',
  headline: 'Vai ficar em uma villa em Levi? A Prestige traz o seu anfitrião',
  sub: 'O mesmo anfitrião recebe você no aeroporto, guia os passeios e, se quiser, fotografa a viagem. A programação é planejada em torno de você.',
  trust: ['Anfitrião e carro', 'Guias certificados', 'Anfitrião fotógrafo', 'Estadia resolvida'],
  cta: 'Conhecer a Prestige',
  readMore: 'Ler o artigo',
  poweredBy: 'Arctic House Prestige',
  imageAlt: 'A cabana de toras na floresta nevada, vista do ar. Foto: Sami Laitinen / Filved Agency',
};

const ZH_CN: AdCopy = {
  eyebrow: 'Arctic House Prestige',
  headline: '住在莱维的别墅？Prestige 为您安排专属管家',
  sub: '同一位管家到机场迎接您，带领各项出行活动。如您愿意，管家还会为旅程拍照。行程完全围绕您的需求安排。',
  trust: ['专属管家与座驾', '持证向导', '管家兼任摄影师', '全程安排妥当'],
  cta: '了解 Prestige',
  readMore: '阅读文章',
  poweredBy: 'Arctic House Prestige',
  imageAlt: '从空中俯瞰雪林中的原木屋。图片：Sami Laitinen / Filved Agency',
};

const KO: AdCopy = {
  eyebrow: 'Arctic House Prestige',
  headline: '레비의 빌라에 머무시나요? Prestige가 전담 호스트를 붙여 드립니다',
  sub: '같은 호스트가 공항에서 맞이하고 투어를 이끌며, 원하시면 여행 사진도 찍어 드립니다. 프로그램은 손님에게 맞춰 계획됩니다.',
  trust: ['전담 호스트와 차량', '인증 가이드', '호스트가 사진 촬영', '전 일정 케어'],
  cta: 'Prestige 알아보기',
  readMore: '기사 읽기',
  poweredBy: 'Arctic House Prestige',
  imageAlt: '눈 덮인 숲 속 통나무 오두막을 하늘에서 본 모습. 사진: Sami Laitinen / Filved Agency',
};

const FR: AdCopy = {
  eyebrow: 'Arctic House Prestige',
  headline: 'Une villa à Levi ? Prestige vous attribue votre propre hôte',
  sub: 'Le même hôte vous accueille à l’aéroport, guide vos excursions et photographie votre séjour si vous le souhaitez. Le programme est pensé autour de vous.',
  trust: ['Hôte et voiture dédiés', 'Guides certifiés', 'Hôte et photographe', 'Séjour pris en main'],
  cta: 'Découvrir Prestige',
  readMore: 'Lire l’article',
  poweredBy: 'Arctic House Prestige',
  imageAlt: 'Le chalet en rondins dans la forêt enneigée, vu du ciel. Photo : Sami Laitinen / Filved Agency',
};

const IT: AdCopy = {
  eyebrow: 'Arctic House Prestige',
  headline: 'In villa a Levi? Prestige vi affida un host personale',
  sub: 'Lo stesso host vi accoglie in aeroporto, guida le escursioni e, se volete, fotografa il viaggio. Il programma è pensato intorno a voi.',
  trust: ['Host e auto per voi', 'Guide certificate', 'L’host è fotografo', 'Vacanza organizzata'],
  cta: 'Scopri Prestige',
  readMore: 'Leggi l’articolo',
  poweredBy: 'Arctic House Prestige',
  imageAlt: 'La baita in tronchi nella foresta innevata, vista dall’alto. Foto: Sami Laitinen / Filved Agency',
};

const NL: AdCopy = {
  eyebrow: 'Arctic House Prestige',
  headline: 'Een villa in Levi? Prestige geeft u een eigen gastheer',
  sub: 'Dezelfde gastheer haalt u af op de luchthaven, leidt uw tochten en fotografeert desgewenst uw reis. Het programma wordt rond u gepland.',
  trust: ['Eigen gastheer en auto', 'Gecertificeerde gidsen', 'Gastheer fotografeert', 'Alles geregeld'],
  cta: 'Ontdek Prestige',
  readMore: 'Lees het artikel',
  poweredBy: 'Arctic House Prestige',
  imageAlt: 'De blokhut in het besneeuwde bos, vanuit de lucht gezien. Foto: Sami Laitinen / Filved Agency',
};

const SV: AdCopy = {
  eyebrow: 'Arctic House Prestige',
  headline: 'Bor du i villa i Levi? Prestige ger dig en egen värd',
  sub: 'Samma värd möter dig på flygplatsen, leder utflykterna och fotograferar resan om du vill. Programmet planeras kring dig.',
  trust: ['Egen värd och bil', 'Certifierade guider', 'Värden fotograferar', 'Allt är ordnat'],
  cta: 'Upptäck Prestige',
  readMore: 'Läs artikeln',
  poweredBy: 'Arctic House Prestige',
  imageAlt: 'Timmerstugan i den snötäckta skogen, sedd från luften. Foto: Sami Laitinen / Filved Agency',
};

export type ArcticHouseAdSpec = AdSpec & {
  photoCredit?: Record<AdCopyLang, string>;
};

const arctichousePrestige: ArcticHouseAdSpec = {
  key: 'arctichouse_prestige',
  compactHeader: true,
  hidePoweredBy: true,
  brand: 'Arctic House Prestige',
  logo: '/images/partners/arctic-house-safaris.png',
  image: '/images/partners/arctic-house-safaris-llv.webp',
  linkFor: () => `https://www.arctichousesafaris.com/prestige/hosting?${UTM}&utm_content=llv-levi`,
  accent: '#DB2777',
  accentDark: '#9D174D',
  icon: Snowflake,
  photoCredit: {
    fi: 'Kuva: Sami Laitinen / Filved Agency',
    en: 'Photo: Sami Laitinen / Filved Agency',
    de: 'Foto: Sami Laitinen / Filved Agency',
    ja: '写真：Sami Laitinen / Filved Agency',
    es: 'Foto: Sami Laitinen / Filved Agency',
    'pt-BR': 'Foto: Sami Laitinen / Filved Agency',
    'zh-CN': '图片：Sami Laitinen / Filved Agency',
    ko: '사진: Sami Laitinen / Filved Agency',
    fr: 'Photo : Sami Laitinen / Filved Agency',
    it: 'Foto: Sami Laitinen / Filved Agency',
    nl: 'Foto: Sami Laitinen / Filved Agency',
    sv: 'Foto: Sami Laitinen / Filved Agency',
  },
  copy: {
    fi: FI,
    en: EN,
    de: DE,
    ja: JA,
    es: ES,
    'pt-BR': PT_BR,
    'zh-CN': ZH_CN,
    ko: KO,
    fr: FR,
    it: IT,
    nl: NL,
    sv: SV,
  },
};

export default arctichousePrestige;
