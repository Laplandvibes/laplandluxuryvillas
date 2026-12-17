import AdUnit from '../shared/ads/AdUnit';
import arctichousePrestige from '../data/partners/arctichouse';
import { useLang } from '../i18n/useLang';
import { trackAffiliateClick } from '../lib/analytics';

/** Arctic House Prestige placement (Levi premium / villa-list featured slot). */
export default function ArcticHouseAd({ sid, className = '' }: { sid: string; className?: string }) {
  const lang = useLang();
  const credit = lang === 'fi' ? arctichousePrestige.photoCredit!.fi : arctichousePrestige.photoCredit!.en;
  return (
    <div className={className}>
      <AdUnit
        spec={arctichousePrestige}
        sid={sid}
        lang={lang}
        variant="light"
        onCtaClick={(key, s, url) => trackAffiliateClick(key, `ad_unit:${s}`, url)}
      />
      <p className="mt-2 px-1 text-[11.5px] text-[color:var(--color-bone)]/70 font-body">{credit}</p>
    </div>
  );
}
