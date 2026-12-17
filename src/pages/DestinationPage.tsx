import { useParams, Navigate, Link } from 'react-router-dom'
import { Plane, Compass, ArrowLeft, ArrowUpRight } from 'lucide-react'
import SEO from '../components/SEO'
import Page from '../components/Page'
import VillaCard from '../components/VillaCard'
import InquiryBand from '../components/InquiryBand'
import PartnerStayAd from '../components/PartnerStayAd'
import CabinCarousel from '../components/CabinCarousel'
import DestinationFacts from '../components/DestinationFacts'
import DestinationFaq, { destinationFaqItems } from '../components/DestinationFaq'
import { DestinationLocator, DestinationSeason, DestinationExperiences } from '../components/DestinationPlanner'
import { SECTION_LABELS, s } from '../lib/destinationSections.i18n'
import RelatedSites from '../components/RelatedSites'
import NewsletterSection from '../components/NewsletterSection'
import PhotoCredit from '../components/PhotoCredit'
import { creditFor } from '../data/photoCredits'
import FeaturedPartnerSlot from '../components/FeaturedPartnerSlot'
import ArcticHouseAd from '../components/ArcticHouseAd'

const AHS_PREVIEW = import.meta.env.VITE_AHS_PREVIEW === '1'

/** Split long prose into short paragraphs of one or two sentences (no translation changes). */
function lueKappaleet(text: string): string[] {
  const parts = text.split(/(?<=[.!?])\s+/).filter(Boolean)
  const out: string[] = []
  for (let i = 0; i < parts.length; i += 2) out.push(parts.slice(i, i + 2).join(' '))
  return out.length ? out : [text]
}
import { propertyForVilla, bestGoogleRated, editorialPickNote } from '../data/properties'
import { destinationBySlug, imagePosition } from '../lib/destinations'
import { villasByDestination } from '../lib/villas'
import { useLang, useLocalePath } from '../i18n/useLang'
import { COPY } from '../locales/copy'
import { getDestinationTitleSuffix } from '../lib/pageSeo'
import { destinationTitle, destinationDescription } from '../lib/detailMeta.mjs'
import { ownCopy } from '../lib/villaI18n'

export default function DestinationPage() {
  const { slug } = useParams<{ slug: string }>()
  const lang = useLang()
  const dest = slug ? destinationBySlug(slug, lang) : undefined
  const to = useLocalePath()
  const c = COPY[lang]

  if (!dest) return <Navigate to={to('/destinations')} replace />

  const villas = villasByDestination(dest.name, lang)
  // Most destinations list only one or two villas, so `bestGoogleRated` returns
  // null here more often than not — correct, and left alone: a mark awarded to
  // an unopposed card would claim a comparison that never happened.
  const villaPick = bestGoogleRated(villas.map((v) => propertyForVilla(v.slug)))
  const villaPickNote = editorialPickNote(c.editorial, villaPick, lang)
  // Built once: the visible list and the FAQPage schema must be the same text.
  const faqItems = destinationFaqItems(dest.slug, lang)

  return (
    <Page>
      {/* Title and description from the composer the prerender generator uses too
          (detailMeta.mjs), so the static HTML and the hydrated page say the same. */}
      <SEO
        title={destinationTitle(dest.name, getDestinationTitleSuffix(lang))}
        description={destinationDescription({
          position: dest.position,
          auroraNote: dest.auroraNote,
          more: ownCopy('destinations', dest.slug, lang, dest.copy),
          lang,
        })}
        canonicalPath={`/destinations/${dest.slug}`}
        keywords={[dest.name, `${dest.name} luxury villa`, `${dest.name} aurora`, 'lapland luxury accommodation']}
        jsonLd={[
          {
            '@context': 'https://schema.org',
            '@type': 'TouristDestination',
            name: `${dest.name}, Finnish Lapland`,
            description: dest.position,
            url: `https://laplandluxuryvillas.com/destinations/${dest.slug}`,
            geo: { '@type': 'AdministrativeArea', addressCountry: 'FI' },
            includesAttraction: dest.highlights.map((h) => ({ '@type': 'TouristAttraction', name: h })),
          },
          {
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: c.cta.home, item: 'https://laplandluxuryvillas.com/' },
              { '@type': 'ListItem', position: 2, name: c.destinationPage.backLink, item: 'https://laplandluxuryvillas.com/destinations' },
              { '@type': 'ListItem', position: 3, name: dest.name, item: `https://laplandluxuryvillas.com/destinations/${dest.slug}` },
            ],
          },
          ...(faqItems.length
            ? [{
                '@context': 'https://schema.org',
                '@type': 'FAQPage',
                mainEntity: faqItems.map((f) => ({
                  '@type': 'Question',
                  name: f.q,
                  acceptedAnswer: { '@type': 'Answer', text: f.a },
                })),
              }]
            : []),
        ]}
      />

      {/* HERO, model C (Vesa 2026-10-01, every hero on this site): the photograph
          whole and clean in its own band, with its source line in the corner; the
          back link, eyebrow, name and one-line position under it on the page's own
          ground. Until 1.10. the words sat on the lower half of the photograph under
          an 85 % wash, which buried the place the page is about. The hero had no
          source line at all before this, although most destination photographs are
          Commons CC BY files: only the season pair further down carried one. */}
      <section className="bg-[color:var(--color-deep-night)]">
       <div className="relative lg:flex lg:items-center lg:min-h-[500px] xl:min-h-[560px] 2xl:min-h-[600px]">
        <div
          className="relative h-[42svh] min-h-[240px] sm:h-[380px] md:h-[440px] lg:absolute lg:inset-0 lg:h-auto lg:min-h-0 overflow-hidden"
          data-lv-tp-tausta="hero"
          style={{ background: dest.imageGradient }}
        >
          {dest.image && (
            <img
              src={dest.image}
              alt={`${dest.name}, Finnish Lapland`}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              style={{ objectPosition: imagePosition(dest.image) }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}
          {/* From lg the words lie on the photograph (Vesa 18.10.2026, network rule 3.10.):
              one horizontal fade on their side and a short fade into the page. The fade runs
              to 65 %, past the end of the 44 rem column (61 % of a 1440 px screen):
              at 55 % the heroteksti gate measured 12 px eyebrows down to 4.1:1. */}
          <div aria-hidden="true" className="hidden lg:block absolute inset-0 bg-gradient-to-r from-[#0F172A]/90 via-[#0F172A]/75 via-65% to-transparent pointer-events-none" />
          <div aria-hidden="true" className="hidden lg:block absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0F172A] to-transparent pointer-events-none" />
          {dest.image && <PhotoCredit credit={creditFor(dest.image)} />}
        </div>
        <div className="relative z-10 w-full mx-auto max-w-6xl px-5 sm:px-7 pt-7 sm:pt-9 pb-4 lg:py-16 lg:pointer-events-none">
         <div className="text-center lg:text-left lg:max-w-[44rem] lg:pointer-events-auto">
          {/* 🔴 `flex w-fit`, not `inline-flex`: the eyebrow below is an inline
              <span>, so an inline-level back link sat on the SAME line as it
              and the hero read "← KOHTEETKOHDE · SUOMEN LAPPI" (Vesa 2026-08-02).
              `mb-8` cannot separate two inline boxes on one line. VillaDetail
              only escaped this because a block <div> follows its link; both
              heroes now use the same shape so it cannot come back. */}
          <Link
            to={to('/destinations')}
            className="flex w-fit mx-auto lg:mx-0 items-center gap-2 text-[11px] tracking-[0.22em] uppercase font-body text-[color:var(--color-bone)]/80 hover:text-[color:var(--color-brass)] mb-6"
          >
            <ArrowLeft size={14} className="text-[color:var(--color-brass)]" /> {c.destinationPage.backLink}
          </Link>
          <span className="eyebrow inline-flex w-fit items-center text-[color:var(--color-brass)]">{c.destinationPage.eyebrow}</span>
          <h1 className="mt-3 font-heading text-4xl sm:text-6xl md:text-7xl text-[color:var(--color-snow)] leading-[1.05] break-words">
            {dest.name}
          </h1>
          <p className="mt-5 max-w-3xl mx-auto w-fit text-left lg:mx-0 lg:w-auto text-lg sm:text-xl text-[color:var(--color-bone)]/90 font-body leading-relaxed">
            {dest.position}
          </p>
         </div>
        </div>
       </div>
      </section>

      {/* INTRO + FACTS: short paragraphs and separate cards, not one text wall */}
      <section className="bg-[color:var(--color-deep-night)] py-12 md:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-7 grid lg:grid-cols-[1.55fr,1fr] gap-8 lg:gap-12 items-start">
          <div className="space-y-4 font-body leading-relaxed">
            {dest.copy.flatMap((para, pi) => lueKappaleet(para).map((chunk, ci) => (
              <p key={`${pi}-${ci}`} className={pi === 0 && ci === 0 ? 'text-lg sm:text-xl text-[color:var(--color-snow)] leading-relaxed' : 'text-[color:var(--color-bone)]/85 leading-relaxed'}>
                {chunk}
              </p>
            )))}
          </div>
          <aside className="grid gap-4">
            <div className="card-onyx p-5">
              <div className="eyebrow text-[color:var(--color-bone)]/75 mb-2 inline-flex items-center gap-2">
                <Plane size={12} /> {c.destinationPage.arrival}
              </div>
              <p className="text-[color:var(--color-bone)]/85 font-body text-sm leading-relaxed">{dest.arrival}</p>
            </div>
            <div className="card-onyx p-5">
              <div className="eyebrow text-[color:var(--color-bone)]/75 mb-2 inline-flex items-center gap-2">
                <Compass size={12} /> {c.destinationPage.aurora}
              </div>
              <p className="text-[color:var(--color-bone)]/85 font-body text-sm leading-relaxed">{dest.auroraNote}</p>
            </div>
            <div className="card-onyx p-5">
              <div className="eyebrow text-[color:var(--color-bone)]/75 mb-2">{c.destinationPage.highlights}</div>
              <ul className="space-y-2">
                {dest.highlights.map((h) => (
                  <li key={h} className="relative pl-3.5 text-[color:var(--color-bone)]/85 font-body text-sm leading-relaxed before:absolute before:left-0 before:content-['·'] before:text-[color:var(--color-brass)]">
                    {h}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Arctic House Prestige preview (hidden in production until approved). */}
      {dest.slug === 'levi' && AHS_PREVIEW && (
        <section className="bg-[color:var(--color-deep-night)] pb-8 md:pb-12">
          <div className="mx-auto max-w-4xl px-5 sm:px-7">
            <ArcticHouseAd sid="llv_levi_after_intro" />
          </div>
        </section>
      )}

      {/* 🔴 Vesa 2026-08-02, asked what these pages still lacked, put images
          first: "vain hero on kuva". The page shows this country in its two
          opposite lights — which is also what the seasonal band below is
          about, so the picture and the data argue the same point.

          🔴🔴 ONE PHOTOGRAPH, ONE PLACE ON THE PAGE (Vesa 2026-09-20: "sama
          kuva hero ja sivulla alempana, yksi kuva vain yhden kerran"). The
          hero renders `dest.image`, which is `seasonal(winter, summer)`, so
          printing BOTH seasons here repeated whichever one was already the
          hero — in September the Saariselkä reindeer filled the hero and then
          appeared again below as "light season". This figure now shows the
          season the hero is NOT showing, so each photograph appears exactly
          once and both lights are still on the page.

          Decorative (alt=""): the caption states the season, the section under
          it states the light in hours, and neither needs a screen reader to
          hear a description of a photograph. */}
      <section className="bg-[color:var(--color-deep-night)] pb-4 md:pb-8">
        <div className="mx-auto max-w-6xl px-5 sm:px-7">
          {/* One figure after the filter below, so no 2-up grid. */}
          <div className="grid gap-3 sm:gap-5">
            {([['winter', s(SECTION_LABELS.capWinter, lang)], ['summer', s(SECTION_LABELS.capSummer, lang)]] as const)
              .filter(([season]) => (season === 'winter' ? dest.imageWinter : dest.imageSummer) !== dest.image)
              .map(([season, caption]) => (
              <figure key={season} className="m-0">
                <div className="relative aspect-[16/10] overflow-hidden bg-[color:var(--color-onyx)]">
                  <img
                    src={season === 'winter' ? dest.imageWinter : dest.imageSummer}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: imagePosition(season === 'winter' ? dest.imageWinter : dest.imageSummer) }}
                    className="w-full h-full object-cover"
                  />
                  <PhotoCredit credit={creditFor(season === 'winter' ? dest.imageWinter : dest.imageSummer)} />
                </div>
                {caption && (
                  <figcaption className="mt-2 text-[11px] tracking-[0.14em] uppercase font-body text-[color:var(--color-bone)]/60">
                    {caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Sourced facts from the network's per-municipality registry. Added
          2026-08-01: the page had two paragraphs and a sidebar and nothing a
          reader could check, which is what "ei tietoa ja ihan keskeneräiset"
          meant. Every number here links to the official page it came from. */}
      <DestinationFacts slug={dest.slug} />

      {/* Where it sits, and when to come — the other two things Vesa named. */}
      <DestinationLocator slug={dest.slug} />
      <DestinationSeason slug={dest.slug} />

      {/* VILLAS IN THIS DESTINATION */}
      {villas.length > 0 && (
        <section className="bg-[color:var(--color-onyx)] py-16 md:py-24 border-y border-[color:var(--color-mist)]/60">
          <div className="mx-auto max-w-7xl px-5 sm:px-7">
            <div className="flex flex-col items-center text-center gap-6 mb-12 lg:flex-row lg:items-end lg:justify-between lg:text-left">
              <div>
                <span className="eyebrow">{c.badges.villasIn(dest.name)}</span>
                <h2 className="mt-4 font-heading text-3xl md:text-4xl text-[color:var(--color-snow)] leading-[1.1]">
                  {c.destinationPage.villasHereH2(villas.length)}
                </h2>
              </div>
              <Link
                to={to('/villas')}
                className="lv-tap inline-flex items-center gap-2 text-[color:var(--color-brass)] hover:text-[color:var(--color-brass-bright)] text-[12px] tracking-[0.22em] uppercase font-body group"
              >
                {c.destinationPage.fullCollection}
                <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </Link>
            </div>
            {/* Myytävä Esittelykumppani-paikka kohteen villalistan kärjessä
                (KKV: merkitty mainokseksi). Tyhjänä = kanoninen vaalea
                house-ad; muilla kuin fi/en/sv ei renderöidy mitään. */}
            <FeaturedPartnerSlot placement="destination_villas" locale={lang} />

            <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
              {villas.map((v) => (
                <VillaCard key={v.slug} villa={v} pickProperty={villaPick} pickNote={villaPickNote} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Something to actually book in the place itself. Until now "highlights"
          was a list of words with no link behind any of them. */}
      <DestinationExperiences slug={dest.slug} name={dest.name} />

      {/* Partner stay — Lomarengas whole-cabin alternative (covers all of Lapland). */}
      <section className="bg-[color:var(--color-deep-night)] py-16 md:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-7">
          <PartnerStayAd sid={`destination_${dest.slug}`} />
          <CabinCarousel sid={`destination_${dest.slug}`} />
        </div>
      </section>

      <InquiryBand title={c.destinationPage.inquiryTitle(dest.name)} body={c.destinationPage.inquiryBody} />

      {/* Sibling sites, including family itineraries and aurora activities —
          a destination page is where a reader wants the rest of the trip. */}
      {/* Generated from the facts registry, so an answer cannot drift out of
          step with the number it restates. Same array feeds the JSON-LD. */}
      <DestinationFaq slug={dest.slug} />

      <RelatedSites />

      <NewsletterSection />
    </Page>
  )
}
