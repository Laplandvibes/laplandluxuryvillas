import SEO from '../components/SEO'
import Page from '../components/Page'
import PageHero from '../components/PageHero'
import InquiryBand from '../components/InquiryBand'
import KuvienTekijat from '../components/KuvienTekijat'
import Newsletter from '../components/Newsletter'
import { Osio } from '../components/evOsat'
import { withCounts } from '../lib/copyCounts'
import { seasonal } from '../lib/season'
import { sisterHref } from '../lib/sisterHref'
import { useLang, useLocalePath } from '../i18n/useLang'
import { COPY } from '../locales/copy'

/** Talvella LaplandVibesin oma kuva valaistusta huvilasta Levillä (14.10.2026, Vesan valitsema), kesällä Kilpisjärven koivut. */
const KUVA = seasonal('/images/hero-about-levi-chalet.webp', '/images/commons/hero-about-summer.webp')

export default function About() {
  const lang = useLang()
  const to = useLocalePath()
  const c = COPY[lang]
  return (
    <Page>
      <SEO canonicalPath="/about" />

      <PageHero
        kuva={KUVA}
        kuvaAlt={seasonal(c.photo.heroAlt.aboutWinter, c.photo.heroAlt.aboutSummer)}
        kohta={seasonal('32% 50%', '50% 50%')}
        murut={[{ nimi: c.cta.home, to: to('/') }, { nimi: c.nav.about }]}
        title={c.pageHero.about.title}
        lead={withCounts(c.pageHero.about.lede, lang)}
      />

      <Osio yla="yo" ala="ilta">
        <div className="lx-palstat">
          {c.aboutPage.sections.map((osio) => (
            <section key={osio.title} className="lx-paneeli">
              <h2>{osio.title}</h2>
              {osio.paragraphs.map((k, i) =>
                typeof k === 'string' ? <p key={i}>{k}</p> : (
                  <p key={i}>{k.pre}<a className="lx-tekstilinkki" href={sisterHref(k.href, lang)} target="_blank" rel="noopener">{k.label}</a>{k.post}</p>
                ),
              )}
            </section>
          ))}
        </div>
      </Osio>

      <InquiryBand yla="ilta" ala="yo" />
      <KuvienTekijat kuvat={[KUVA]} />
      <Newsletter yla="yo" />
    </Page>
  )
}
