import AdUnit from '../shared/ads/AdUnit'
import arctichousePrestige from '../data/partners/arctichouse'
import { useLang } from '../i18n/useLang'
import { sisterHref } from '../lib/sisterHref'
import { trackAffiliateClick } from '../lib/analytics'

/**
 * Arctic House Prestige, maksettu paikka: etusivulla huviloiden jälkeen ja Levin sivulla. Kumppani on hyväksynyt tekstin ja ulkoasun
 * (17.12.2026), joten niihin ei kosketa. Kuvatieto on sivun lopun tekijäluettelossa.
 */
/** Sama kuvaaja joka kielellä, ilman sanaa "Kuva": luettelon otsikko kertoo sen jo. */
export const MAINOKSEN_KUVA = { teksti: `Arctic House Prestige, ${arctichousePrestige.photoCredit!.en.replace(/^Photo:\s*/, '')}` }

export default function ArcticHouseAd({ sid }: { sid: string }) {
  const lang = useLang()
  const juttu = sisterHref('https://laplandvibes.com/blog/arctic-house-safaris/', lang)
  return (
    <div className="lx-arctic">
      <AdUnit
        spec={arctichousePrestige}
        sid={sid}
        lang={lang}
        variant="light"
        articleHref={juttu}
        onArticleClick={(key, s) => trackAffiliateClick(key, `ad_article:${s}`, juttu)}
        onCtaClick={(key, s, url) => trackAffiliateClick(key, `ad_unit:${s}`, url)}
      />
    </div>
  )
}
