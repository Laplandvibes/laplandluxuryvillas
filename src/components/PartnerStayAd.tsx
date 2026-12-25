import lomarengas from '../shared/ads/advertisers/lomarengas'
import { useLang, type Lang } from '../i18n/useLang'
import { trackAffiliateClick } from '../lib/analytics'
import CabinCarousel from './CabinCarousel'
import { Nuoli } from './evOsat'

/**
 * Lomarengas: koko mökki omaan käyttöön, kun huvila ei riitä isolle ryhmälle. Mainoksen teksti ja kolme mökkiä kumppanin syötteestä ovat
 * samassa rivissä, joten kumppani näkyy yhtenä mainoksena (Vesa 20.9.2026). Linkki ja logo tulevat verkoston kumppanitiedosta. `sid` menee
 * Workerille ja mittaukseen. Kumppanilinkeistä kertova lause on sivun lopussa (SAANNOT 63).
 */
const TEKSTIT: Record<Lang, { eyebrow: string; headline: string; sub: string; cta: string }> = {
  fi: {
    eyebrow: "Mainos, Lomarengas",
    headline: "Vuokraa oma mökki Lapista",
    sub: "Lomarengas on oman kertomansa mukaan Suomen suurin mökkivuokraaja. Saat koko mökin omaan käyttöön. Monessa on sauna ja takka. Hinnan ja vapaat päivät näet varaussivulta.",
    cta: "Katso vapaat mökit",
  },
  en: {
    eyebrow: "Ad, Lomarengas",
    headline: "Rent your own cabin in Lapland",
    sub: "Lomarengas says it is Finland's largest cottage rental agency. You get the whole cabin to yourselves. Many have a sauna and a fireplace. The booking page shows the price and free dates.",
    cta: "See available cabins",
  },
  de: {
    eyebrow: "Anzeige, Lomarengas",
    headline: "Mieten Sie eine eigene Hütte in Lappland",
    sub: "Lomarengas ist nach eigenen Angaben Finnlands größter Ferienhausvermieter. Sie haben die ganze Hütte für sich. Viele haben eine Sauna und einen Kamin. Preis und freie Termine sehen Sie auf der Buchungsseite.",
    cta: 'Freie Hütten ansehen',
  },
  ja: {
    eyebrow: "広告、Lomarengas",
    headline: "ラップランドでコテージを1棟借りる",
    sub: "Lomarengasは、自社の説明によるとフィンランド最大のコテージレンタル会社です。コテージをまるごと使えます。サウナと暖炉のあるコテージも多くあります。料金と空いている日は予約ページで確認できます。",
    cta: '空きコテージを見る',
  },
  es: {
    eyebrow: "Anuncio, Lomarengas",
    headline: "Alquile una cabaña propia en Laponia",
    sub: "Lomarengas dice ser la mayor agencia de alquiler de cabañas de Finlandia. Tiene la cabaña entera para usted. Muchas tienen sauna y chimenea. En la página de reserva verá el precio y las fechas libres.",
    cta: 'Ver cabañas disponibles',
  },
  'pt-BR': {
    eyebrow: "Anúncio, Lomarengas",
    headline: "Alugue uma cabana só sua na Lapônia",
    sub: "A Lomarengas diz ser a maior agência de aluguel de cabanas da Finlândia. Você tem a cabana inteira para si. Muitas têm sauna e lareira. A página de reserva mostra o preço e as datas livres.",
    cta: 'Ver cabanas disponíveis',
  },
  'zh-CN': {
    eyebrow: "广告，Lomarengas",
    headline: "在拉普兰租一栋自己的小屋",
    sub: "Lomarengas 自称是芬兰最大的小屋租赁公司。整栋小屋归您使用，很多都有桑拿和壁炉。价格和可订日期请看预订页面。",
    cta: '查看可订小屋',
  },
  ko: {
    eyebrow: "광고, Lomarengas",
    headline: "라플란드에서 나만의 오두막 빌리기",
    sub: "Lomarengas는 스스로를 핀란드 최대의 오두막 임대 회사라고 소개합니다. 오두막 전체를 혼자 쓸 수 있습니다. 사우나와 벽난로가 있는 곳이 많습니다. 요금과 가능한 날짜는 예약 페이지에 나옵니다.",
    cta: '예약 가능한 오두막 보기',
  },
  fr: {
    eyebrow: "Publicité, Lomarengas",
    headline: "Louez votre propre chalet en Laponie",
    sub: "Lomarengas se présente comme le plus grand loueur de chalets de Finlande. Vous avez le chalet entier pour vous. Beaucoup ont un sauna et une cheminée. La page de réservation affiche le prix et les dates libres.",
    cta: 'Voir les chalets libres',
  },
  it: {
    eyebrow: "Pubblicità, Lomarengas",
    headline: "Affitti uno chalet tutto Suo in Lapponia",
    sub: "Lomarengas dichiara di essere la più grande agenzia di affitto di chalet della Finlandia. Ha tutto lo chalet per sé. Molti hanno sauna e camino. Prezzo e date libere sono sulla pagina di prenotazione.",
    cta: 'Vedi baite disponibili',
  },
  nl: {
    eyebrow: "Advertentie, Lomarengas",
    headline: "Huur een eigen huisje in Lapland",
    sub: "Lomarengas is naar eigen zeggen de grootste verhuurder van vakantiehuisjes in Finland. U hebt het hele huisje voor uzelf. Veel huisjes hebben een sauna en een open haard. De prijs en vrije data ziet u op de boekingspagina.",
    cta: 'Bekijk vrije huisjes',
  },
  sv: {
    eyebrow: "Annons, Lomarengas",
    headline: "Hyr en egen stuga i Lappland",
    sub: "Lomarengas är enligt egen uppgift Finlands största stugförmedlare. Du får hela stugan för dig själv. Många har bastu och öppen spis. Pris och lediga datum ser du på bokningssidan.",
    cta: 'Se lediga stugor',
  },
}

export default function PartnerStayAd({ sid }: { sid: string }) {
  const lang = useLang()
  const c = TEKSTIT[lang]
  const href = lomarengas.linkFor(sid, lang)
  return (
    <div className="lx-mokit">
      <div className="ev-kortti lx-mokkimainos">
        <div className="lx-mokkimainos-yla">
          <p>{c.eyebrow}</p>
          <img src={lomarengas.logo} alt="Lomarengas" width={260} height={80} loading="lazy" decoding="async" />
        </div>
        <h3>{c.headline}</h3>
        <p>{c.sub}</p>
        <a className="ev-nappi" href={href} target="_blank" rel="sponsored nofollow noopener" onClick={() => trackAffiliateClick('lomarengas', `ad_unit:${sid}`, href)}>
          {c.cta}<Nuoli suunta="ulos" />
        </a>
      </div>
      <CabinCarousel sid={sid} />
    </div>
  )
}
