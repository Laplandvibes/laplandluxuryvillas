import SEO from '../components/SEO'
import Page from '../components/Page'
import PageHero from '../components/PageHero'
import HuvilaHaku, { EiSopivia } from '../components/HuvilaHaku'
import VillaCard from '../components/VillaCard'
import PartnerStayAd from '../components/PartnerStayAd'
import InquiryBand from '../components/InquiryBand'
import KuvienTekijat from '../components/KuvienTekijat'
import Newsletter from '../components/Newsletter'
import FeaturedPartnerSlot from '../components/FeaturedPartnerSlot'
import { Osio, OsionOtsikko } from '../components/evOsat'
import { propertyForVilla } from '../data/properties'
import { getVillas, type VillaCategory } from '../lib/villas'
import { haeHuvilat, useValinta } from '../lib/huvilahaku'
import { useLang, useLocalePath } from '../i18n/useLang'
import { COPY } from '../locales/copy'

/** Revontulet lasikaton takana sängystä katsottuna, Aurora Villagen oma kuva. Hotellin kortti alkaa eri kuvasta. */
const KUVA = '/images/villas/auroraVillage-sembo-5.webp'

export default function Villas() {
  const lang = useLang()
  const to = useLocalePath()
  const c = COPY[lang]
  const kaikki = getVillas(lang)
  const [valinta, aseta] = useValinta()
  const { lista, tarkka } = haeHuvilat(kaikki, valinta)

  // Vain ne tyypit, joissa on huviloita: tyhjä vaihtoehto näyttäisi siltä, että huviloita on mutta niitä ei näytetä.
  const TYYPIT: { id: VillaCategory; nimi: string }[] = [
    { id: 'glass-roof', nimi: c.villasPage.filters.glassRoof },
    { id: 'designer-suite', nimi: c.villasPage.filters.designerSuite },
    { id: 'alpine-chalet', nimi: c.villasPage.filters.alpineChalet },
    { id: 'lakeside-retreat', nimi: c.villasPage.filters.lakeside },
  ]
  const tyypit = [{ id: '' as const, nimi: c.villasPage.filters.all }, ...TYYPIT.filter((t) => kaikki.some((v) => v.category === t.id))]
  const kohteita = new Set(lista.map((v) => v.destination)).size

  return (
    <Page>
      <SEO
        canonicalPath="/villas"
        keywords={['lapland villa rental', 'glass roof villa lapland', 'luxury villas finland', 'aurora cabin lapland', 'kakslauttanen']}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: c.pageHero.villas.title,
          url: 'https://laplandluxuryvillas.com/villas',
          mainEntity: {
            '@type': 'ItemList',
            numberOfItems: kaikki.length,
            itemListElement: kaikki.map((v, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              item: { '@type': 'LodgingBusiness', name: v.name, description: v.tagline, address: { '@type': 'PostalAddress', addressLocality: v.destination, addressCountry: 'FI' } },
            })),
          },
        }}
      />

      <PageHero kuva={KUVA} kuvaAlt={c.photo.heroAlt.villas} murut={[{ nimi: c.cta.home, to: to('/') }, { nimi: c.nav.villas }]} title={c.pageHero.villas.title} lead={c.pageHero.villas.lede} />

      <Osio yla="yo" ala="yo" id="huvilat">
        <FeaturedPartnerSlot placement="villas_collection" locale={lang} />
        <HuvilaHaku valinta={valinta} aseta={aseta}>
          <ul className="lx-tyypit">
            {tyypit.map((t) => (
              <li key={t.id}>
                <button type="button" aria-pressed={valinta.tyyppi === t.id} onClick={() => aseta({ tyyppi: t.id })}>{t.nimi}</button>
              </li>
            ))}
          </ul>
        </HuvilaHaku>
        {!tarkka && <EiSopivia />}
        {/* Montako majoitusta valintaan sopii. Yhden majoituksen lause olisi eri muodossa, joten silloin kortti riittää. */}
        <p className="sr-only" aria-live="polite">{lista.length > 1 ? c.pageHero.home.eyebrow.replace('{nFig}', String(lista.length)).replace('{mFig}', String(kohteita)) : lista[0]?.name}</p>
        <div className="lx-kortit" data-maara={lista.length}>
          {lista.map((v) => <VillaCard key={v.slug} villa={v} selaus />)}
        </div>
      </Osio>

      <Osio yla="yo" ala="ilta">
        <OsionOtsikko otsikko={c.villasPage.leadTitle} johdanto={c.villasPage.leadP1} />
        <PartnerStayAd sid="villas_collection" />
      </Osio>

      <InquiryBand yla="ilta" ala="yo" otsikko={c.villasPage.inquiryTitle} teksti={c.villasPage.inquiryBody} />

      <KuvienTekijat kumppanit kuvat={[{ kuva: KUVA, kohde: 'Aurora Village Ivalo' }, ...kaikki.map((v) => ({ kuva: v.image ?? '', kohde: propertyForVilla(v.slug)?.name ?? v.name }))]} />
      <Newsletter yla="yo" />
    </Page>
  )
}
