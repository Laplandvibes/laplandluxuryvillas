import { useEffect, useState, type CSSProperties } from 'react'
import { CABINS_API, lomarengasCabinUrl } from '../lib/affiliate'
import { trackAffiliateClick } from '../lib/analytics'
import { paiva } from '../lib/paiva'
import { useLang, type Lang } from '../i18n/useLang'
import { COPY } from '../locales/copy'
import { Nuoli, Ruudut } from './evOsat'

/**
 * Kolme Lomarenkaan mökkiä kumppanin mainoksen alla. Mökit on valittu, mutta nimi, kuva, henkilömäärä ja viikkohinta luetaan elävästä
 * syötteestä Workerin kautta (`/_cabins`), joten poistunut mökki katoaa itsestään eikä hinta vanhene. Hintojen alla on päivä.
 * Mökit ovat Lapin maakunnasta kolmelta eri paikkakunnalta. Syötteessä ei ole tietoa rantasaunasta, joten sitä ei sanota.
 */
const CURATED: readonly string[] = [
  '15142',  // Tunturinlaita, Levi
  '15429',  // Kairapolanne B, Saariselkä
  '14132',  // Tuppuvaara, Äkäslompolo (Ylläs)
]

interface Cabin {
  id: string
  name: string
  img: string
  slug: string
  place: string
  muni: string
  p?: number
  pe?: number
  sqm?: number
  br?: number
  stars?: number
  weeklyFrom?: number
}

interface CabinsPayload {
  updatedAt: string
  /** `?ids=` answer. */
  cabins?: Cabin[]
  /** Showcase answer: a Worker without `?ids=` ignores the parameter and sends this. */
  groups?: Record<string, Cabin[]>
}

const TEKSTIT: Record<Lang, { h3: string; cta: string; from: string; perWeek: string; sourceNote: (d: string) => string }> = {
  fi: { h3: 'Kolme tilavaa mökkiä Lapista', cta: 'Katso mökki', from: 'alkaen', perWeek: '/ viikko', sourceNote: (d) => `Tiedot on haettu Lomarenkaalta ${d}. Katso omien päiviesi hinta Lomarenkaan sivulta.` },
  en: { h3: 'Three large cabins in Lapland', cta: 'See the cabin', from: 'from', perWeek: '/ week', sourceNote: (d) => `Details from Lomarengas, updated ${d}. See the price for your dates on the Lomarengas site.` },
  de: { h3: 'Drei große Hütten in Lappland', cta: 'Hütte ansehen', from: 'ab', perWeek: '/ Woche', sourceNote: (d) => `Angaben von Lomarengas, aktualisiert am ${d}. Den Preis für Ihre Reisedaten sehen Sie auf der Seite von Lomarengas.` },
  ja: { h3: 'ラップランドの広いコテージ3棟', cta: 'コテージを見る', from: '', perWeek: '／週', sourceNote: (d) => `Lomarengasの情報、${d}更新。ご希望の日程の料金はLomarengasのサイトでご確認ください。` },
  es: { h3: 'Tres cabañas amplias en Laponia', cta: 'Ver la cabaña', from: 'desde', perWeek: '/ semana', sourceNote: (d) => `Datos de Lomarengas, actualizados el ${d}. Vea el precio para sus fechas en la página de Lomarengas.` },
  'pt-BR': { h3: 'Três cabanas amplas na Lapônia', cta: 'Ver a cabana', from: 'a partir de', perWeek: '/ semana', sourceNote: (d) => `Informações da Lomarengas, atualizadas em ${d}. Veja o preço para as suas datas no site da Lomarengas.` },
  'zh-CN': { h3: '拉普兰三座宽敞小屋', cta: '查看小屋', from: '起价', perWeek: '／周', sourceNote: (d) => `信息来自 Lomarengas，更新于 ${d}。您所选日期的价格请在 Lomarengas 网站查看。` },
  ko: { h3: '라플란드의 넓은 오두막 3채', cta: '오두막 보기', from: '부터', perWeek: '/ 주', sourceNote: (d) => `Lomarengas 제공 정보, ${d} 업데이트. 원하는 날짜의 요금은 Lomarengas 사이트에서 확인하세요.` },
  fr: { h3: 'Trois grands chalets en Laponie', cta: 'Voir le chalet', from: 'à partir de', perWeek: '/ semaine', sourceNote: (d) => `Informations de Lomarengas, mises à jour le ${d}. Voyez le prix pour vos dates sur le site de Lomarengas.` },
  it: { h3: 'Tre baite ampie in Lapponia', cta: 'Vedi la baita', from: 'da', perWeek: '/ settimana', sourceNote: (d) => `Dati di Lomarengas, aggiornati il ${d}. Veda il prezzo per le Sue date sul sito di Lomarengas.` },
  nl: { h3: 'Drie ruime huisjes in Lapland', cta: 'Bekijk het huisje', from: 'vanaf', perWeek: '/ week', sourceNote: (d) => `Gegevens van Lomarengas, bijgewerkt op ${d}. Bekijk de prijs voor uw data op de site van Lomarengas.` },
  sv: { h3: 'Tre rymliga stugor i Lappland', cta: 'Se stugan', from: 'från', perWeek: '/ vecka', sourceNote: (d) => `Uppgifterna kommer från Lomarengas, uppdaterade ${d}. Se priset för dina datum på Lomarengas webbplats.` },
}

export default function CabinCarousel({ sid }: { sid: string }) {
  const lang = useLang()
  const c = TEKSTIT[lang]
  const [cabins, setCabins] = useState<Cabin[] | null>(null)
  const [updatedAt, setUpdatedAt] = useState('')

  useEffect(() => {
    let live = true
    fetch(`${CABINS_API}?ids=${CURATED.join(',')}`)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((j: CabinsPayload) => {
        if (!live) return
        const all = j.cabins ?? ([] as Cabin[]).concat(...Object.values(j.groups ?? {}))
        const byId = new Map(all.map((x) => [String(x.id), x]))
        // Oma järjestys, ja syötteestä poistunut mökki jää pois.
        setCabins(CURATED.map((id) => byId.get(id)).filter((x): x is Cabin => Boolean(x)))
        setUpdatedAt((j.updatedAt || '').slice(0, 10))
      })
      .catch(() => { if (live) setCabins([]) })
    return () => { live = false }
  }, [])

  // Otsikko lupaa kolme mökkiä. Yksi yksinäinen kortti ei täytä riviä, joten silloin näytetään vain mainos.
  if (!cabins || cabins.length < 2) return null

  const luku = (n: number) => new Intl.NumberFormat(lang === 'en' ? 'en-GB' : lang, { maximumFractionDigits: 0 }).format(n)

  return (
    <div>
      <h3 className="lx-mokit-ots">{c.h3}</h3>
      <ul className="lx-mokkirivi" style={{ '--maara': cabins.length } as CSSProperties} tabIndex={0} aria-label={c.h3}>
        {cabins.map((cab) => {
          const href = lomarengasCabinUrl(cab.slug, `${sid}_cabin_${cab.id}`, lang)
          return (
            <li key={cab.id}>
              <a
                className="ev-kortti"
                href={href}
                target="_blank"
                rel="sponsored nofollow noopener"
                onClick={() => trackAffiliateClick('lomarengas', `cabin:${sid}_${cab.id}`, href)}
              >
                <div className="ev-kortti-kuva"><img src={cab.img} alt="" loading="lazy" decoding="async" /></div>
                <div className="ev-kortti-sisus">
                  <p className="lx-huvila-paikka">{cab.place === cab.muni ? cab.place : `${cab.place}, ${cab.muni}`}</p>
                  <h4 translate="no">{cab.name}</h4>
                  <Ruudut
                    tiedot={[
                      { nimi: COPY[lang].badges.sleeps, arvo: `${cab.p ?? ''}${cab.pe ? `+${cab.pe}` : ''}` },
                      ...(cab.weeklyFrom ? [{ nimi: `${c.from} ${c.perWeek}`.trim(), arvo: `${luku(cab.weeklyFrom)} €` }] : []),
                    ]}
                  />
                  <span className="ev-linkki">{c.cta}<Nuoli suunta="ulos" /></span>
                </div>
              </a>
            </li>
          )
        })}
      </ul>
      {/* Luvut ovat mainostajan omia, ja niillä on päivä. */}
      {updatedAt && <p className="lx-huom">{c.sourceNote(paiva(updatedAt, lang))}</p>}
    </div>
  )
}
