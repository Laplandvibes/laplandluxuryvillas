import { Link } from 'react-router-dom'
import { useLang, useLocalePath } from '../i18n/useLang'
import { COPY } from '../locales/copy'
import { Nuoli, Osio, type Vari } from './evOsat'
import Kuva from './Kuva'

/** Yöttömän yön ilta Tenojoen rannalla Nuorgamissa (Commons, Ninara). */
export const KESAKUVA = '/images/commons/hero-inquiry-summer.webp'

/**
 * Etusivun kysymys "Mitkä huvilat ovat auki kesällä?". Vastaus on heti otsikon alla: mitkä majoitukset ovat auki ja mitkä kiinni.
 * Sama vastaus on kesäsivulla (midnightSunPage.reasons, kolmas kohta), joten ne eivät voi mennä ristiin.
 */
export default function MidnightSunBand({ yla, ala }: { yla: Vari; ala: Vari }) {
  const lang = useLang()
  const to = useLocalePath()
  const c = COPY[lang]
  return (
    <Osio yla={yla} ala={ala}>
      <div className="ev-paneeli ev-jako">
        <div className="ev-jako-kuva"><Kuva src={KESAKUVA} alt={c.photo.heroAlt.inquirySummer} koko="puolikas" /></div>
        <div className="ev-jako-teksti ev-jako-teksti--vasen">
          <h2 className="ev-h2">{c.midnightSunBand.h2}</h2>
          <p>{c.midnightSunPage.reasons[2].body}</p>
          <p>{c.midnightSunBand.body}</p>
          <div className="lx-teko">
            <Link to={to('/midnight-sun')} className="ev-nappi ev-nappi--toinen">{c.midnightSunBand.primary}<Nuoli /></Link>
          </div>
        </div>
      </div>
    </Osio>
  )
}
