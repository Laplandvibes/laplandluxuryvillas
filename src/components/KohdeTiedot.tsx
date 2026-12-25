import { DESTINATION_FACTS, destinationFacts, AURORA_BANDS, AURORA_SOURCE, AURORA_VERIFIED, type DestinationFacts } from '../shared/destinations/facts'
import { factText } from '../shared/destinations/factsI18n'
import { FACT_LABELS, t } from '../shared/destinations/labels'
import { SECTION_LABELS as S, s } from '../lib/destinationSections.i18n'
import { yearOfLight } from '../lib/daylight'
import { getDestinations, type Destination } from '../lib/destinations'
import { getVillas } from '../lib/villas'
import { paiva } from '../lib/paiva'
import { useLang, useLocalePath, type Lang } from '../i18n/useLang'
import { Link } from 'react-router-dom'
import { COPY } from '../locales/copy'
import { auroraVastaus } from './DestinationFaq'

/*
 * Kohteen tarkistettavat tiedot. Jokainen luku tulee verkoston rekisteristä (shared/destinations/facts.ts), jossa sillä on virallinen lähde ja
 * lukupäivä. Valon määrä lasketaan leveysasteesta (lib/daylight.ts), joten sitä ei ole kirjoitettu käsin mihinkään.
 */

const NAPAPIIRI = 66.5633

const luku = (n: number, lang: Lang, desimaalit = 0) =>
  new Intl.NumberFormat(lang === 'en' ? 'en-GB' : lang, { minimumFractionDigits: desimaalit, maximumFractionDigits: Math.max(desimaalit, 1) }).format(n)

/** Lähteestä kerrotaan nimi ja päivä. Yritysten sivuille ei linkitetä (SAANNOT 91). */
const lahde = (url: string) => new URL(url).hostname.replace(/^(www|ski)\./, '')

const luettelo = (osat: (string | false | undefined)[], lang: Lang) => osat.filter(Boolean).join(lang === 'ja' || lang === 'zh-CN' ? '、' : ', ')

function hiihto(f: DestinationFacts, lang: Lang, lyhyt = false): string {
  if (!f.ski) return ''
  const km = t(FACT_LABELS.km, lang)
  return luettelo([
    `${luku(f.ski.slopes.value, lang)} ${t(FACT_LABELS.slopes, lang)}`,
    !lyhyt && `${luku(f.ski.lifts.value, lang)} ${t(FACT_LABELS.lifts, lang)}`,
    f.ski.crossCountryKm && `${luku(f.ski.crossCountryKm.value, lang)} ${km} ${t(FACT_LABELS.crossCountry, lang)}`,
  ], lang)
}

/** Tietorivit kohteen omalla sivulla: miten perille pääsee, milloin revontulia näkyy, hiihtokeskus ja kansallispuisto. */
export function KohteenTiedot({ kohde }: { kohde: Destination }) {
  const lang = useLang()
  const c = COPY[lang]
  const f = destinationFacts(kohde.slug)
  const merkinta = (url: string, pv: string) => `${t(FACT_LABELS.source, lang)} ${lahde(url)}. ${t(FACT_LABELS.checked, lang, { d: paiva(pv, lang) })}.`
  return (
    <dl className="lx-rivit">
      <div>
        <dt>{c.destinationPage.arrival}</dt>
        <dd>{kohde.arrival}{f && <small>{merkinta(f.airport.distanceKm.source, f.airport.distanceKm.verified)}</small>}</dd>
      </div>
      <div>
        <dt>{c.destinationPage.aurora}</dt>
        <dd>{kohde.auroraNote}{f?.auroraBand && <small>{merkinta(AURORA_SOURCE, AURORA_VERIFIED)}</small>}</dd>
      </div>
      {f?.ski && (
        <div>
          <dt>{t(FACT_LABELS.ski, lang)}</dt>
          <dd>{hiihto(f, lang)}<small>{merkinta(f.ski.slopes.source, f.ski.slopes.verified)}</small></dd>
        </div>
      )}
      {f?.nationalPark && (
        <div>
          <dt>{t(FACT_LABELS.nationalPark, lang)}</dt>
          <dd>{factText(f.nationalPark.name, lang) ?? f.nationalPark.name}<small>{merkinta(f.nationalPark.source, f.nationalPark.verified)}</small></dd>
        </div>
      )}
    </dl>
  )
}

/** Kaikki viisi kohdetta pohjoisesta etelään ja napapiiri niiden välissä. Leveysaste ratkaisee, kauanko kaamos ja yötön yö kestävät. */
export function Sijainti({ slug }: { slug: string }) {
  const lang = useLang()
  const rivit = [
    ...Object.values(DESTINATION_FACTS).map((f) => ({ avain: f.slug, nimi: f.name, aste: f.latitude, matka: `${f.airport.name} ${f.airport.distanceKm.value} ${t(FACT_LABELS.km, lang)}` })),
    { avain: 'napapiiri', nimi: s(S.arcticCircle, lang), aste: NAPAPIIRI, matka: '' },
  ].sort((a, b) => b.aste - a.aste)
  return (
    <>
      <ol className="lx-asteikko">
        {rivit.map((r) => (
          <li key={r.avain} data-tama={r.avain === slug || undefined} data-napapiiri={r.avain === 'napapiiri' || undefined}>
            <b>{r.nimi}</b>
            <span>{luku(r.aste, lang, 1)}° N</span>
            {r.matka && <span>{r.matka}</span>}
          </li>
        ))}
      </ol>
      <p className="lx-huom">{s(S.locNote, lang)}</p>
    </>
  )
}

/** Päivän pituus kuukauden puolivälissä ja kuukaudet, jolloin yö on tarpeeksi pimeä revontulille. */
export function Valo({ slug }: { slug: string }) {
  const lang = useLang()
  const f = destinationFacts(slug)
  if (!f) return null
  const kuukaudet = yearOfLight(f.latitude)
  const kieli = lang === 'en' ? 'en-GB' : lang
  const lyhyt = new Intl.DateTimeFormat(kieli, { month: 'short', timeZone: 'UTC' })
  const pitka = new Intl.DateTimeFormat(kieli, { month: 'long', timeZone: 'UTC' })
  const pv = (k: number) => new Date(Date.UTC(2026, k - 1, 15))
  const jakso = (ehto: (k: (typeof kuukaudet)[number]) => boolean) => luettelo(kuukaudet.filter(ehto).map((k) => pitka.format(pv(k.month))), lang)
  const yoton = jakso((k) => k.midnightSun)
  const kaamos = jakso((k) => k.polarNight)
  return (
    <>
      <ol className="lx-valo">
        {kuukaudet.map((k) => (
          <li key={k.month}>
            <div className="lx-valo-pylvas">
              <i style={{ height: `${(k.hours / 24) * 100}%` }} />
              {k.trueNight && <b data-valoisa={k.hours > 21 || undefined} />}
            </div>
            <strong>{luku(Math.round(k.hours * 10) / 10, lang)} {s(S.hoursShort, lang)}</strong>
            <span>{lyhyt.format(pv(k.month))}</span>
          </li>
        ))}
      </ol>
      <ul className="lx-selite">
        <li><i />{s(S.daylight, lang)}</li>
        <li><i data-merkki="revontuli" />{s(S.darkSky, lang)}</li>
      </ul>
      <dl className="lx-rivit mt-6">
        {yoton && <div><dt>{s(S.midnightSun, lang)}</dt><dd>{yoton}</dd></div>}
        {kaamos && <div><dt>{s(S.polarNight, lang)}</dt><dd>{kaamos}</dd></div>}
      </dl>
      <p className="lx-huom">{s(S.seasonMethod, lang, { lat: luku(f.latitude, lang, 1) })}</p>
    </>
  )
}

/** Viisi kohdetta yhdessä taulukossa: lentoasema, revontulet, hiihto, kansallispuisto ja huvilat. Puuttuvan tiedon paikka on tyhjä. */
export function KohteidenVertailu() {
  const lang = useLang()
  const to = useLocalePath()
  const c = COPY[lang]
  const huvilat = getVillas(lang)
  const kohteet = getDestinations(lang).map((d) => ({ d, f: destinationFacts(d.slug) }))
  const otsikot = [t(FACT_LABELS.airport, lang), t(FACT_LABELS.aurora, lang), t(FACT_LABELS.ski, lang), t(FACT_LABELS.nationalPark, lang), c.nav.villas]
  const lahteet = [...new Set(kohteet.flatMap(({ f }) => (f ? [f.airport.distanceKm.source, f.ski?.slopes.source, f.nationalPark?.source] : [])).concat(AURORA_SOURCE).filter((x): x is string => Boolean(x)).map(lahde))]
  const luettu = kohteet.map(({ f }) => f?.airport.distanceKm.verified ?? '').sort().at(-1) ?? ''
  const vertailupiste = AURORA_BANDS['northern-lapland']
  return (
    <>
      <table className="lx-vertailu">
        <thead>
          <tr>
            <th scope="col">{c.destinationsPage.destinationLabel}</th>
            {otsikot.map((o) => <th key={o} scope="col">{o}</th>)}
          </tr>
        </thead>
        <tbody>
          {kohteet.map(({ d, f }) => {
            const revontulet = f?.auroraBand ? AURORA_BANDS[f.auroraBand].nightsIn.join('/') : ''
            const arvot = [
              f ? `${f.airport.name} ${f.airport.distanceKm.value} ${t(FACT_LABELS.km, lang)}` : '',
              revontulet,
              f ? hiihto(f, lang, true) : '',
              f?.nationalPark ? (factText(f.nationalPark.name, lang) ?? f.nationalPark.name) : '',
              String(huvilat.filter((v) => v.destination === d.name).length),
            ]
            return (
              <tr key={d.slug}>
                <th scope="row"><Link to={to(`/destinations/${d.slug}`)}>{d.name}</Link></th>
                {arvot.map((a, i) => <td key={otsikot[i]} data-otsikko={otsikot[i]} className={a ? undefined : 'max-md:!hidden'}>{a}</td>)}
              </tr>
            )
          })}
        </tbody>
      </table>
      <p className="lx-huom">
        {auroraVastaus(vertailupiste.nightsIn[0], vertailupiste.nightsIn[1], vertailupiste.reference, lang)} {t(FACT_LABELS.source, lang)} {luettelo(lahteet, lang)}. {t(FACT_LABELS.checked, lang, { d: paiva(luettu, lang) })}.
      </p>
    </>
  )
}
