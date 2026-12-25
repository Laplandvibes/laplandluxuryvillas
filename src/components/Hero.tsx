import { Link } from 'react-router-dom'
import { useLang, useLocalePath } from '../i18n/useLang'
import { COPY } from '../locales/copy'
import { useSeoTeksti } from '../locales/seo'
import { withCounts } from '../lib/copyCounts'
import { seasonal } from '../lib/season'
import { Nuoli } from './evOsat'

/**
 * Etusivun yläosa. Talvella Arctic TreeHousen sviitit Rovaniemellä (Vesa valitsi kuvan 1.10.2026), kesällä keskiyön aurinko Inarissa.
 * Kuva on koko ruudun levyinen ja teksti sen vasemmassa reunassa, puhelimella kuva ylhäällä ja teksti alla. Kesäkuva oli tekoälyn tekemä
 * mökki, joten se vaihtui 25.12.2026 aitoon valokuvaan. Kausi vaihtuu samana päivänä kuin jakokuvassa (lib/season.ts).
 */
export const ETUSIVUN_KUVA = seasonal('/images/hero-winter-arctic-treehouse.webp', '/images/band-midnight-sun.webp')

export default function Hero() {
  const lang = useLang()
  const to = useLocalePath()
  const c = COPY[lang]
  const h1 = useSeoTeksti()?.h1 ?? c.pageHero.home.title

  return (
    <section className="lx-hero lx-hero--iso">
      <div className="lx-hero-kuva" data-lv-tp-tausta="hero">
        {seasonal(
          <picture>
            <source media="(min-width: 640px)" type="image/avif" srcSet="/images/hero-winter-arctic-treehouse-1920.avif 1920w, /images/hero-winter-arctic-treehouse.avif 2560w" sizes="100vw" />
            <source media="(min-width: 640px)" type="image/webp" srcSet="/images/hero-winter-arctic-treehouse-1920.webp 1920w, /images/hero-winter-arctic-treehouse.webp 2560w" sizes="100vw" />
            <source type="image/avif" srcSet="/images/hero-winter-arctic-treehouse-mobile.avif" />
            <img src="/images/hero-winter-arctic-treehouse-mobile.webp" alt={c.photo.heroWinter} width={1600} height={1018} loading="eager" decoding="async" fetchPriority="high" className="object-[42%_62%] sm:object-[50%_64%]" />
          </picture>,
          <img src="/images/band-midnight-sun.webp" alt={c.photo.heroSummer} width={2400} height={1000} loading="eager" decoding="async" fetchPriority="high" className="object-[52%_50%]" />,
        )}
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
