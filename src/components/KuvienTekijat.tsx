import type { CSSProperties } from 'react'
import { useLang, type Lang } from '../i18n/useLang'
import { COPY } from '../locales/copy'
import { creditFor } from '../data/photoCredits'
import { VARIT, type Vari } from './evOsat'

/**
 * Kuvien tekijät yhtenä avattavana rivinä sivun lopussa ennen uutiskirjekorttia (SAANNOT 15, 121). Kuvan päällä ei ole kuvatekstiä,
 * tekijää eikä lisenssiä. Kumppanilinkeistä kertova lause on samassa kohdassa ja samassa reunassa (SAANNOT 63).
 */
const OTSIKKO: Record<Lang, string> = {
  en: 'Photo credits',
  fi: 'Kuvien tekijät',
  de: 'Bildnachweise',
  ja: '写真のクレジット',
  es: 'Créditos de las fotos',
  'pt-BR': 'Créditos das fotos',
  'zh-CN': '图片来源',
  ko: '사진 출처',
  fr: 'Crédits photo',
  it: 'Crediti fotografici',
  nl: 'Fotocredits',
  sv: 'Fotografer',
}

/** Pelkkä polku, tai polku ja kohteen nimi luetteloon. `teksti` on kumppanin oma kuvatieto (Arctic House). */
export type TekijaKohde = string | { kuva: string; kohde: string } | { teksti: string } | undefined | null

/** Commonsin ja Flickrin tiedoston nimi ilman etuliitettä ja päätettä. */
const nimi = (id: string) => id.replace(/^File:/, '').replace(/\.(jpe?g|png|webp)$/i, '').replace(/^Flickr \d+ /, '').replace(/^"|"$/g, '')

export default function KuvienTekijat({ kuvat, pohja = 'yo', kumppanit = false }: {
  kuvat: readonly TekijaKohde[]
  pohja?: Vari
  /** Sivulla on kumppanilinkkejä. */
  kumppanit?: boolean
}) {
  const lang = useLang()
  const c = COPY[lang]
  const sep = lang === 'ja' || lang === 'zh-CN' ? '、' : ', '
  const nahdyt = new Set<string>()
  const rivit: { avain: string; kohde?: string; tekija?: string; lahde?: string; lisenssi?: string; lisenssiUrl?: string; rajattu?: boolean }[] = []

  for (const k of kuvat) {
    if (!k) continue
    if (typeof k === 'object' && 'teksti' in k) {
      if (!nahdyt.has(k.teksti)) rivit.push({ avain: k.teksti, kohde: k.teksti })
      nahdyt.add(k.teksti)
      continue
    }
    const polku = typeof k === 'string' ? k : k.kuva
    const t = creditFor(polku)
    if (!t) continue
    const kohde = typeof k === 'string' ? (t.kind === 'commons' ? nimi(t.sourceId) : undefined) : k.kohde
    const avain = t.kind === 'sembo' ? `sembo:${kohde}` : t.kind === 'own' ? `oma:${kohde ?? ''}` : t.sourceUrl
    if (nahdyt.has(avain)) continue
    nahdyt.add(avain)
    rivit.push({
      avain,
      kohde,
      tekija: t.author,
      // Hotellin kuvat tulevat Sembon kautta: palvelun nimi ilman linkkiä.
      lahde: t.kind === 'commons' || t.kind === 'pexels' ? t.sourceUrl : undefined,
      lisenssi: t.kind === 'pexels' ? 'Pexels' : t.license,
      lisenssiUrl: t.licenseUrl,
      rajattu: t.cropped && t.kind === 'commons',
    })
  }

  if (!rivit.length && !kumppanit) return null

  return (
    <div className="lx-loppu" style={{ '--lx-loppu-pohja': VARIT[pohja] } as CSSProperties}>
      <div className="ev-sisus">
        {kumppanit && <p className="lx-kumppanit" role="note">{c.affiliateDisclosure.full}</p>}
        {rivit.length > 0 && (
          <details className="lx-tekijat">
            <summary>{OTSIKKO[lang]} ({rivit.length})</summary>
            <ul>
              {rivit.map((r) => (
                <li key={r.avain}>
                  {r.kohde}
                  {r.kohde && r.tekija && sep}
                  {r.tekija && (r.lahde ? <a href={r.lahde} target="_blank" rel="noopener" translate="no">{r.tekija}</a> : <span translate="no">{r.tekija}</span>)}
                  {r.lisenssi && (
                    <>
                      {sep}
                      {r.lisenssiUrl ? <a href={r.lisenssiUrl} target="_blank" rel="license noopener">{r.lisenssi}</a> : r.lisenssi}
                    </>
                  )}
                  {r.rajattu && `${sep}${c.photo.cropped}`}
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </div>
  )
}
