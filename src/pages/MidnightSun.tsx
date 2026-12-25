import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import Page from '../components/Page'
import PageHero from '../components/PageHero'
import InquiryBand from '../components/InquiryBand'
import KuvienTekijat from '../components/KuvienTekijat'
import Newsletter from '../components/Newsletter'
import { Nuoli, Osio, OsionOtsikko } from '../components/evOsat'
import { useLang, useLocalePath } from '../i18n/useLang'
import { COPY } from '../locales/copy'
import Kuva from '../components/Kuva'

/** Seuraava yöttömän yön kesä: elokuusta alkaen kysytään jo ensi vuoden päiviä. */
const seuraavaKesa = (): number => {
  const d = new Date()
  return d.getMonth() + 1 >= 8 ? d.getFullYear() + 1 : d.getFullYear()
}

const KUVA = '/images/hero-midnight-sun-tana.webp'
/** Samassa järjestyksessä kuin kortit: lasikattoiset mökit Rovaniemellä, Kemijärven ranta ja Levitunturi (omia kuvia heinäkuulta 2026) sekä koivikko Kilpisjärvellä. */
const KUVAT = ['/images/midnight-sun/glass.webp', '/images/midnight-sun/lakeside.webp', '/images/midnight-sun/fell.webp', '/images/commons/hero-about-summer.webp']

export default function MidnightSun() {
  const lang = useLang()
  const to = useLocalePath()
  const c = COPY[lang]
  const m = c.midnightSunPage
  return (
    <Page>
      <SEO canonicalPath="/midnight-sun" keywords={['midnight sun lapland', 'lapland summer luxury villa', 'midnight sun villa finland', 'lapland 24 hour daylight', 'lapland summer private villa']} />

      <PageHero
        kuva={KUVA}
        kuvaAlt={c.photo.heroAlt.midnightSun}
        murut={[{ nimi: c.cta.home, to: to('/') }, { nimi: c.nav.midnightSun }]}
        title={c.pageHero.midnightSun.title}
        lead={c.pageHero.midnightSun.lede}
      >
        <div className="lx-teko">
          <Link to={to('/private-inquiry')} className="ev-nappi ev-nappi--teko">{c.pageHero.midnightSun.primary}<Nuoli /></Link>
          <Link to={to('/villas')} className="ev-nappi ev-nappi--toinen">{c.pageHero.midnightSun.secondary}</Link>
        </div>
      </PageHero>

      <Osio yla="yo" ala="yo">
        <dl className="lx-luvut">
          {m.facts.map((f) => (
            <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>
          ))}
        </dl>
      </Osio>

      <Osio yla="yo" ala="ilta">
        <OsionOtsikko otsikko={m.h2} />
        <div className="lx-palstat">
          {m.reasons.map((r) => (
            <div key={r.title} className="lx-paneeli">
              <h3>{r.title}</h3>
              <p>{r.body}</p>
            </div>
          ))}
        </div>
      </Osio>

      <Osio yla="ilta" ala="yo">
        <OsionOtsikko otsikko={m.summerCollection.h2} johdanto={m.summerCollection.lede}>
          <Link to={to('/villas')} className="ev-nappi ev-nappi--toinen">{c.cta.fullVillaCollection}<Nuoli /></Link>
        </OsionOtsikko>
        <div className="lx-kortit lx-kortit--rivit" data-maara={m.summerCollection.cards.length}>
          {m.summerCollection.cards.map((k, i) => (
            <article key={k.title} className="ev-kortti">
              <div className="ev-kortti-kuva"><Kuva src={KUVAT[i]} koko="rivi" /></div>
              <div className="ev-kortti-sisus">
                <h3>{k.title}</h3>
                <p>{k.copy}</p>
              </div>
            </article>
          ))}
        </div>
      </Osio>

      <Osio yla="yo" ala="yo">
        <div className="lx-paneeli">
          <h2>{m.planning.h2}</h2>
          <div className="lx-teksti lx-teksti--kaksi">
            <p>{m.planning.p1}</p>
            <p>{m.planning.p2} {m.planning.quoting.replace('{year}', String(seuraavaKesa()))}.</p>
          </div>
        </div>
      </Osio>

      <InquiryBand yla="yo" ala="yo" otsikko={m.inquiryTitle} teksti={m.inquiryBody} />
      <KuvienTekijat kuvat={[KUVA, KUVAT[0], KUVAT[3]]} />
      <Newsletter yla="yo" />
    </Page>
  )
}
