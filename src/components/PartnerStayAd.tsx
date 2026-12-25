import AdUnit, { type AdSpec, type AdCopy } from '../shared/ads/AdUnit'
import lomarengas from '../shared/ads/advertisers/lomarengas'
import { useLang, type Lang } from '../i18n/useLang'
import { trackAffiliateClick } from '../lib/analytics'
import CabinCarousel from './CabinCarousel'

/**
 * Lomarengas: koko mökki omaan käyttöön, kun huvila ei riitä isolle ryhmälle. Mainoksen ulkoasu on verkoston yhteinen (shared/ads/AdUnit),
 * vain teksti on tämän sivun. Alla ovat kolme mökkiä Lomarenkaan syötteestä, joten kumppani näkyy yhtenä mainoksena (Vesa 20.9.2026).
 * `sid` menee Workerille ja mittaukseen. Kumppanilinkeistä kertova lause on sivun lopussa (SAANNOT 63).
 */
const VILLA_ANGLE: Record<Lang, AdCopy> = {
  fi: {
    eyebrow: 'Mainos, Lomarengas',
    headline: 'Vuokraa oma mökki Lapista',
    sub: 'Lomarengas on oman kertomansa mukaan Suomen suurin mökkivuokraaja. Saat koko mökin omaan käyttöön. Monessa on sauna ja takka. Hinnan ja vapaat päivät näet varaussivulta.',
    trust: ["Koko mökki teille", "Monessa oma sauna", "Hinta näkyy heti"],
    cta: 'Katso vapaat mökit',
    poweredBy: 'Varaus Lomarenkaan sivulla',
  },
  en: {
    eyebrow: 'Ad, Lomarengas',
    headline: 'Rent your own cabin in Lapland',
    sub: "Lomarengas says it is Finland's largest cottage rental agency. You get the whole cabin to yourselves. Many have a sauna and a fireplace. The booking page shows the price and free dates.",
    trust: ["The whole cabin is yours", "Many with a sauna", "Price shown right away"],
    cta: 'See available cabins',
    poweredBy: 'Booking on the Lomarengas site',
  },
  de: {
    eyebrow: 'Anzeige, Lomarengas',
    headline: 'Mieten Sie eine eigene Hütte in Lappland',
    sub: 'Lomarengas ist nach eigenen Angaben Finnlands größter Ferienhausvermieter. Sie haben die ganze Hütte für sich. Viele haben eine Sauna und einen Kamin. Preis und freie Termine sehen Sie auf der Buchungsseite.',
    trust: ["Die ganze Hütte für Sie", "Viele mit eigener Sauna", "Preis sofort sichtbar"],
    cta: 'Freie Hütten ansehen',
    poweredBy: 'Buchung auf der Seite von Lomarengas',
  },
  ja: {
    eyebrow: '広告、Lomarengas',
    headline: 'ラップランドでコテージを1棟借りる',
    sub: 'Lomarengasは、自社の説明によるとフィンランド最大のコテージレンタル会社です。コテージをまるごと使えます。サウナと暖炉のあるコテージも多くあります。料金と空いている日は予約ページで確認できます。',
    trust: ["コテージをまるごと", "サウナ付き多数", "料金がすぐわかる"],
    cta: '空きコテージを見る',
    poweredBy: 'Lomarengasのサイトで予約',
  },
  es: {
    eyebrow: 'Anuncio, Lomarengas',
    headline: 'Alquile una cabaña propia en Laponia',
    sub: 'Lomarengas dice ser la mayor agencia de alquiler de cabañas de Finlandia. Tiene la cabaña entera para usted. Muchas tienen sauna y chimenea. En la página de reserva verá el precio y las fechas libres.',
    trust: ["Toda la cabaña para ustedes", "Muchas con sauna propia", "Precio visible al momento"],
    cta: 'Ver cabañas disponibles',
    poweredBy: 'Reserva en la página de Lomarengas',
  },
  'pt-BR': {
    eyebrow: 'Anúncio, Lomarengas',
    headline: 'Alugue uma cabana só sua na Lapônia',
    sub: 'A Lomarengas diz ser a maior agência de aluguel de cabanas da Finlândia. Você tem a cabana inteira para si. Muitas têm sauna e lareira. A página de reserva mostra o preço e as datas livres.',
    trust: ["A cabana inteira para vocês", "Muitas com sauna própria", "Preço visível na hora"],
    cta: 'Ver cabanas disponíveis',
    poweredBy: 'Reserva no site da Lomarengas',
  },
  'zh-CN': {
    eyebrow: '广告，Lomarengas',
    headline: '在拉普兰租一栋自己的小屋',
    sub: 'Lomarengas 自称是芬兰最大的小屋租赁公司。整栋小屋归您使用，很多都有桑拿和壁炉。价格和可订日期请看预订页面。',
    trust: ["整栋小屋归你们", "很多带私人桑拿", "价格一目了然"],
    cta: '查看可订小屋',
    poweredBy: '在 Lomarengas 网站预订',
  },
  ko: {
    eyebrow: '광고, Lomarengas',
    headline: '라플란드에서 나만의 오두막 빌리기',
    sub: 'Lomarengas는 스스로를 핀란드 최대의 오두막 임대 회사라고 소개합니다. 오두막 전체를 혼자 쓸 수 있습니다. 사우나와 벽난로가 있는 곳이 많습니다. 요금과 가능한 날짜는 예약 페이지에 나옵니다.',
    trust: ["오두막 전체를 우리끼리", "전용 사우나 다수", "요금 바로 확인"],
    cta: '예약 가능한 오두막 보기',
    poweredBy: 'Lomarengas 사이트에서 예약',
  },
  fr: {
    eyebrow: 'Publicité, Lomarengas',
    headline: 'Louez votre propre chalet en Laponie',
    sub: "Lomarengas se présente comme le plus grand loueur de chalets de Finlande. Vous avez le chalet entier pour vous. Beaucoup ont un sauna et une cheminée. La page de réservation affiche le prix et les dates libres.",
    trust: ["Le chalet entier pour vous", "Souvent avec sauna privé", "Prix affiché tout de suite"],
    cta: 'Voir les chalets libres',
    poweredBy: 'Réservation sur le site de Lomarengas',
  },
  it: {
    eyebrow: 'Pubblicità, Lomarengas',
    headline: 'Affitti uno chalet tutto Suo in Lapponia',
    sub: "Lomarengas dichiara di essere la più grande agenzia di affitto di chalet della Finlandia. Ha tutto lo chalet per sé. Molti hanno sauna e camino. Prezzo e date libere sono sulla pagina di prenotazione.",
    trust: ["Tutto lo chalet per voi", "Molti con sauna privata", "Prezzo subito visibile"],
    cta: 'Vedi baite disponibili',
    poweredBy: 'Prenotazione sul sito di Lomarengas',
  },
  nl: {
    eyebrow: 'Advertentie, Lomarengas',
    headline: 'Huur een eigen huisje in Lapland',
    sub: 'Lomarengas is naar eigen zeggen de grootste verhuurder van vakantiehuisjes in Finland. U hebt het hele huisje voor uzelf. Veel huisjes hebben een sauna en een open haard. De prijs en vrije data ziet u op de boekingspagina.',
    trust: ["Het hele huisje voor u", "Veel met eigen sauna", "Prijs direct te zien"],
    cta: 'Bekijk vrije huisjes',
    poweredBy: 'Boeking op de site van Lomarengas',
  },
  sv: {
    eyebrow: 'Annons, Lomarengas',
    headline: 'Hyr en egen stuga i Lappland',
    sub: 'Lomarengas är enligt egen uppgift Finlands största stugförmedlare. Du får hela stugan för dig själv. Många har bastu och öppen spis. Pris och lediga datum ser du på bokningssidan.',
    trust: ["Hela stugan är er", "Många med egen bastu", "Priset syns direkt"],
    cta: 'Se lediga stugor',
    poweredBy: 'Bokning på Lomarengas webbplats',
  },
}

/** The network spec with this site's angle. Everything else stays canonical. */
const SPEC: AdSpec = { ...lomarengas, copy: VILLA_ANGLE }

export default function PartnerStayAd({ sid }: { sid: string }) {
  const lang = useLang()
  return (
    <div className="lx-mokit">
      <AdUnit spec={SPEC} sid={sid} lang={lang} variant="dark" onCtaClick={(key, s, url) => trackAffiliateClick(key, `ad_unit:${s}`, url)} />
      <CabinCarousel sid={sid} />
    </div>
  )
}
