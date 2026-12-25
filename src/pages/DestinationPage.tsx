import { useParams, Navigate, Link } from 'react-router-dom'
import SEO from '../components/SEO'
import Page from '../components/Page'
import PageHero from '../components/PageHero'
import VillaCard from '../components/VillaCard'
import InquiryBand from '../components/InquiryBand'
import PartnerStayAd from '../components/PartnerStayAd'
import ArcticHouseAd, { MAINOKSEN_KUVA } from '../components/ArcticHouseAd'
import RelatedSites, { VERKOSTON_KUVAT } from '../components/RelatedSites'
import Retket, { retketKohteesta } from '../components/Retket'
import KuvienTekijat from '../components/KuvienTekijat'
import Newsletter from '../components/Newsletter'
import FeaturedPartnerSlot from '../components/FeaturedPartnerSlot'
import { KohteenTiedot, Sijainti, Valo } from '../components/KohdeTiedot'
import { destinationFaqItems, ukkOtsikko } from '../components/DestinationFaq'
import { Kysymykset, Nuoli, Osio, OsionOtsikko } from '../components/evOsat'
import { propertyForVilla } from '../data/properties'
import { SECTION_LABELS as S, s } from '../lib/destinationSections.i18n'
import { destinationBySlug, imagePosition } from '../lib/destinations'
import { villasByDestination } from '../lib/villas'
import { GYG_LINKS } from '../lib/affiliate'
import { trackAffiliateClick } from '../lib/analytics'
import { useSeoTeksti } from '../locales/seo'
import { useLang, useLocalePath } from '../i18n/useLang'
import { COPY } from '../locales/copy'

export default function DestinationPage() {
  const { slug } = useParams<{ slug: string }>()
  const lang = useLang()
  const to = useLocalePath()
  const seo = useSeoTeksti()
  const c = COPY[lang]
  const kohde = slug ? destinationBySlug(slug, lang) : undefined
  if (!kohde) return <Navigate to={to('/destinations')} replace />

  const h2 = seo?.h2 ?? {}
  const huvilat = villasByDestination(kohde.name, lang)
  const retket = retketKohteesta(kohde.slug, lang)
  const kysymykset = destinationFaqItems(kohde.slug, lang)
  const haku = GYG_LINKS(lang).laplandPremium

  return (
    <Page>
      <SEO
        canonicalPath={`/destinations/${kohde.slug}`}
        keywords={[kohde.name, `${kohde.name} luxury villa`, `${kohde.name} aurora`, 'lapland luxury accommodation']}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'TouristDestination',
            name: `${kohde.name}, Finnish Lapland`,
            description: kohde.position,
            url: `https://laplandluxuryvillas.com/destinations/${kohde.slug}`,
            includesAttraction: kohde.highlights.map((h) => ({ '@type': 'TouristAttraction', name: h })),
          },
          ...(kysymykset.length
            ? [{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: kysymykset.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }]
            : []),
        ]}
      />

      <PageHero
        kuva={kohde.image ?? ''}
        kuvaAlt={kohde.name}
        kohta={imagePosition(kohde.image)}
        murut={[{ nimi: c.cta.home, to: to('/') }, { nimi: c.nav.destinations, to: to('/destinations') }, { nimi: kohde.name }]}
        title={kohde.name}
        lead={kohde.position}
      >
        <div className="lx-teko">
          <Link to={to(`/villas/?place=${kohde.slug}`)} className="ev-nappi ev-nappi--teko">{c.cta.browseCollection}<Nuoli /></Link>
          <Link to={to('/private-inquiry')} className="ev-nappi ev-nappi--toinen">{c.cta.beginPrivateInquiry}</Link>
        </div>
      </PageHero>

      <Osio yla="yo" ala="yo">
        <div className="lx-palstat lx-palstat--leveavasen">
          <div className="lx-paneeli lx-teksti">
            {kohde.copy.map((k) => <p key={k}>{k}</p>)}
          </div>
          <div className="lx-paneeli">
            <h2>{c.destinationPage.highlights}</h2>
            <ul className="lx-pallot">{kohde.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
          </div>
        </div>
      </Osio>

      {huvilat.length > 0 && (
        <Osio yla="yo" ala="ilta" id="huvilat">
          <OsionOtsikko otsikko={h2.huvilat}>
            <Link to={to('/villas')} className="ev-nappi ev-nappi--toinen">{c.destinationPage.fullCollection}<Nuoli /></Link>
          </OsionOtsikko>
          <FeaturedPartnerSlot placement="destination_villas" locale={lang} />
          <div className="lx-kortit" data-maara={huvilat.length}>{huvilat.map((v) => <VillaCard key={v.slug} villa={v} selaus />)}</div>
        </Osio>
      )}

      <Osio yla="ilta" ala="yo" id="perille">
        <OsionOtsikko otsikko={h2.sijainti} johdanto={s(S.locLede, lang)} />
        <div className="lx-palstat lx-palstat--leveavasen">
          <div className="lx-paneeli"><KohteenTiedot kohde={kohde} /></div>
          <div className="lx-paneeli"><Sijainti slug={kohde.slug} /></div>
        </div>
      </Osio>

      <Osio yla="yo" ala="yo" id="valo">
        <OsionOtsikko otsikko={h2.valo} johdanto={s(S.seasonLede, lang)} />
        <div className="lx-paneeli"><Valo slug={kohde.slug} /></div>
      </Osio>

      <Osio yla="yo" ala="ilta" id="retket">
        <OsionOtsikko otsikko={h2.retket} johdanto={retket.length ? s(S.expLede, lang) : s(S.expNoneNote, lang)}>
          {retket.length === 0 && (
            <a href={haku} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('gyg', `destination_search:${kohde.slug}`, haku)} className="ev-nappi ev-nappi--toinen">
              {s(S.expNoneCta, lang)}<Nuoli suunta="ulos" />
            </a>
          )}
        </OsionOtsikko>
        {retket.length > 0 ? <Retket retket={retket} sid={`dest_${kohde.slug}`} /> : (
          <a href={haku} target="_blank" rel="sponsored nofollow noopener" className="ev-nappi ev-nappi--toinen w-full lg:hidden">{s(S.expNoneCta, lang)}<Nuoli suunta="ulos" /></a>
        )}
      </Osio>

      <Osio yla="ilta" ala="yo">
        {kohde.slug === 'levi' ? <ArcticHouseAd sid="llv_levi_after_intro" /> : <PartnerStayAd sid={`destination_${kohde.slug}`} />}
      </Osio>

      {kysymykset.length > 0 && (
        <Osio yla="yo" ala="yo" id="kysymykset">
          <OsionOtsikko otsikko={ukkOtsikko(lang)} />
          <Kysymykset items={kysymykset} />
        </Osio>
      )}

      <InquiryBand yla="yo" ala="ilta" otsikko={h2.kysy} teksti={c.destinationPage.inquiryBody} />
      <RelatedSites yla="ilta" ala="yo" />

      <KuvienTekijat
        kumppanit
        kuvat={[
          { kuva: kohde.image ?? '', kohde: kohde.name },
          ...huvilat.map((v) => ({ kuva: v.image ?? '', kohde: propertyForVilla(v.slug)?.name ?? v.name })),
          kohde.slug === 'levi' ? MAINOKSEN_KUVA : null,
          ...VERKOSTON_KUVAT,
        ]}
      />
      <Newsletter yla="yo" />
    </Page>
  )
}
