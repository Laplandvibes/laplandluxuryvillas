import { useLang, type Lang } from '../i18n/useLang'
import { sisterHref } from '../lib/sisterHref'
import { COPY as SIVU } from '../locales/copy'
import { Nuoli, Osio, OsionOtsikko, type Vari } from './evOsat'
import Kuva from './Kuva'

/**
 * Neljä verkoston sivua, jotka auttavat samaa matkaa. Osoite vie suoraan oikealle alasivulle lukijan kielellä (`sisterHref`), ei etusivulle.
 */
type Card = { href: string; label: string; body: string }

const COPY: Record<Lang, { eyebrow: string; h2: string; cards: Card[] }> = {
  "en": {
    eyebrow: "Our other sites",
    h2: "More of Lapland, from our network",
    cards: [
      { href: "https://laplandstays.com/property-types/", label: "All places to stay in Lapland", body: "Compare hotels, cabins and glass igloos." },
      { href: "https://laplandwellness.com/spas/", label: "Spas and saunas", body: "Where to swim, have a sauna and try ice swimming." },
      { href: "https://laplanddeals.com/", label: "Hotel deals", body: "Last-minute rooms and trips." },
      { href: "https://laplandkids.com/itineraries/", label: "Trip plans for families", body: "Day-by-day plans for winter and summer." },
      { href: "https://laplandactivities.fi/categories/northern-lights/", label: "Aurora trips", body: "Photo tours, snowmobile trips and snowshoe walks." },
    ],
  },
  "fi": {
    eyebrow: "Muut sivustomme",
    h2: "Lisää Lappia verkostostamme",
    cards: [
      { href: "https://laplandstays.com/property-types/", label: "Kaikki Lapin majoitukset", body: "Vertaile hotelleja, mökkejä ja lasi-igluja." },
      { href: "https://laplandwellness.com/spas/", label: "Kylpylät ja saunat", body: "Missä pääset uimaan, saunaan ja avantoon." },
      { href: "https://laplanddeals.com/", label: "Hotellitarjoukset", body: "Viime hetken vapaat huoneet ja retket." },
      { href: "https://laplandkids.com/itineraries/", label: "Matkaohjelmia lapsiperheille", body: "Valmiita päiväohjelmia talveen ja kesään." },
      { href: "https://laplandactivities.fi/categories/northern-lights/", label: "Revontuliretket", body: "Kuvausretkiä, kelkkaretkiä ja lumikenkäretkiä." },
    ],
  },
  "de": {
    eyebrow: "Unsere weiteren Websites",
    h2: "Mehr von Lappland, aus unserem Netzwerk",
    cards: [
      { href: "https://laplandstays.com/property-types/", label: "Alle Unterkünfte in Lappland", body: "Hotels, Hütten und Glasiglus vergleichen." },
      { href: "https://laplandwellness.com/spas/", label: "Spas und Saunen", body: "Wo Sie schwimmen, saunieren und eisbaden können." },
      { href: "https://laplanddeals.com/", label: "Hotelangebote", body: "Freie Zimmer und Ausflüge in letzter Minute." },
      { href: "https://laplandkids.com/itineraries/", label: "Reisepläne für Familien", body: "Fertige Tagesprogramme für Winter und Sommer." },
      { href: "https://laplandactivities.fi/categories/northern-lights/", label: "Polarlicht-Ausflüge", body: "Fototouren, Schneemobil- und Schneeschuhtouren." },
    ],
  },
  "ja": {
    eyebrow: "姉妹サイト",
    h2: "ネットワークから、ラップランドをもっと",
    cards: [
      { href: "https://laplandstays.com/property-types/", label: "ラップランドのすべての宿", body: "ホテル、コテージ、ガラスイグルーを比べられます。" },
      { href: "https://laplandwellness.com/spas/", label: "スパとサウナ", body: "泳げる場所、サウナ、アイススイミングを紹介。" },
      { href: "https://laplanddeals.com/", label: "ホテルのお得情報", body: "直前に空いた部屋とツアー。" },
      { href: "https://laplandkids.com/itineraries/", label: "家族向けの旅程", body: "冬と夏の1日ごとのプラン。" },
      { href: "https://laplandactivities.fi/categories/northern-lights/", label: "オーロラツアー", body: "撮影ツアー、スノーモービル、スノーシュー。" },
    ],
  },
  "es": {
    eyebrow: "Nuestros otros sitios",
    h2: "Más Laponia, desde nuestra red",
    cards: [
      { href: "https://laplandstays.com/property-types/", label: "Todos los alojamientos de Laponia", body: "Compare hoteles, cabañas e iglús de cristal." },
      { href: "https://laplandwellness.com/spas/", label: "Spas y saunas", body: "Dónde nadar, ir a la sauna y probar el baño en hielo." },
      { href: "https://laplanddeals.com/", label: "Ofertas de hoteles", body: "Habitaciones y excursiones de última hora." },
      { href: "https://laplandkids.com/itineraries/", label: "Programas de viaje para familias", body: "Planes de cada día para invierno y verano." },
      { href: "https://laplandactivities.fi/categories/northern-lights/", label: "Salidas para ver auroras", body: "Salidas fotográficas, en moto de nieve y con raquetas." },
    ],
  },
  "pt-BR": {
    eyebrow: "Nossos outros sites",
    h2: "Mais da Lapônia, da nossa rede",
    cards: [
      { href: "https://laplandstays.com/property-types/", label: "Todas as hospedagens na Lapônia", body: "Compare hotéis, cabanas e iglus de vidro." },
      { href: "https://laplandwellness.com/spas/", label: "Spas e saunas", body: "Onde nadar, fazer sauna e experimentar o banho no gelo." },
      { href: "https://laplanddeals.com/", label: "Ofertas de hotéis", body: "Quartos e passeios de última hora." },
      { href: "https://laplandkids.com/itineraries/", label: "Roteiros de viagem para famílias", body: "Programas prontos dia a dia, para inverno e verão." },
      { href: "https://laplandactivities.fi/categories/northern-lights/", label: "Passeios para ver a aurora", body: "Passeios de fotografia, de moto de neve e com raquetes de neve." },
    ],
  },
  "zh-CN": {
    eyebrow: "我们的其他网站",
    h2: "来自我们网络的更多拉普兰内容",
    cards: [
      { href: "https://laplandstays.com/property-types/", label: "拉普兰的全部住宿", body: "比较酒店、小屋和玻璃屋。" },
      { href: "https://laplandwellness.com/spas/", label: "水疗与桑拿", body: "在哪里可以游泳、蒸桑拿、体验冰泳。" },
      { href: "https://laplanddeals.com/", label: "酒店优惠", body: "临近日期的空房和行程。" },
      { href: "https://laplandkids.com/itineraries/", label: "家庭行程安排", body: "冬季和夏季的每日行程。" },
      { href: "https://laplandactivities.fi/categories/northern-lights/", label: "极光行程", body: "摄影、雪地摩托和雪鞋行程。" },
    ],
  },
  "ko": {
    eyebrow: "저희의 다른 사이트",
    h2: "네트워크에서 만나는 더 많은 라플란드",
    cards: [
      { href: "https://laplandstays.com/property-types/", label: "라플란드의 모든 숙소", body: "호텔, 오두막, 유리 이글루를 비교해 보세요." },
      { href: "https://laplandwellness.com/spas/", label: "스파와 사우나", body: "수영, 사우나, 얼음물 입수를 할 수 있는 곳." },
      { href: "https://laplanddeals.com/", label: "호텔 특가", body: "막바지에 나온 객실과 투어." },
      { href: "https://laplandkids.com/itineraries/", label: "가족 여행 일정", body: "겨울과 여름의 하루하루 일정." },
      { href: "https://laplandactivities.fi/categories/northern-lights/", label: "오로라 투어", body: "사진 투어, 스노모빌 투어, 스노슈 투어." },
    ],
  },
  "fr": {
    eyebrow: "Nos autres sites",
    h2: "Plus de Laponie, depuis notre réseau",
    cards: [
      { href: "https://laplandstays.com/property-types/", label: "Tous les hébergements en Laponie", body: "Comparez hôtels, chalets et igloos de verre." },
      { href: "https://laplandwellness.com/spas/", label: "Spas et saunas", body: "Où nager, aller au sauna et tester le bain glacé." },
      { href: "https://laplanddeals.com/", label: "Offres d’hôtels", body: "Chambres et excursions de dernière minute." },
      { href: "https://laplandkids.com/itineraries/", label: "Programmes de voyage pour les familles", body: "Des journées toutes prêtes pour l’hiver et l’été." },
      { href: "https://laplandactivities.fi/categories/northern-lights/", label: "Sorties aux aurores", body: "Sorties photo, en motoneige et en raquettes." },
    ],
  },
  "it": {
    eyebrow: "Gli altri nostri siti",
    h2: "Altra Lapponia, dalla nostra rete",
    cards: [
      { href: "https://laplandstays.com/property-types/", label: "Tutti gli alloggi in Lapponia", body: "Confronti hotel, chalet e igloo di vetro." },
      { href: "https://laplandwellness.com/spas/", label: "Spa e saune", body: "Dove nuotare, fare la sauna e provare il bagno nel ghiaccio." },
      { href: "https://laplanddeals.com/", label: "Offerte di hotel", body: "Camere ed escursioni dell’ultimo minuto." },
      { href: "https://laplandkids.com/itineraries/", label: "Programmi di viaggio per famiglie", body: "Giornate già pronte per l’inverno e l’estate." },
      { href: "https://laplandactivities.fi/categories/northern-lights/", label: "Uscite per l’aurora", body: "Uscite fotografiche, in motoslitta e con le ciaspole." },
    ],
  },
  "nl": {
    eyebrow: "Onze andere sites",
    h2: "Meer van Lapland, uit ons netwerk",
    cards: [
      { href: "https://laplandstays.com/property-types/", label: "Alle verblijven in Lapland", body: "Vergelijk hotels, huisjes en glazen iglo’s." },
      { href: "https://laplandwellness.com/spas/", label: "Spa’s en sauna’s", body: "Waar u kunt zwemmen, de sauna in kunt en ijsbaden kunt proberen." },
      { href: "https://laplanddeals.com/", label: "Hotelaanbiedingen", body: "Lastminutekamers en excursies." },
      { href: "https://laplandkids.com/itineraries/", label: "Reisprogramma’s voor gezinnen", body: "Kant-en-klare dagprogramma’s voor winter en zomer." },
      { href: "https://laplandactivities.fi/categories/northern-lights/", label: "Noorderlichttochten", body: "Fototours, sneeuwscootertochten en sneeuwschoentochten." },
    ],
  },
  "sv": {
    eyebrow: "Våra andra webbplatser",
    h2: "Mer av Lappland, från vårt nätverk",
    cards: [
      { href: "https://laplandstays.com/property-types/", label: "Alla boenden i Lappland", body: "Jämför hotell, stugor och glasigloer." },
      { href: "https://laplandwellness.com/spas/", label: "Spa och bastu", body: "Var du kan bada, basta och prova isvak." },
      { href: "https://laplanddeals.com/", label: "Hotellerbjudanden", body: "Lediga rum och utflykter i sista minuten." },
      { href: "https://laplandkids.com/itineraries/", label: "Reseprogram för barnfamiljer", body: "Färdiga dagsprogram för vinter och sommar." },
      { href: "https://laplandactivities.fi/categories/northern-lights/", label: "Norrskensturer", body: "Fototurer, skoterturer och snöskoturer." },
    ],
  },
}

/** Kortin kuva sivuston mukaan, joten se ei voi mennä eri järjestykseen kuin 12 kielen tekstit. */
const KUVA: Record<string, string> = {
  'laplandstays.com': '/images/net-stays.webp',
  'laplandwellness.com': '/images/net-wellness.webp',
  'laplandkids.com': '/images/net-kids.webp',
  'laplandactivities.fi': '/images/net-activities.webp',
  'laplanddeals.com': '/images/hero-about-levi-chalet.webp',
}

/** Sivun lopun tekijäluetteloon. */
export const VERKOSTON_KUVAT = Object.values(KUVA)

export default function RelatedSites({ yla, ala }: { yla: Vari; ala: Vari }) {
  const lang = useLang()
  const t = COPY[lang]
  return (
    <Osio yla={yla} ala={ala}>
      <OsionOtsikko otsikko={t.h2} />
      <div className="lx-kortit lx-verkosto" data-maara={t.cards.length}>
        {t.cards.map((card) => (
          <a key={card.href} className="ev-kortti" href={card.href === 'https://laplanddeals.com/' ? card.href : sisterHref(card.href, lang)} target="_blank" rel="noopener">
            <div className="ev-kortti-kuva"><Kuva src={KUVA[new URL(card.href).hostname]} koko="laatta" /></div>
            <div className="ev-kortti-teksti">
              <h3>{card.label}</h3>
              <p>{card.body}</p>
              <span className="ev-linkki">{SIVU[lang].cta.readProfile}<Nuoli suunta="ulos" /></span>
            </div>
          </a>
        ))}
      </div>
    </Osio>
  )
}
