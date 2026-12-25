import { Link } from 'react-router-dom'
import { useLang, useLocalePath } from '../i18n/useLang'
import { COPY } from '../locales/copy'
import { Nuoli, Osio, type Vari } from './evOsat'

/** Kysy meiltä: yksi paneeli, jossa on otsikko, pinkki nappi lomakkeelle ja sähköposti niille, jotka kirjoittavat mieluummin itse. */
export default function InquiryBand({ otsikko, teksti, nappi, yla, ala }: { otsikko?: string; teksti?: string; nappi?: string; yla: Vari; ala: Vari }) {
  const lang = useLang()
  const to = useLocalePath()
  const c = COPY[lang].inquiry
  return (
    <Osio yla={yla} ala={ala}>
      <div className="lx-paneeli lx-kysy">
        <div>
          <h2 className="ev-h2">{otsikko ?? c.defaultTitle}</h2>
          <p>{teksti ?? c.defaultBody}</p>
        </div>
        <div className="lx-kysy-napit">
          <Link to={to('/private-inquiry')} className="ev-nappi ev-nappi--teko">{nappi ?? c.inquireBtn}<Nuoli /></Link>
          <a href="mailto:private@laplandvibes.com?subject=Lapland%20villa%20inquiry" className="ev-nappi ev-nappi--toinen lx-kysy-posti">{c.emailLabel}</a>
        </div>
        <ul className="lx-pallot lx-pallot--kolme">
          <li>{c.badges.anonymous}</li>
          <li>{c.badges.reply}</li>
          <li>{c.badges.rates}</li>
        </ul>
      </div>
    </Osio>
  )
}
