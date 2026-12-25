import { useParams, Link, Navigate } from 'react-router-dom'
import SEO from '../components/SEO'
import Page from '../components/Page'
import PageHero from '../components/PageHero'
import VillaCard from '../components/VillaCard'
import InquiryBand from '../components/InquiryBand'
import KuvienTekijat from '../components/KuvienTekijat'
import Newsletter from '../components/Newsletter'
import FeaturedPartnerSlot from '../components/FeaturedPartnerSlot'
import { Nuoli, Osio, Ruudut } from '../components/evOsat'
import { propertyForVilla, ctaPromisesProperty } from '../data/properties'
import { creditFor } from '../data/photoCredits'
import { villaGallery } from '../data/villaImages'
import { buildAffiliateUrl } from '../lib/affiliate'
import { destinationBySlug, imagePosition } from '../lib/destinations'
import { kohdeTunnus } from '../lib/huvilahaku'
import { villaBySlug, getVillas } from '../lib/villas'
import { useSeoTeksti } from '../locales/seo'
import { useLang, useLocalePath } from '../i18n/useLang'
import { COPY } from '../locales/copy'
import Kuva from '../components/Kuva'

/**
 * Yläkuva on hotellin oma kuva. Levin Iglutista on vain pieni kuva, joten sen yläosassa on revontulet Levin yllä, ja hotellin kuva on alempana.
 */
const YLAKUVA: Record<string, string> = { 'levin-iglut-golden-crown': '/images/levi-revontulet.webp' }

export default function VillaDetail() {
  const { slug } = useParams<{ slug: string }>()
  const lang = useLang()
  const to = useLocalePath()
  const seo = useSeoTeksti()
  const villa = slug ? villaBySlug(slug, lang) : undefined
  const c = COPY[lang]
  if (!villa) return <Navigate to={to('/villas')} replace />

  const d = c.villaDetailPage
  const kohde = destinationBySlug(kohdeTunnus(villa.destination), lang)
  const hotelli = propertyForVilla(villa.slug)
  const oma = YLAKUVA[villa.slug]
  const ylakuva = oma ?? villa.image ?? ''
  const huom = creditFor(ylakuva)?.inPictureKey
  const kuvat = villaGallery(villa.imageKey).filter((k) => k !== ylakuva).slice(0, 4)
  // Sembon hotellisivulla on yksi kiinteä päivä. Kun se on täynnä, paikkakunnan lista, jossa on kalenteri, auttaa eteenpäin (Vesa 19.9.2026).
  const lahella = hotelli ? buildAffiliateUrl({ partner: 'hotels', sid: `villa_${villa.slug.split('-')[0]}_area`, destination: hotelli.city, lang }) : null
  // Ensin sama kohde, sitten muut. Neljä korttia täyttää rivin.
  const muut = getVillas(lang)
    .filter((v) => v.slug !== villa.slug)
    .sort((a, b) => Number(b.destination === villa.destination) - Number(a.destination === villa.destination))
    .slice(0, 4)

  return (
    <Page>
      <SEO
        canonicalPath={`/villas/${villa.slug}`}
        keywords={[villa.name, hotelli?.name ?? villa.name, villa.destination]}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'LodgingBusiness',
          name: villa.name,
          description: `${villa.tagline} ${villa.copy[0]}`,
          address: { '@type': 'PostalAddress', addressLocality: villa.destination, addressCountry: 'FI' },
          amenityFeature: villa.signature.map((s) => ({ '@type': 'LocationFeatureSpecification', name: s })),
        }}
      />

      <PageHero
        kuva={ylakuva}
        kuvaAlt={huom ? c.photo[huom] : oma ? villa.destination : `${villa.name}, ${villa.destination}`}
        murut={[{ nimi: c.cta.home, to: to('/') }, { nimi: c.nav.villas, to: to('/villas') }, { nimi: villa.name }]}
        title={villa.name}
        lead={villa.tagline}
      >
        {huom && <p className="lx-huvila-huom">{c.photo[huom]}</p>}
        <Ruudut
          tiedot={[
            { nimi: c.destinationsPage.destinationLabel, arvo: villa.destination },
            { nimi: d.sleeps, arvo: villa.sleeps },
          ]}
        />
        <div className="lx-teko">
          <a href={villa.bookingUrl} target="_blank" rel="sponsored nofollow noopener" className="ev-nappi ev-nappi--teko">
            {ctaPromisesProperty(hotelli, lang) ? d.viewRates : c.cta.viewOptions}<Nuoli suunta="ulos" />
          </a>
          <Link to={to('/private-inquiry')} className="ev-nappi ev-nappi--toinen">{d.orSendInquiry}</Link>
        </div>
      </PageHero>

      <Osio yla="yo" ala="yo">
        <FeaturedPartnerSlot placement="villa_detail" locale={lang} />
        <div className={`lx-palstat${kuvat.length === 1 ? ' lx-palstat--kolme' : ''}`}>
          <div className="lx-paneeli">
            <h2>{seo?.h2?.tiedot}</h2>
            <ul className={`lx-pallot${kuvat.length === 1 ? '' : ' lx-pallot--kaksi'}`}>{villa.signature.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
          <div className="lx-paneeli">
            <div className="lx-teksti">
              <p>{villa.copy[0]}</p>
              <p>{villa.copy[1]}</p>
            </div>
            {lahella && <a href={lahella} target="_blank" rel="sponsored nofollow noopener" className="ev-linkki mt-5">{c.cta.nearbyStays}<Nuoli suunta="ulos" /></a>}
          </div>
          {/* Yksi kuva ei täytä omaa riviään, joten se on tietojen vieressä. */}
          {kuvat.length === 1 && <div className="lx-paneeli lx-paneeli--kuva"><Kuva src={kuvat[0]} alt={hotelli?.name ?? villa.name} koko="kolmannes" /></div>}
        </div>
      </Osio>

      {kuvat.length > 1 && (
        <Osio yla="yo" ala="yo">
          <ul className="lx-galleria" data-maara={kuvat.length}>
            {kuvat.map((k) => <li key={k}><Kuva src={k} alt={hotelli?.name ?? villa.name} koko={kuvat.length === 2 ? 'puolikas' : kuvat.length === 3 ? 'kolmannes' : 'neljannes'} /></li>)}
          </ul>
        </Osio>
      )}

      {kohde && (
        <Osio yla="yo" ala="ilta">
          <div className="ev-paneeli ev-jako">
            <div className="ev-jako-kuva">{kohde.image && <Kuva src={kohde.image} alt={kohde.name} koko="puolikas" kohta={imagePosition(kohde.image)} />}</div>
            <div className="ev-jako-teksti ev-jako-teksti--vasen">
              <h2 className="ev-h2">{kohde.name}</h2>
              <p>{kohde.position}</p>
              <dl className="lx-rivit w-full">
                <div><dt>{c.badges.arrival}</dt><dd>{kohde.arrival}</dd></div>
                <div><dt>{c.badges.aurora}</dt><dd>{kohde.auroraNote}</dd></div>
              </dl>
              <Link to={to(`/destinations/${kohde.slug}`)} className="ev-nappi ev-nappi--toinen">{d.readProfile(kohde.name)}<Nuoli /></Link>
            </div>
          </div>
        </Osio>
      )}

      <InquiryBand yla="ilta" ala="yo" otsikko={seo?.h2?.kysy} teksti={d.inquiryBody} />

      <Osio yla="yo" ala="yo">
        <header className="ev-ots"><div><h2>{seo?.h2?.muut}</h2></div></header>
        <div className="lx-kortit lx-kortit--rivit" data-maara={muut.length}>{muut.map((v) => <VillaCard key={v.slug} villa={v} />)}</div>
      </Osio>

      <KuvienTekijat
        kumppanit
        kuvat={[
          oma ? { kuva: ylakuva, kohde: villa.destination } : { kuva: ylakuva, kohde: hotelli?.name ?? villa.name },
          ...kuvat.map((k) => ({ kuva: k, kohde: hotelli?.name ?? villa.name })),
          kohde && { kuva: kohde.image ?? '', kohde: kohde.name },
          ...muut.map((v) => ({ kuva: v.image ?? '', kohde: propertyForVilla(v.slug)?.name ?? v.name })),
        ]}
      />
      <Newsletter yla="yo" />
    </Page>
  )
}
