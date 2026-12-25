import type { HomeAdSlotsConfig } from '../shared/HomeAdSlots'
import type { Partner } from '../shared/PartnerSlot'
import { DEFAULT_PREMIUM_SPOTS } from '../shared/PremiumSpotGrid'
import type { Lang } from '../i18n/useLang'

/**
 * Myytävät mainospaikat. Myynti: kumppani ostaa paikan LV Mediasta, ja sen tiedot lisätään tähän tiedostoon. Tyhjä paikka ei näy sivulla
 * (SAANNOT 19). Maksettu paikka on aina merkitty mainokseksi, ja sen linkki ei ole provisiolinkki.
 * sponsors[0] ja [1] ovat etusivun kaksi korttia.
 */
export const AD_SLOTS: HomeAdSlotsConfig = {
  siteSlug: 'laplandluxuryvillas',
  sponsors: [null, null],
  spots: DEFAULT_PREMIUM_SPOTS,
}

/** Esittelykumppanin paikka huvilalistan alussa: yksi jokaisella sivulla, jolla on huviloita. */
export type FeaturedPlacement = 'home_signature' | 'villas_collection' | 'suites' | 'villa_detail' | 'destination_villas'

/** Mitä listaa kumppani tukee. Näkyy mainosmerkinnän vieressä. */
export const FEATURED_CONTEXT: Record<FeaturedPlacement, Record<Lang, string>> = {
  home_signature: { en: 'Recommended villas', fi: 'Suositellut huvilat', de: 'Empfohlene Villen', ja: 'おすすめのヴィラ', es: 'Villas recomendadas', 'pt-BR': 'Villas recomendadas', 'zh-CN': '推荐别墅', ko: '추천 빌라', fr: 'Villas recommandées', it: 'Ville consigliate', nl: 'Aanbevolen villa’s', sv: 'Rekommenderade villor' },
  villas_collection: { en: 'All villas', fi: 'Kaikki huvilat', de: 'Alle Villen', ja: 'すべてのヴィラ', es: 'Todas las villas', 'pt-BR': 'Todas as villas', 'zh-CN': '全部别墅', ko: '모든 빌라', fr: 'Toutes les villas', it: 'Tutte le ville', nl: 'Alle villa’s', sv: 'Alla villor' },
  suites: { en: 'Suites', fi: 'Sviitit', de: 'Suiten', ja: 'スイート', es: 'Suites', 'pt-BR': 'Suítes', 'zh-CN': '套房', ko: '스위트', fr: 'Suites', it: 'Suite', nl: 'Suites', sv: 'Sviter' },
  villa_detail: { en: 'Villa page', fi: 'Huvilan sivu', de: 'Seite der Villa', ja: 'ヴィラのページ', es: 'Página de la villa', 'pt-BR': 'Página da villa', 'zh-CN': '别墅页面', ko: '빌라 페이지', fr: 'Page de la villa', it: 'Pagina della villa', nl: 'Pagina van de villa', sv: 'Villans sida' },
  destination_villas: { en: 'Villas in this destination', fi: 'Kohteen huvilat', de: 'Villen am Reiseziel', ja: 'このエリアのヴィラ', es: 'Villas en el destino', 'pt-BR': 'Villas no destino', 'zh-CN': '该目的地的别墅', ko: '이 지역의 빌라', fr: 'Villas de la destination', it: 'Ville nella destinazione', nl: 'Villa’s op de bestemming', sv: 'Villor på resmålet' },
}

export const FEATURED_PARTNERS: Record<FeaturedPlacement, Partner | null> = {
  home_signature: null,
  villas_collection: null,
  suites: null,
  villa_detail: null,
  destination_villas: null,
}
