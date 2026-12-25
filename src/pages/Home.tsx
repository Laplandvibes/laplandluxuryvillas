import { lazy, Suspense } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import Page from '../components/Page'
import Hero, { ETUSIVUN_KUVA } from '../components/Hero'
import HuvilaHaku, { EiSopivia } from '../components/HuvilaHaku'
import VillaCard from '../components/VillaCard'
import ArcticHouseAd, { MAINOKSEN_KUVA } from '../components/ArcticHouseAd'
import KohdeKortit from '../components/KohdeKortit'
import StayPackages, { VIIKKOJEN_KUVAT } from '../components/StayPackages'
import PartnerStayAd from '../components/PartnerStayAd'
import MidnightSunBand, { KESAKUVA } from '../components/MidnightSunBand'
import FAQ, { VILLA_FAQ_BY_LANG } from '../components/FAQ'
import InquiryBand from '../components/InquiryBand'
import RelatedSites, { VERKOSTON_KUVAT } from '../components/RelatedSites'
import KuvienTekijat from '../components/KuvienTekijat'
import Newsletter from '../components/Newsletter'
import FeaturedPartnerSlot from '../components/FeaturedPartnerSlot'
import HomeAdSlots from '../shared/HomeAdSlots'
import { AppPromoHero } from '../components/AppPromo'
import { Nuoli, Osio, OsionOtsikko } from '../components/evOsat'
import { AD_SLOTS } from '../data/adSlots'
import { propertyForVilla } from '../data/properties'
import { getVillas, signatureVillas } from '../lib/villas'
import { getDestinations } from '../lib/destinations'
import { haeHuvilat, useValinta } from '../lib/huvilahaku'
import { withCounts } from '../lib/copyCounts'
import { useLang, useLocalePath } from '../i18n/useLang'
import { COPY } from '../locales/copy'

/** Uutisosio ladataan laiskasti, jotta etusivun nippu ei kanna sen koodia eikä 12 kielen tekstejä. */
const LatestNews = lazy(() => import('../news/LatestNews'))

/** Myydyt mainospaikat näkyvät, tyhjät eivät: "vapaa paikka" -kortteja ei ole (SAANNOT 19). */
const MYYTY = (AD_SLOTS.sponsors ?? []).some(Boolean)

/**
 * Etusivun järjestys: ensin huvila, johon kaikki mahtuvat, sitten kohde, matkan idea, kesä, varaaminen ja kysymykset (Vesa 19.9.2026:
 * yläosan alla on se, mitä lukija tuli hakemaan). Mainoksia on kaksi, ja kumpikin on sen päätöksen vieressä, jota se koskee.
 */
export default function Home() {
  const lang = useLang()
  const to = useLocalePath()
  const c = COPY[lang]
  const [valinta, aseta, loppu] = useValinta()
  const valittu = valinta.henkilot > 0 || valinta.kohde !== ''
  const { lista, tarkka } = haeHuvilat(getVillas(lang), { ...valinta, tyyppi: '' })
  const huvilat = valittu ? lista.slice(0, 4) : signatureVillas(lang)

  return (
    <Page>
      <SEO
        canonicalPath="/"
        keywords={['lapland luxury villas', 'private villa lapland', 'glass roof villa finland', 'aurora villa lapland', 'luxury cabin lapland', 'kakslauttanen']}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: 'LaplandLuxuryVillas',
            url: 'https://laplandluxuryvillas.com',
            logo: 'https://laplandluxuryvillas.com/favicon.svg',
            email: 'private@laplandvibes.com',
            parentOrganization: { '@type': 'Organization', name: 'LaPeso Oy', url: 'https://laplandvibes.com' },
            sameAs: ['https://laplandvibes.com', 'https://laplandstays.com'],
          },
          { '@context': 'https://schema.org', '@type': 'WebSite', url: 'https://laplandluxuryvillas.com', name: 'LaplandLuxuryVillas', publisher: { '@type': 'Organization', name: 'LaPeso Oy' } },
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: VILLA_FAQ_BY_LANG[lang].map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
          },
        ]}
      />

      <div className="lx-alku">
        <Hero />
        <Osio yla="yo" id="huvilat">
          <OsionOtsikko otsikko={c.home.signature.h2} johdanto={c.home.signature.lede}>
            <Link to={to(`/villas/${loppu}`)} className="ev-nappi ev-nappi--toinen">{c.cta.fullCollection}<Nuoli /></Link>
          </OsionOtsikko>
          <FeaturedPartnerSlot placement="home_signature" locale={lang} />
          <HuvilaHaku valinta={valinta} aseta={aseta} lyhyt>
            <div className="lx-haku-loppu max-lg:hidden"><p className="lx-haku-maara">{withCounts(c.pageHero.home.eyebrow, lang)}</p></div>
          </HuvilaHaku>
          {valittu && !tarkka && <EiSopivia />}
          <div className="lx-kortit lx-kortit--rivit" data-maara={huvilat.length}>
            {huvilat.map((v) => <VillaCard key={v.slug} villa={v} />)}
          </div>
          <Link to={to(`/villas/${loppu}`)} className="ev-nappi ev-nappi--toinen mt-4 w-full sm:hidden">{c.cta.fullCollection}<Nuoli /></Link>
        </Osio>
      </div>

      <Osio yla="yo" ala="ilta"><ArcticHouseAd sid="llv_home_after_grid" /></Osio>

      <Osio yla="ilta" ala="yo" id="kohteet">
        <OsionOtsikko otsikko={c.home.destinations.h2} johdanto={c.pageHero.destinations.lede}>
          <Link to={to('/destinations')} className="ev-nappi ev-nappi--toinen">{c.nav.destinations}<Nuoli /></Link>
        </OsionOtsikko>
        <KohdeKortit />
      </Osio>

      <StayPackages yla="yo" ala="ilta" />
      <Osio yla="ilta" ala="yo"><PartnerStayAd sid="home_whole_cabin" /></Osio>
      <MidnightSunBand yla="yo" ala="ilta" />

      <Osio yla="ilta" ala="ilta" id="varaus">
        <OsionOtsikko otsikko={c.home.philosophy.h2} />
        <ol className="lx-vaiheet">
          {c.home.philosophy.items.map((v) => (
            <li key={v.title}>
              <h3>{v.title}</h3>
              <p>{withCounts(v.body, lang)}</p>
            </li>
          ))}
        </ol>
      </Osio>

      <FAQ yla="ilta" ala="yo" />
      <InquiryBand yla="yo" ala="yo" />

      <Osio yla="yo" ala="ilta" className="lx-sovellus"><AppPromoHero /></Osio>
      {MYYTY && <HomeAdSlots config={AD_SLOTS} locale={lang} />}

      <Osio yla="ilta" ala="yo">
        <Suspense fallback={<div style={{ minHeight: 560 }} />}><LatestNews /></Suspense>
      </Osio>

      <RelatedSites yla="yo" ala="yo" />

      <KuvienTekijat
        kumppanit
        kuvat={[
          ETUSIVUN_KUVA,
          ...huvilat.map((v) => ({ kuva: v.image ?? '', kohde: propertyForVilla(v.slug)?.name ?? v.name })),
          MAINOKSEN_KUVA,
          ...getDestinations(lang).map((d) => ({ kuva: d.image ?? '', kohde: d.name })),
          ...VIIKKOJEN_KUVAT,
          KESAKUVA,
          ...VERKOSTON_KUVAT,
        ]}
      />
      <Newsletter yla="yo" />
    </Page>
  )
}
