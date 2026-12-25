import { Link } from 'react-router-dom'
import { useLang, useLocalePath } from '../i18n/useLang'
import { COPY } from '../locales/copy'
import { getDestinations, imagePosition } from '../lib/destinations'
import { getVillas } from '../lib/villas'
import { destinationFacts } from '../shared/destinations/facts'
import { FACT_LABELS, t } from '../shared/destinations/labels'
import { Nuoli, Ruudut } from './evOsat'

/** Viisi kohdetta samassa rivissä. Jokaisessa on matka lentoasemalta ja huviloiden määrä samassa kohdassa, joten niitä voi verrata. */
export default function KohdeKortit() {
  const lang = useLang()
  const to = useLocalePath()
  const c = COPY[lang]
  const huvilat = getVillas(lang)
  return (
    <ul className="lx-kohteet">
      {getDestinations(lang).map((d) => {
        const matka = destinationFacts(d.slug)?.airport.distanceKm.value
        return (
          <li key={d.slug}>
            <Link className="ev-kortti" to={to(`/destinations/${d.slug}`)}>
              <div className="ev-kortti-kuva">
                {d.image && <img src={d.image} alt={d.name} loading="lazy" decoding="async" style={{ objectPosition: imagePosition(d.image) }} />}
              </div>
              <div className="ev-kortti-sisus">
                <h3>{d.name}</h3>
                <p>{d.position}</p>
                <Ruudut
                  tiedot={[
                    { nimi: t(FACT_LABELS.distanceFromAirport, lang), arvo: matka ? `${matka} ${t(FACT_LABELS.km, lang)}` : '' },
                    { nimi: c.nav.villas, arvo: huvilat.filter((v) => v.destination === d.name).length },
                  ]}
                />
                <span className="ev-linkki max-sm:hidden">{c.cta.readProfile}<Nuoli /></span>
              </div>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
