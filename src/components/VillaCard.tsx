import { useState } from 'react'
import { Link } from 'react-router-dom'
import type { Villa } from '../lib/villas'
import { useLang, useLocalePath } from '../i18n/useLang'
import { COPY } from '../locales/copy'
import { propertyForVilla, ctaPromisesProperty } from '../data/properties'
import { creditFor } from '../data/photoCredits'
import { villaGallery } from '../data/villaImages'
import { Nuoli, Ruudut } from './evOsat'
import Kuva from './Kuva'

/**
 * Yksi huvila kortissa: kuva, paikka, nimi, yksi lause ja kaksi tietoa aina samassa kohdassa (SAANNOT 107, 108). Koko kortti vie huvilan
 * sivulle, ja reunustettu nappi vie varaussivulle. Napissa lukee "Katso hinnat" vain, kun kumppanilla on juuri tämän hotellin sivu
 * lukijan kielellä (`ctaPromisesProperty`), muuten "Katso vaihtoehdot".
 */
export default function VillaCard({ villa, ensimmainen = 0, selaus = false, yksin = false }: {
  villa: Villa
  /** Kuva, josta kortti alkaa. Sviittisivu alkaa toisesta kuvasta, jotta se ei näytä samalta kuin huvilasivu (Vesa 20.9.2026). */
  ensimmainen?: number
  /** Kuvien selaus nuolilla. */
  selaus?: boolean
  /** Kortti on yksin rivillä, joten sen kuva on puoli riviä leveä. */
  yksin?: boolean
}) {
  const lang = useLang()
  const to = useLocalePath()
  const c = COPY[lang]
  const galleria = villaGallery(villa.imageKey)
  const kuvat = galleria.length > 0 ? galleria : villa.image ? [villa.image] : []
  const [nyt, setNyt] = useState(kuvat.length ? ensimmainen % kuvat.length : 0)
  const kuva = kuvat[nyt]
  const huom = creditFor(kuva)?.inPictureKey
  const siirry = (n: number) => setNyt((i) => (i + n + kuvat.length) % kuvat.length)

  return (
    <article className="ev-kortti lx-huvila">
      <div className="ev-kortti-kuva">
        {kuva && <Kuva key={kuva} src={kuva} alt={huom ? c.photo[huom] : `${villa.name}, ${villa.destination}`} koko={yksin ? 'puolikas' : selaus ? 'kortti' : 'rivi'} />}
        {selaus && kuvat.length > 1 && (
          <>
            <button type="button" className="lx-selaus lx-selaus--ed" onClick={() => siirry(-1)} aria-label={c.cta.prevPhoto}><Nuoli suunta="vasen" /></button>
            <button type="button" className="lx-selaus lx-selaus--seur" onClick={() => siirry(1)} aria-label={c.cta.nextPhoto}><Nuoli /></button>
            <div className="lx-pisteet" aria-hidden="true">{kuvat.map((k, i) => <span key={k} data-nyt={i === nyt} />)}</div>
          </>
        )}
      </div>
      <div className="ev-kortti-sisus">
        <p className="lx-huvila-paikka">{villa.destination}</p>
        <h3><Link className="lx-koko" to={to(`/villas/${villa.slug}`)}>{villa.name}</Link></h3>
        <p>{villa.tagline}</p>
        {huom && <p className="lx-huvila-huom">{c.photo[huom]}</p>}
        <Ruudut tiedot={[{ nimi: c.destinationsPage.destinationLabel, arvo: villa.destination }, { nimi: c.badges.sleeps, arvo: villa.sleeps }]} />
        <div className="lx-huvila-napit">
          <span className="ev-linkki">{c.cta.readProfile}<Nuoli /></span>
          <a className="ev-nappi ev-nappi--toinen lx-nappi-pieni" href={villa.bookingUrl} target="_blank" rel="sponsored nofollow noopener">
            {ctaPromisesProperty(propertyForVilla(villa.slug), lang) ? c.cta.viewRates : c.cta.viewOptions}
            <Nuoli suunta="ulos" />
          </a>
        </div>
      </div>
    </article>
  )
}
