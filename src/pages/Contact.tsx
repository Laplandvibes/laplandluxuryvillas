import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import Page from '../components/Page'
import PageHero from '../components/PageHero'
import KuvienTekijat from '../components/KuvienTekijat'
import Newsletter from '../components/Newsletter'
import { Nuoli, Osio } from '../components/evOsat'
import { seasonal } from '../lib/season'
import { useLang, useLocalePath } from '../i18n/useLang'
import { COPY } from '../locales/copy'

/** Revontulet Inarijärven jäällä ja Saanan koivurinne kesällä. */
const KUVA = seasonal('/images/commons/hero-suites-winter.webp', '/images/commons/hero-suites-summer.webp')

const OSOITTEET = [
  ['private', 'private@laplandvibes.com'],
  ['press', 'press@laplandvibes.com'],
  ['deals', 'sales@laplandvibes.com'],
  ['general', 'info@laplandvibes.com'],
] as const

export default function Contact() {
  const lang = useLang()
  const to = useLocalePath()
  const c = COPY[lang]
  const y = c.contactPage
  return (
    <Page>
      <SEO canonicalPath="/contact" />

      <PageHero
        kuva={KUVA}
        kuvaAlt={seasonal(c.photo.heroAlt.suitesWinter, c.photo.heroAlt.suitesSummer)}
        murut={[{ nimi: c.cta.home, to: to('/') }, { nimi: y.eyebrow }]}
        title={y.h1}
        lead={y.cards.private.body}
      >
        <p><a className="lx-osoite lx-tekstilinkki" href={`mailto:${OSOITTEET[0][1]}`} translate="no">{OSOITTEET[0][1]}</a></p>
        <div className="lx-teko"><Link to={to('/private-inquiry')} className="ev-nappi ev-nappi--teko">{y.privateCta}<Nuoli /></Link></div>
      </PageHero>

      <Osio yla="yo" ala="yo">
        <div className="lx-palstat lx-palstat--kolme">
          {OSOITTEET.slice(1).map(([avain, osoite]) => (
            <section key={avain} className="lx-paneeli lx-yhteys">
              <h2>{y.cards[avain].eyebrow}</h2>
              <p>{y.cards[avain].body}</p>
              <a className="lx-osoite lx-tekstilinkki" href={`mailto:${osoite}`} translate="no">{osoite}</a>
            </section>
          ))}
        </div>
        <div className="lx-paneeli mt-4">
          <dl className="lx-rivit">
            {c.inquiryPage.trustStrip.map((t) => <div key={t.title}><dt>{t.title.includes('@') ? <span className="lx-osoite" translate="no">{t.title}</span> : t.title}</dt><dd>{t.body}</dd></div>)}
            <div>
              <dt>{y.operatorEyebrow}</dt>
              <dd><span className="lx-osoite" translate="no">LaPeso Oy</span><br />{y.location} {y.aboutPre}<Link className="lx-tekstilinkki" to={to('/about')}>{y.aboutLabel}</Link>{y.aboutPost}</dd>
            </div>
          </dl>
        </div>
      </Osio>

      <KuvienTekijat kuvat={[KUVA]} />
      <Newsletter yla="yo" />
    </Page>
  )
}
