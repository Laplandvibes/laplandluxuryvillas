import { Link } from 'react-router-dom'
import { useLang, useLocalePath } from '../i18n/useLang'
import { COPY } from '../locales/copy'
import { villaBySlug } from '../lib/villas'
import { propertyForVilla, ctaPromisesProperty } from '../data/properties'
import { buildAffiliateUrl, gygProduct } from '../lib/affiliate'
import { seasonal } from '../lib/season'
import { Nuoli, Osio, OsionOtsikko, type Vari } from './evOsat'
import Kuva from './Kuva'

/**
 * Kolme Lapin viikkoa: tarina ensin, sitten majoitus, auto ja yksi ilta, joka kannattaa varata ennen matkaa (Vesa 19.9.2026).
 * Lukija varaa jokaisen erikseen kunkin yrityksen omalta sivulta, eikä niillä ole yhteistä hintaa (SAANNOT 92).
 * Jokainen rivi on oma mitattava klikkinsä (`package_<viikko>_stay|car|night`).
 *
 *   majoitus  /go/hotels, hotellin oma sivu Sembossa (fi) tai Trip.comissa. "Katso vaihtoehdot", kun kumppanilla ei ole hotellin sivua
 *   auto      /go/discovercars, lentoaseman sivu. Päivät valitaan siellä
 *   ilta      tietty tuote GetYourGuidessa, maksavan kumppanin oma sivu (Visit Inari) tai kysely meiltä
 */
type Ilta =
  | { laji: 'tuote'; polku: string }
  | { laji: 'kysely' }
  /** Maksavan kumppanin oma sivu ilman verkostoa. Suomeksi oma osoite, muille kielille englanninkielinen, koska kumppanilla on vain ne. */
  | { laji: 'kumppani'; fi: string; muut: string; kampanja: string }

const VIIKOT: readonly { avain: string; huvila: string; iata: string; ilta: Ilta; kuva: string }[] = [
  {
    avain: 'aurora',
    huvila: 'star-arctic-suite',
    iata: 'IVL',
    ilta: { laji: 'tuote', polku: 'saariselka-l181615/saariselka-private-photo-northern-lights-tour-t1120345' },
    kuva: '/images/villas/starArctic-sembo-4.webp',
  },
  { avain: 'christmas', huvila: 'arctic-treehouse-suite', iata: 'RVN', ilta: { laji: 'kysely' }, kuva: '/images/villas/arcticTreeHouse-sembo-3.webp' },
  {
    avain: 'summer',
    huvila: 'kakslauttanen-glass-igloo-suite',
    iata: 'IVL',
    ilta: { laji: 'kumppani', fi: 'https://visitinari.fi/fi/inarijarven-risteily/', muut: 'https://visitinari.fi/lake-inari-cruise/', kampanja: 'visit-inari-2026' },
    // Keskiyön aurinko Inarissa. Kesällä sama kuva on etusivun yläosassa, joten silloin tässä on oma kuva Kemijärveltä.
    kuva: seasonal('/images/band-midnight-sun.webp', '/images/midnight-sun/lakeside.webp'),
  },
]

/** Etusivun viikkojen kuvat sivun lopun tekijäluetteloon. */
export const VIIKKOJEN_KUVAT = VIIKOT.map((v) => v.kuva)

function kumppaninOsoite(i: Extract<Ilta, { laji: 'kumppani' }>, lang: string, sid: string): string {
  const u = new URL(lang === 'fi' ? i.fi : i.muut)
  u.searchParams.set('utm_source', 'laplandvibes')
  u.searchParams.set('utm_medium', 'partner')
  u.searchParams.set('utm_campaign', i.kampanja)
  u.searchParams.set('utm_content', sid)
  return u.toString()
}

export default function StayPackages({ yla, ala }: { yla: Vari; ala: Vari }) {
  const lang = useLang()
  const to = useLocalePath()
  const c = COPY[lang]
  const p = c.home.packages

  return (
    <Osio yla={yla} ala={ala}>
      <OsionOtsikko otsikko={p.h2} johdanto={p.lede} />
      <ul className="lx-viikot" tabIndex={0} aria-label={p.h2}>
        {VIIKOT.map((v, i) => {
          const t = p.items[i]
          const huvila = villaBySlug(v.huvila, lang)
          if (!t || !huvila) return null
          const hotelli = propertyForVilla(huvila.slug)
          const majoitus = hotelli
            ? buildAffiliateUrl({ partner: 'hotels', sid: `package_${v.avain}_stay`, destination: hotelli.city, property: { sembo: hotelli.sembo, trip: hotelli.trip }, lang })
            : (huvila.bookingUrl ?? to(`/villas/${huvila.slug}`))
          const auto = buildAffiliateUrl({ partner: 'discovercars', sid: `package_${v.avain}_car`, query: { pickup_location: v.iata }, lang })
          const sid = `package_${v.avain}_night`
          return (
            <li key={v.avain}>
              <article className="ev-kortti">
                <div className="ev-kortti-kuva"><Kuva src={v.kuva} koko="kolmannes" /></div>
                <div className="ev-kortti-sisus">
                  <p className="lx-viikko-kausi">{t.season}</p>
                  <h3>{t.title}</h3>
                  <p>{t.story[0]}</p>
                  <p>{t.story[1]}</p>
                  <ul className="lx-viikko-rivit">
                    <Rivi nimi={p.stay} arvo={huvila.name} teko={ctaPromisesProperty(hotelli, lang) ? c.cta.viewRates : c.cta.viewOptions} href={majoitus} />
                    <Rivi nimi={p.car} arvo={p.carFrom.replace('{airport}', t.airport)} teko={p.ctaCar} href={auto} />
                    {v.ilta.laji === 'kysely' ? (
                      <li>
                        <Link to={to('/private-inquiry')}>
                          <span>{p.night}</span>
                          <b>{t.night}</b>
                          <span className="ev-linkki"><span>{p.ctaNightInquiry}</span><Nuoli /></span>
                        </Link>
                      </li>
                    ) : v.ilta.laji === 'tuote' ? (
                      <Rivi nimi={p.night} arvo={t.night} teko={p.ctaNight} href={gygProduct(v.ilta.polku, sid, lang)} />
                    ) : (
                      <Rivi nimi={p.night} arvo={t.night} teko={p.ctaNight} href={kumppaninOsoite(v.ilta, lang, sid)} rel="sponsored noopener" />
                    )}
                  </ul>
                </div>
              </article>
            </li>
          )
        })}
      </ul>
    </Osio>
  )
}

function Rivi({ nimi, arvo, teko, href, rel = 'sponsored nofollow noopener' }: { nimi: string; arvo: string; teko: string; href: string; rel?: string }) {
  return (
    <li>
      <a href={href} target="_blank" rel={rel} aria-label={`${arvo}, ${teko}`}>
        <span>{nimi}</span>
        <b>{arvo}</b>
        <span className="ev-linkki"><span>{teko}</span><Nuoli suunta="ulos" /></span>
      </a>
    </li>
  )
}
