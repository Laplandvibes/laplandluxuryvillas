import { DESTINATION_FACTS, destinationFacts, AURORA_SOURCE, AURORA_VERIFIED, type DestinationFacts } from '../shared/destinations/facts'
import { factText } from '../shared/destinations/factsI18n'
import { FACT_LABELS, t } from '../shared/destinations/labels'
import { SECTION_LABELS as S, s } from '../lib/destinationSections.i18n'
import { yearOfLight } from '../lib/daylight'
import { getDestinations, type Destination } from '../lib/destinations'
import { paiva } from '../lib/paiva'
import { useLang, useLocalePath, type Lang } from '../i18n/useLang'
import { Link } from 'react-router-dom'
import { COPY } from '../locales/copy'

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

function hiihto(f: DestinationFacts, lang: Lang): string {
  if (!f.ski) return ''
  const km = t(FACT_LABELS.km, lang)
  return luettelo([
    `${luku(f.ski.slopes.value, lang)} ${t(FACT_LABELS.slopes, lang)}`,
    `${luku(f.ski.lifts.value, lang)} ${t(FACT_LABELS.lifts, lang)}`,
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
      <dl className="lx-rivit lx-valo-jaksot">
        {yoton && <div><dt>{s(S.midnightSun, lang)}</dt><dd>{yoton}</dd></div>}
        {kaamos && <div><dt>{s(S.polarNight, lang)}</dt><dd>{kaamos}</dd></div>}
      </dl>
      <p className="lx-huom">{s(S.seasonMethod, lang, { lat: luku(f.latitude, lang, 1) })}</p>
    </>
  )
}

/** Kuukaudet, joiden välillä valo muuttuu eniten: joulukuun kaamoksesta kesäkuun yöttömään yöhön. */
const VERTAILUN_KUUT = [12, 2, 4, 6]

/** Viisi paikkaa ja niiden valo: montako tuntia päivä on valoisa ja milloin yö on tarpeeksi pimeä revontulille. */
export function KohteidenValo() {
  const lang = useLang()
  const to = useLocalePath()
  const kuu = new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : lang, { month: 'short', timeZone: 'UTC' })
  return (
    <>
      <table className="lx-valotaulu">
        <thead>
          <tr>
            <th scope="col">{COPY[lang].destinationsPage.destinationLabel}</th>
            {VERTAILUN_KUUT.map((k) => <th key={k} scope="col">{kuu.format(new Date(Date.UTC(2026, k - 1, 15)))}</th>)}
          </tr>
        </thead>
        <tbody>
          {getDestinations(lang).map((d) => {
            const f = destinationFacts(d.slug)
            const kuukaudet = f ? yearOfLight(f.latitude) : []
            return (
              <tr key={d.slug}>
                <th scope="row"><Link to={to(`/destinations/${d.slug}`)}>{d.name}</Link></th>
                {VERTAILUN_KUUT.map((k) => {
                  const m = kuukaudet[k - 1]
                  return <td key={k}>{m && <><span>{luku(Math.round(m.hours * 10) / 10, lang)} {s(S.hoursShort, lang)}</span>{m.trueNight && <i />}</>}</td>
                })}
              </tr>
            )
          })}
        </tbody>
      </table>
      <ul className="lx-selite">
        <li>{s(S.daylight, lang)}</li>
        <li><i data-merkki="revontuli" />{s(S.darkSky, lang)}</li>
      </ul>
    </>
  )
}
