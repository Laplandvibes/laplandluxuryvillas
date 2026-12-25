import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import Page from '../components/Page'
import PageHero from '../components/PageHero'
import Retket, { retketOsioon } from '../components/Retket'
import InquiryBand from '../components/InquiryBand'
import KuvienTekijat from '../components/KuvienTekijat'
import Newsletter from '../components/Newsletter'
import { Nuoli, Osio, OsionOtsikko } from '../components/evOsat'
import { HERO_CLIPS } from '../data/clips'
import { useLang, useLocalePath } from '../i18n/useLang'
import { COPY } from '../locales/copy'

const KUVA = '/images/hero-experiences-poster.webp'

/**
 * Yksityiset retket, jotka voi varata: jokainen kortti vie juuri sen retken varaussivulle, ja kuva on retken järjestäjän oma (Vesa 21.9.2026).
 * Kokkia ja kuljetusta ei voi varata suoraan, ja sivu sanoo sen.
 */
export default function Experiences() {
  const lang = useLang()
  const to = useLocalePath()
  const c = COPY[lang]
  const o = c.experiencesPage.sections
  return (
    <Page>
      <SEO canonicalPath="/experiences" keywords={['private aurora tour lapland', 'private northern lights hunt', 'private snowmobile lapland', 'private snow village levi', 'lapland luxury experiences']} />

      <PageHero
        kuva={KUVA}
        kuvaAlt={c.photo.heroAlt.experiences}
        video={HERO_CLIPS.experiences}
        murut={[{ nimi: c.cta.home, to: to('/') }, { nimi: c.nav.experiences }]}
        title={c.pageHero.experiences.title}
        lead={c.pageHero.experiences.lede}
      />

      <Osio yla="yo" ala="ilta" id="aurora">
        <OsionOtsikko otsikko={o.aurora.title} johdanto={o.aurora.intro} />
        <Retket retket={retketOsioon('aurora', lang)} sid="experience" />
      </Osio>
      <Osio yla="ilta" ala="yo" id="wilderness">
        <OsionOtsikko otsikko={o.wilderness.title} johdanto={o.wilderness.intro} />
        <Retket retket={retketOsioon('wilderness', lang)} sid="experience" />
      </Osio>
      <Osio yla="yo" ala="ilta" id="other">
        <OsionOtsikko otsikko={o.other.title} johdanto={o.other.intro} />
        <Retket retket={retketOsioon('other', lang)} sid="experience" />
      </Osio>

      <Osio yla="ilta" ala="yo">
        <div className="lx-paneeli lx-kysy">
          <div>
            <h2 className="ev-h2">{o.onRequest.title}</h2>
            <p>{o.onRequest.intro}</p>
          </div>
          <div className="lx-kysy-napit"><Link to={to('/private-inquiry')} className="ev-nappi ev-nappi--toinen">{o.onRequest.cta}<Nuoli /></Link></div>
        </div>
      </Osio>

      <InquiryBand yla="yo" ala="yo" />
      <KuvienTekijat kumppanit kuvat={[HERO_CLIPS.experiences]} />
      <Newsletter yla="yo" />
    </Page>
  )
}
