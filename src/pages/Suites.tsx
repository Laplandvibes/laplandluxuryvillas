import SEO from '../components/SEO'
import Page from '../components/Page'
import PageHero from '../components/PageHero'
import VillaCard from '../components/VillaCard'
import LaplandObjects from '../components/LaplandObjects'
import InquiryBand from '../components/InquiryBand'
import KuvienTekijat from '../components/KuvienTekijat'
import Newsletter from '../components/Newsletter'
import FeaturedPartnerSlot from '../components/FeaturedPartnerSlot'
import { Osio } from '../components/evOsat'
import { propertyForVilla } from '../data/properties'
import { villaGallery } from '../data/villaImages'
import { getVillas } from '../lib/villas'
import { useLang, useLocalePath } from '../i18n/useLang'
import { COPY } from '../locales/copy'

/** Pariskunta katsoo revontulia sängystä Apukka Resortin lasi-iglussa Rovaniemellä. Hotellin oma kuva. */
const KUVA = '/images/villas/apukka-sembo-5.webp'

/** Sviitit ja lasikattoiset mökit. Kortit alkavat hotellin toisesta kuvasta, joten sivu ei näytä samalta kuin huvilasivu (Vesa 20.9.2026). */
export default function Suites() {
  const lang = useLang()
  const to = useLocalePath()
  const c = COPY[lang]
  const sviitit = getVillas(lang).filter((v) => v.category === 'designer-suite' || v.category === 'glass-roof')
  const intro = c.suitesPage.intro
  return (
    <Page>
      <SEO canonicalPath="/suites" keywords={['lapland suite', 'glass roof bedroom finland', 'designer suite lapland', 'star arctic suite', 'arctic treehouse', 'levin iglut', 'aurora village']} />

      <PageHero kuva={KUVA} kuvaAlt={c.photo.heroAlt.suites} murut={[{ nimi: c.cta.home, to: to('/') }, { nimi: c.nav.suites }]} title={c.pageHero.suites.title} lead={c.pageHero.suites.lede} />

      <Osio yla="yo" ala="yo">
        <p className="lx-johdanto mb-6 !max-w-[78ch]">
          {intro.p1Pre}<strong>{intro.designerSuite}</strong>{intro.p1Mid}<strong>{intro.glassRoof}</strong>{intro.p1Post}
        </p>
        <FeaturedPartnerSlot placement="suites" locale={lang} />
        <div className="lx-kortit" data-maara={sviitit.length}>
          {sviitit.map((v) => <VillaCard key={v.slug} villa={v} ensimmainen={1} selaus />)}
        </div>
      </Osio>

      <InquiryBand yla="yo" ala="ilta" otsikko={c.suitesPage.inquiryTitle} teksti={c.suitesPage.inquiryBody} />
      <LaplandObjects yla="ilta" ala="yo" />

      <KuvienTekijat
        kumppanit
        kuvat={[
          { kuva: KUVA, kohde: 'Apukka Resort' },
          ...sviitit.map((v) => ({ kuva: villaGallery(v.imageKey)[1] ?? v.image ?? '', kohde: propertyForVilla(v.slug)?.name ?? v.name })),
        ]}
      />
      <Newsletter yla="yo" />
    </Page>
  )
}
