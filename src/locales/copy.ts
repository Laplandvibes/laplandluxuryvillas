import type { Lang } from '../i18n/useLang'
import type { SiteCopy } from './types'
import en from './copy.en'
import { lataaSeo } from './seo'

export type { SiteCopy } from './types'

// English ships in the main bundle; every other language is a lazy chunk
// fetched by CopyGate in App.tsx before any COPY consumer renders.
const loaders: Record<Lang, () => Promise<{ default: SiteCopy }>> = {
  en: () => import('./copy.en'),
  fi: () => import('./copy.fi'),
  de: () => import('./copy.de'),
  ja: () => import('./copy.ja'),
  es: () => import('./copy.es'),
  'pt-BR': () => import('./copy.ptBR'),
  'zh-CN': () => import('./copy.zhCN'),
  ko: () => import('./copy.ko'),
  fr: () => import('./copy.fr'),
  it: () => import('./copy.it'),
  nl: () => import('./copy.nl'),
  sv: () => import('./copy.sv'),
}

export const COPY = { en } as Record<Lang, SiteCopy>

export function loadCopy(lang: Lang): Promise<void> {
  if (COPY[lang]) return Promise.resolve()
  // Otsikot, kuvaukset ja H1:t (locales/seo/<kieli>.json) ensin: sivu näytetään vasta, kun molemmat ovat valmiina.
  return Promise.all([loaders[lang](), lataaSeo(lang)]).then(([m]) => {
    COPY[lang] = m.default
  })
}

export async function loadAllCopy(): Promise<void> {
  await Promise.all((Object.keys(loaders) as Lang[]).map((l) => loadCopy(l)))
}
