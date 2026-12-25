import { LUXURY_PICKS, PRICE_AS_OF, VERIFIED_ON, isLuxuryPriceFresh, type LuxuryPick } from '../shared/gyg/luxury'
import { gygAvailable } from '../shared/gyg/picks'
import GYG_MEDIA_RAW from '../data/gygMedia.json'
import { gygProduct } from '../lib/affiliate'
import { trackAffiliateClick } from '../lib/analytics'
import { paiva } from '../lib/paiva'
import { retkiId, retkiKesto, retkiNimi } from '../lib/retkiNimet'
import { SECTION_LABELS as S, s } from '../lib/destinationSections.i18n'
import { useLang, type Lang } from '../i18n/useLang'
import { Nuoli } from './evOsat'
import Kuva from './Kuva'

/** Retken järjestäjän oma kuva tuotteen omalta sivulta. Lähde, osoite ja hakupäivä ovat gygMedia.jsonissa. */
const KUVAT = GYG_MEDIA_RAW as Record<string, { image: string }>

/** Mistä kohteesta retkelle pääsee. Ivalo on Inarin kunnassa ja samalla lentoasemalla, joten sen retket sopivat Inarin sivulle. */
const PAIKAT: Record<string, readonly string[]> = {
  levi: ['Levi'],
  rovaniemi: ['Rovaniemi'],
  saariselka: ['Saariselkä'],
  inari: ['Inari', 'Ivalo'],
  yllas: [],
}

/** Retket, jotka voi varata lukijan kielellä. Tyhjäksi tai toiselle sivulle ohjautuvaksi mitattu tuote jää pois. */
export function retketOsioon(osio: LuxuryPick['category'], lang: Lang): LuxuryPick[] {
  return LUXURY_PICKS.filter((p) => p.category === osio && gygAvailable(p.path, lang))
}
export function retketKohteesta(slug: string, lang: Lang): LuxuryPick[] {
  const paikat = PAIKAT[slug] ?? []
  return LUXURY_PICKS.filter((p) => paikat.includes(p.place) && gygAvailable(p.path, lang))
}

/** Retkikortit: kuva, paikka ja kesto, nimi ja nappi juuri tämän retken varaussivulle. Yli seitsemän päivää vanha hinta ei näy. */
export default function Retket({ retket, sid }: { retket: readonly LuxuryPick[]; sid: string }) {
  const lang = useLang()
  const hinta = isLuxuryPriceFresh()
  const luku = new Intl.NumberFormat(lang === 'en' ? 'en-GB' : lang, { maximumFractionDigits: 0 })
  return (
    <>
      <div className="lx-kortit lx-kortit--rivit" data-maara={retket.length}>
        {retket.map((p) => {
          const id = retkiId(p)
          const href = gygProduct(p.path, `${sid}_${id}`, lang)
          return (
            <a key={p.path} className="ev-kortti lx-retki" href={href} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('gyg', `${sid}:${id}`, href)}>
              <div className="ev-kortti-kuva">{KUVAT[id]?.image && <Kuva src={KUVAT[id].image} koko={retket.length < 3 ? 'rivipuolikas' : 'rivikolmannes'} />}</div>
              <div className="ev-kortti-sisus">
                <p className="lx-huvila-paikka">{[p.place, retkiKesto(p.duration, lang)].filter(Boolean).join(', ')}</p>
                <h3>{retkiNimi(p, lang)}</h3>
                {hinta && <p>{s(S.expFrom, lang)} {luku.format(p.price)} €</p>}
                <span className="ev-linkki">{s(S.expCta, lang)}<Nuoli suunta="ulos" /></span>
              </div>
            </a>
          )
        })}
      </div>
      {hinta && <p className="lx-huom">{s(S.expPriceNote, lang, { p: paiva(PRICE_AS_OF, lang), v: paiva(VERIFIED_ON, lang) })}</p>}
    </>
  )
}
