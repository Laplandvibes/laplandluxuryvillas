import PartnerSlot from '../shared/PartnerSlot'
import { FEATURED_CONTEXT, FEATURED_PARTNERS, type FeaturedPlacement } from '../data/adSlots'
import type { Lang } from '../i18n/useLang'

const MERKKI: Record<Lang, { ad: string; featured: string }> = {
  fi: { ad: 'Mainos', featured: 'Esittelykumppani' },
  en: { ad: 'Advertisement', featured: 'Featured partner' },
  sv: { ad: 'Annons', featured: 'Utvald partner' },
  de: { ad: 'Anzeige', featured: 'Vorgestellter Partner' },
  fr: { ad: 'Publicité', featured: 'Partenaire à la une' },
  it: { ad: 'Pubblicità', featured: 'Partner in evidenza' },
  es: { ad: 'Anuncio', featured: 'Socio destacado' },
  nl: { ad: 'Advertentie', featured: 'Uitgelichte partner' },
  'pt-BR': { ad: 'Anúncio', featured: 'Parceiro em destaque' },
  ja: { ad: '広告', featured: '注目のパートナー' },
  ko: { ad: '광고', featured: '추천 파트너' },
  'zh-CN': { ad: '广告', featured: '精选合作伙伴' },
}

/** Maksettu esittelykumppani huvilalistan alussa, merkitty mainokseksi. Kun paikkaa ei ole myyty, kohdassa ei näy mitään. */
export default function FeaturedPartnerSlot({ placement, locale }: { placement: FeaturedPlacement; locale: Lang }) {
  const partner = FEATURED_PARTNERS[placement]
  if (!partner) return null
  const m = MERKKI[locale]
  return (
    <div className="lx-mainospaikka" data-featured-partner={placement}>
      <p><b>{m.ad}</b> {m.featured}, {FEATURED_CONTEXT[placement][locale]}</p>
      <PartnerSlot variant="banner" partner={partner} locale={locale} surface="light" />
    </div>
  )
}
