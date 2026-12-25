import { useLocation } from 'react-router-dom'
import type { Lang } from '../i18n/useLang'
import en from './seo/en.json'

/**
 * Sivun title, kuvaus ja H1 yhdestä paikasta (SEO-asiantuntija ja Kielilokalisoija 12/2026, SAANNOT 135).
 * Samat tiedostot (src/locales/seo/<kieli>.json, avain = polku ilman kieltä) lukevat selain ja esirenderöinti (scripts/seo-meta.mjs),
 * joten HTML ja selain eivät voi antaa eri otsikkoa. Huvilan ja kohteen sivulla myös niiden omat väliotsikot ovat täällä.
 * Englanti on pääpaketissa, muut kielet ladataan samalla kuin copy.<kieli>.ts (loadCopy).
 */
export interface SeoTeksti {
  title: string
  description: string
  h1: string
  h2?: Partial<Record<'tiedot' | 'kysy' | 'muut' | 'sijainti' | 'valo' | 'huvilat' | 'retket', string>>
}
type Kartta = Record<string, SeoTeksti>

const TEKSTIT: Partial<Record<Lang, Kartta>> = { en: en as Kartta }
const LATAAJAT: Partial<Record<Lang, () => Promise<{ default: unknown }>>> = {
  fi: () => import('./seo/fi.json'),
  de: () => import('./seo/de.json'),
  ja: () => import('./seo/ja.json'),
  es: () => import('./seo/es.json'),
  'pt-BR': () => import('./seo/pt-BR.json'),
  'zh-CN': () => import('./seo/zh-CN.json'),
  ko: () => import('./seo/ko.json'),
  fr: () => import('./seo/fr.json'),
  it: () => import('./seo/it.json'),
  nl: () => import('./seo/nl.json'),
  sv: () => import('./seo/sv.json'),
}

export async function lataaSeo(lang: Lang): Promise<void> {
  const lataa = LATAAJAT[lang]
  if (TEKSTIT[lang] || !lataa) return
  TEKSTIT[lang] = (await lataa()).default as Kartta
}

const KIELI: Record<string, Lang> = {
  fi: 'fi', de: 'de', ja: 'ja', es: 'es', br: 'pt-BR', cn: 'zh-CN', kr: 'ko', fr: 'fr', it: 'it', nl: 'nl', sv: 'sv',
}

export function seoTeksti(pathname: string): SeoTeksti | undefined {
  const osat = pathname.split('/').filter(Boolean)
  const lang = KIELI[osat[0] ?? '']
  if (lang) osat.shift()
  return TEKSTIT[lang ?? 'en']?.[`/${osat.join('/')}`]
}

export function useSeoTeksti(): SeoTeksti | undefined {
  return seoTeksti(useLocation().pathname)
}
