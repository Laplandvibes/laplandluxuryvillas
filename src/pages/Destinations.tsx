import SEO from '../components/SEO'
import Page from '../components/Page'
import PageHero from '../components/PageHero'
import KohdeKortit from '../components/KohdeKortit'
import { KohteidenVertailu } from '../components/KohdeTiedot'
import InquiryBand from '../components/InquiryBand'
import KuvienTekijat from '../components/KuvienTekijat'
import Newsletter from '../components/Newsletter'
import { Osio, OsionOtsikko } from '../components/evOsat'
import { getDestinations } from '../lib/destinations'
import { seasonal } from '../lib/season'
import { useLang, useLocalePath } from '../i18n/useLang'
import { COPY } from '../locales/copy'

/** Pallastunturi helmikuun aamuna ja Kilpisjärvi keskikesällä. Kausi vaihtuu samana päivänä kuin jakokuvassa. */
const KUVA = seasonal('/images/commons/hero-destinations-winter.webp', '/images/commons/hero-destinations-summer.webp')

export default function Destinations() {
  const lang = useLang()
  const to = useLocalePath()
  const c = COPY[lang]
  return (
    <Page>
      <SEO canonicalPath="/destinations" keywords={['where to stay lapland', 'best lapland destination', 'saariselka luxury', 'inari aurora', 'rovaniemi private villa', 'levi chalet']} />

      <PageHero
        kuva={KUVA}
        kuvaAlt={seasonal(c.photo.heroAlt.destinationsWinter, c.photo.heroAlt.destinationsSummer)}
        murut={[{ nimi: c.cta.home, to: to('/') }, { nimi: c.nav.destinations }]}
        title={c.pageHero.destinations.title}
        lead={c.pageHero.destinations.lede}
      />

      <Osio yla="yo" ala="yo"><KohdeKortit /></Osio>

      <Osio yla="yo" ala="ilta" id="vertailu">
        <OsionOtsikko otsikko={c.destinationsPage.leadTitle} johdanto={c.destinationsPage.leadP1} />
        <div className="lx-paneeli"><KohteidenVertailu /></div>
        <p className="lx-johdanto mt-6 !max-w-[78ch]">{c.destinationsPage.leadP2}</p>
      </Osio>

      <InquiryBand yla="ilta" ala="yo" />

      <KuvienTekijat kuvat={[KUVA, ...getDestinations(lang).map((d) => ({ kuva: d.image ?? '', kohde: d.name }))]} />
      <Newsletter yla="yo" />
    </Page>
  )
}
