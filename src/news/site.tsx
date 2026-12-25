/**
 * Uutisosion sivustosovitin, laplandluxuryvillas.com. Tietomalli, kortit, artikkelipohja ja portti ovat samat kuin laplandskiresorts.comissa
 * ja laplandvibes.comin artikkeleissa (sääntö 106). Vain tämä tiedosto, embeds.tsx ja i18n/ tuntevat sivuston.
 *
 *  1. Yläpalkki ja alaosa tulevat App.tsx:stä, joten NewsChrome on vain sivun runko (.lx, tumma pohja) ja osion juuri (.nw).
 *  2. Otsikko, kuvaus, kanoninen osoite ja hreflang sivuston omalla <SEO>-osalla. Otsikko ja kuvaus tulevat tiedostosta locales/seo/<kieli>.json.
 *  3. Murupolun JSON-LD:n ja jakokuvan kirjoittaa esirenderöinti (scripts/_prerender_routes.mjs, routes.json), ei tämä.
 */
import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/SEO'
import Newsletter from '../components/Newsletter'
import Page from '../components/Page'
import { useLang, useLocalePath } from '../i18n/useLang'
import { COPY } from '../locales/copy'
import SiteNotFound from '../pages/NotFound'
import type { NewsBlock, NewsMeta } from './types'
import { ScaleFigure } from './embeds'
import { renderFactsEmbed } from './factsEmbeds'
import './news.css'
import './lisat.css'
import './mitat.css'
import { renderKuvaEmbed } from './kuvaEmbed'
import { renderActionEmbed } from './actionEmbed'

export const SITE = {
  name: 'LaplandLuxuryVillas',
  origin: 'https://laplandluxuryvillas.com',
  /** Osion polku ilman kieliprefiksiä. Sama arvo scripts/news-prerender.mjs:ssä. */
  path: '/news',
  /** Osion etusivun lopun linkki (i18n index.allRoutes): kaikki huvilat. */
  allRoutesPath: '/villas',
} as const

/** Sivuston omat sivut jutun jälkeen, samat nimet kuin yläpalkissa. */
function MorePages() {
  const lang = useLang()
  const to = useLocalePath()
  const c = COPY[lang].nav
  const items = [
    { href: '/villas', label: c.villas },
    { href: '/suites', label: c.suites },
    { href: '/destinations', label: c.destinations },
    { href: '/experiences', label: c.experiences },
    { href: '/midnight-sun', label: c.midnightSun },
    { href: '/private-inquiry', label: c.privateInquiry },
  ]
  return (
    <nav className="nw-morepages" aria-label={SITE.name}>
      <div className="nw-wrap">
        <ul>
          {items.map((i) => (
            <li key={i.href}><Link to={to(i.href)}>{i.label}</Link></li>
          ))}
        </ul>
      </div>
    </nav>
  )
}

export function NewsChrome({ children }: { current: string; children: ReactNode }) {
  return (
    <Page>
      <div className="nw">
        {children}
        <MorePages />
      </div>
      <Newsletter />
    </Page>
  )
}

export function useNewsHead(m: {
  title: string
  description: string
  path: string
  image?: string
  breadcrumbs: { name: string; path: string }[]
  jsonLd?: unknown[]
}): ReactNode {
  const items = (m.jsonLd ?? []) as object[]
  return (
    <SEO
      title={m.title}
      description={m.description}
      canonicalPath={m.path}
      jsonLd={items.length === 1 ? items[0] : ({ '@context': 'https://schema.org', '@graph': items } as object)}
    />
  )
}

export function renderEmbed(block: Extract<NewsBlock, { t: 'embed' }>, meta: NewsMeta): ReactNode {
  const action = renderActionEmbed(block, meta)
  if (action) return action
  const kuva = renderKuvaEmbed(block, meta)
  if (kuva) return kuva
  const facts = renderFactsEmbed(block, meta)
  if (facts) return facts
  const cfg = meta.embeds?.[block.id]
  if (cfg?.type === 'scale') return <ScaleFigure config={cfg} block={block} />
  return null
}

/** Tällä sivustolla ei ole jutun alle tulevaa mainosruudukkoa. */
export function NewsAds(_: { meta: NewsMeta }) {
  return null
}

export function NotFoundPage() {
  return <SiteNotFound />
}
