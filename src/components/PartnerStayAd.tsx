import AdUnit, { type AdSpec, type AdCopy } from '../shared/ads/AdUnit'
import lomarengas from '../shared/ads/advertisers/lomarengas'
import { useLang, type Lang } from '../i18n/useLang'
import { trackAffiliateClick } from '../lib/analytics'
import AffiliateDisclosure from './AffiliateDisclosure'

// ─────────────────────────────────────────────────────────────────────────────
// PartnerStayAd — the Lomarengas placement, rendered by the NETWORK's shared
// ad unit (`shared/ads/AdUnit` + `shared/ads/advertisers/lomarengas`).
//
// Why this file changed on 2026-08-01
// -----------------------------------
// It used to be a full local fork of the ad: its own markup, its own colours,
// its own link. Vesa asked why the Lomarengas ad looks different here than on
// every other site, and the fork was the answer. Three things had drifted, and
// one of them was a bug rather than a style choice:
//
//   1. 🔴 THE SID NEVER LEFT THE PAGE. The link was the constant
//      `?sid=villas_partner`, so every Lomarengas click from anywhere on this
//      site — home, each destination, the collection — arrived at the Worker
//      under one placement id and D1 could not tell them apart. The `sid` prop
//      was only ever passed to GA4. The shared unit calls `spec.linkFor(sid)`,
//      so the placement now reaches the Worker and the Command Center.
//   2. The accent was #34D399/#6EE7B7, a lighter mint than the #10B981/#047857
//      used everywhere else in the network. Neither was Lomarengas: its own
//      colours are yellow #FDC300 + navy #153D8A (logo + lomarengas.fi, measured
//      2026-11-01), now in the shared spec, so this card follows automatically.
//   3. The whole card was duplicated markup that no shared fix could reach.
//
// What is deliberately kept: the COPY. The network spec sells a cottage on its
// own merits; on a page of villas the honest angle is the one this site already
// had — when the collection is booked, or the group wants the whole place to
// itself, a hand-picked cottage is the warm alternative. That is an override of
// `spec.copy`, which is plain data, not a second implementation of the ad.
// ─────────────────────────────────────────────────────────────────────────────

/**
 * The villa-audience angle, layered over the shared Lomarengas copy. Same 12
 * locales as the spec, so no locale falls back to the generic version.
 * Evergreen, no invented stats, no em dashes.
 */
const VILLA_ANGLE: Record<Lang, AdCopy> = {
  fi: {
    eyebrow: 'Mainos, Lomarengas',
    headline: 'Vuokraa oma mökki Lapista',
    sub: 'Lomarengas on oman kertomansa mukaan Suomen suurin mökkivuokraaja. Saat koko mökin omaan käyttöön. Monessa on sauna ja takka. Hinnan ja vapaat päivät näet varaussivulta.',
    trust: ['Oma sauna useimmissa', 'Koko mökki, ei jaettu', 'Tuhansia mökkejä Lapissa'],
    cta: 'Katso vapaat mökit',
    poweredBy: 'Varaus Lomarenkaan sivulla',
  },
  en: {
    eyebrow: 'Ad, Lomarengas',
    headline: 'Rent your own cabin in Lapland',
    sub: "Lomarengas says it is Finland's largest cottage rental agency. You get the whole cabin to yourselves. Many have a sauna and a fireplace. The booking page shows the price and free dates.",
    trust: ['Private sauna in most', 'The whole cabin, not shared', 'Thousands across Lapland'],
    cta: 'See available cabins',
    poweredBy: 'Booking on the Lomarengas site',
  },
  de: {
    eyebrow: 'Anzeige, Lomarengas',
    headline: 'Mieten Sie eine eigene Hütte in Lappland',
    sub: 'Lomarengas ist nach eigenen Angaben Finnlands größter Ferienhausvermieter. Sie haben die ganze Hütte für sich. Viele haben eine Sauna und einen Kamin. Preis und freie Termine sehen Sie auf der Buchungsseite.',
    trust: ['Eigene Sauna in den meisten Hütten', 'Das ganze Haus, nicht geteilt', 'Tausende in ganz Lappland'],
    cta: 'Freie Hütten ansehen',
    poweredBy: 'Buchung auf der Seite von Lomarengas',
  },
  ja: {
    eyebrow: '広告、Lomarengas',
    headline: 'ラップランドでコテージを1棟借りる',
    sub: 'Lomarengasは、自社の説明によるとフィンランド最大のコテージレンタル会社です。コテージをまるごと使えます。サウナと暖炉のあるコテージも多くあります。料金と空いている日は予約ページで確認できます。',
    trust: ['多くに専用サウナ', '一棟貸し、相部屋なし', 'ラップランド各地に数千棟'],
    cta: '空きコテージを見る',
    poweredBy: 'Lomarengasのサイトで予約',
  },
  es: {
    eyebrow: 'Anuncio, Lomarengas',
    headline: 'Alquile una cabaña propia en Laponia',
    sub: 'Lomarengas dice ser la mayor agencia de alquiler de cabañas de Finlandia. Tiene la cabaña entera para usted. Muchas tienen sauna y chimenea. En la página de reserva verá el precio y las fechas libres.',
    trust: ['Sauna privada en la mayoría', 'La cabaña entera, sin compartir', 'Miles por toda Laponia'],
    cta: 'Ver cabañas disponibles',
    poweredBy: 'Reserva en la página de Lomarengas',
  },
  'pt-BR': {
    eyebrow: 'Anúncio, Lomarengas',
    headline: 'Alugue uma cabana só sua na Lapônia',
    sub: 'A Lomarengas diz ser a maior agência de aluguel de cabanas da Finlândia. Você tem a cabana inteira para si. Muitas têm sauna e lareira. A página de reserva mostra o preço e as datas livres.',
    trust: ['Sauna privativa na maioria', 'A cabana inteira, sem dividir', 'Milhares por toda a Lapônia'],
    cta: 'Ver cabanas disponíveis',
    poweredBy: 'Reserva no site da Lomarengas',
  },
  'zh-CN': {
    eyebrow: '广告，Lomarengas',
    headline: '在拉普兰租一栋自己的小屋',
    sub: 'Lomarengas 自称是芬兰最大的小屋租赁公司。整栋小屋归您使用，很多都有桑拿和壁炉。价格和可订日期请看预订页面。',
    trust: ['多数带专属桑拿', '整栋租下，不与人共用', '拉普兰各地数千座'],
    cta: '查看可订小屋',
    poweredBy: '在 Lomarengas 网站预订',
  },
  ko: {
    eyebrow: '광고, Lomarengas',
    headline: '라플란드에서 나만의 오두막 빌리기',
    sub: 'Lomarengas는 스스로를 핀란드 최대의 오두막 임대 회사라고 소개합니다. 오두막 전체를 혼자 쓸 수 있습니다. 사우나와 벽난로가 있는 곳이 많습니다. 요금과 가능한 날짜는 예약 페이지에 나옵니다.',
    trust: ['대부분 전용 사우나', '집 전체, 공유 아님', '라플란드 전역에 수천 채'],
    cta: '예약 가능한 오두막 보기',
    poweredBy: 'Lomarengas 사이트에서 예약',
  },
  fr: {
    eyebrow: 'Publicité, Lomarengas',
    headline: 'Louez votre propre chalet en Laponie',
    sub: "Lomarengas se présente comme le plus grand loueur de chalets de Finlande. Vous avez le chalet entier pour vous. Beaucoup ont un sauna et une cheminée. La page de réservation affiche le prix et les dates libres.",
    trust: ['Sauna privé dans la plupart', 'Le chalet entier, sans partage', 'Des milliers en Laponie'],
    cta: 'Voir les chalets libres',
    poweredBy: 'Réservation sur le site de Lomarengas',
  },
  it: {
    eyebrow: 'Pubblicità, Lomarengas',
    headline: 'Affitti uno chalet tutto Suo in Lapponia',
    sub: "Lomarengas dichiara di essere la più grande agenzia di affitto di chalet della Finlandia. Ha tutto lo chalet per sé. Molti hanno sauna e camino. Prezzo e date libere sono sulla pagina di prenotazione.",
    trust: ['Sauna privata nella maggior parte', "L'intera baita, non condivisa", 'Migliaia in tutta la Lapponia'],
    cta: 'Vedi baite disponibili',
    poweredBy: 'Prenotazione sul sito di Lomarengas',
  },
  nl: {
    eyebrow: 'Advertentie, Lomarengas',
    headline: 'Huur een eigen huisje in Lapland',
    sub: 'Lomarengas is naar eigen zeggen de grootste verhuurder van vakantiehuisjes in Finland. U hebt het hele huisje voor uzelf. Veel huisjes hebben een sauna en een open haard. De prijs en vrije data ziet u op de boekingspagina.',
    trust: ['Eigen sauna in de meeste', 'Het hele huisje, niet gedeeld', 'Duizenden in heel Lapland'],
    cta: 'Bekijk vrije huisjes',
    poweredBy: 'Boeking op de site van Lomarengas',
  },
  sv: {
    eyebrow: 'Annons, Lomarengas',
    headline: 'Hyr en egen stuga i Lappland',
    sub: 'Lomarengas är enligt egen uppgift Finlands största stugförmedlare. Du får hela stugan för dig själv. Många har bastu och öppen spis. Pris och lediga datum ser du på bokningssidan.',
    trust: ['Egen bastu i de flesta', 'Hela stugan, inte delad', 'Tusentals i hela Lappland'],
    cta: 'Se lediga stugor',
    poweredBy: 'Bokning på Lomarengas webbplats',
  },
}

/** The network spec with this site's angle. Everything else stays canonical. */
const SPEC: AdSpec = { ...lomarengas, copy: VILLA_ANGLE }

interface PartnerStayAdProps {
  /**
   * True when a CabinCarousel for the SAME partner follows immediately. The ad
   * then drops its bottom padding and its disclosure line, because the carousel
   * carries both for the pair (Vesa 2026-09-20: "miksi meillä on tavallaan
   * kaksi mainosta päällekkäin, ei hyvä").
   */
  attached?: boolean
  /** snake_case placement id. Reaches the Worker, D1 and GA4 — make it specific. */
  sid: string
  className?: string
}

export default function PartnerStayAd({ sid, className = '', attached = false }: PartnerStayAdProps) {
  const lang = useLang()
  return (
    <AdUnit
      spec={SPEC}
      sid={sid}
      lang={lang}
      variant="dark"
      onCtaClick={(key, s, url) => trackAffiliateClick(key, `ad_unit:${s}`, url)}
      disclosure={attached ? undefined : <AffiliateDisclosure variant="compact" className="!justify-start text-left" />}
      className={className}
    />
  )
}
