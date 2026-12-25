import { Link } from 'react-router-dom'
import { useLang, useLocalePath } from '../i18n/useLang'
import { COPY } from '../locales/copy'
import { useSeoTeksti } from '../locales/seo'
import { withCounts } from '../lib/copyCounts'
import { seasonal } from '../lib/season'
import Kuva from './Kuva'
import { Nuoli } from './evOsat'

/**
 * Etusivun yläosa (SAANNOT 113, 117, 122): kuva ulottuu ruudun reunasta reunaan ja teksti on sen vasemmassa reunassa, puhelimella kuva ylhäällä
 * ja teksti alla. Talvella revontulet Aurora Villagen lasikattomökkien yllä (Hero 25.12.2026: lämmin valo, ei harmaata), kesällä keskiyön
 * aurinko Inarissa. Kuva alkaa tekstin alta häipyen, joten mökit jäävät tekstin oikealle puolelle. Kausi vaihtuu samana päivänä kuin
 * jakokuvassa (lib/season.ts). Samat tiedostot ovat ennakkolatauksessa index.html:ssä.
 */
export const ETUSIVUN_KUVA = seasonal('/images/hero-winter-aurora-village.webp', '/images/hero-summer-inari.webp')

export default function Hero() {
  const lang = useLang()
  const to = useLocalePath()
  const c = COPY[lang]
  const h1 = useSeoTeksti()?.h1 ?? c.pageHero.home.title

  return (
    <section className="lx-hero lx-hero--iso">
      <div className="lx-hero-kuva" data-lv-tp-tausta="hero">
        <Kuva src={ETUSIVUN_KUVA} alt={seasonal(c.photo.heroWinter, c.photo.heroSummer)} koko="yla" kohta={seasonal('46% 100%', '50% 60%')} heti />
      </div>
      <div className="ev-sisus">
        <div className="lx-levy">
          <h1>{h1}</h1>
          <p className="lx-johdanto">{withCounts(c.pageHero.home.lede, lang)}</p>
          <div className="lx-teko">
            <Link to={to('/villas')} className="ev-nappi ev-nappi--teko">{c.pageHero.home.primary}<Nuoli /></Link>
            <Link to={to('/private-inquiry')} className="ev-nappi ev-nappi--toinen">{c.pageHero.home.secondary}<Nuoli /></Link>
          </div>
        </div>
      </div>
    </section>
  )
}
