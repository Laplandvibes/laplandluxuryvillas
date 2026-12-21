import AdUnit from '../shared/ads/AdUnit';
import arctichousePrestige from '../data/partners/arctichouse';
import { useLang } from '../i18n/useLang';
import { trackAffiliateClick } from '../lib/analytics';

const ARTICLE_PREFIX = { en: '', fi: 'fi', de: 'de', ja: 'ja', es: 'es', 'pt-BR': 'br', 'zh-CN': 'cn', ko: 'kr', fr: 'fr', it: 'it', nl: 'nl', sv: 'sv' } as const
const articleFor = (lang: keyof typeof ARTICLE_PREFIX) => `https://laplandvibes.com${ARTICLE_PREFIX[lang] ? `/${ARTICLE_PREFIX[lang]}` : ''}/blog/arctic-house-safaris/`

/** Arctic House Prestige placement (Levi premium / villa-list featured slot). */
export default function ArcticHouseAd({ sid, className = '' }: { sid: string; className?: string }) {
  const lang = useLang();
  const credit = arctichousePrestige.photoCredit![lang];
  return (
    <div className={className}>
      <AdUnit
        spec={arctichousePrestige}
        sid={sid}
        lang={lang}
        variant="light"
        articleHref={articleFor(lang)}
        onArticleClick={(key, s) => trackAffiliateClick(key, `ad_article:${s}`, articleFor(lang))}
        onCtaClick={(key, s, url) => trackAffiliateClick(key, `ad_unit:${s}`, url)}
      />
      <p className="mt-2 px-1 text-[11.5px] text-[color:var(--color-bone)]/70 font-body">{credit}</p>
    </div>
  );
}
