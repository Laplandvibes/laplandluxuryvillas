import { ArrowUpRight } from 'lucide-react'
import { useLang, type Lang } from '../i18n/useLang'
import { sisterHref } from '../lib/sisterHref'
import PhotoCredit from './PhotoCredit'
import { creditFor } from '../data/photoCredits'
import { COPY as SITE_COPY } from '../locales/copy'

/**
 * Contextual sibling links into the LaplandVibes network. External links use
 * rel="noopener" (NOT affiliate rel) — editorial cross-links, not monetised CTAs.
 * Each href is a DEEP page that delivers the card's promise, NOT the sibling
 * homepage (Vesa 2026-07-08). Verified live 200 + matching title:
 * stays→/property-types/, wellness→/spas/.
 */
type Card = { href: string; label: string; body: string }

const COPY: Record<Lang, { eyebrow: string; h2: string; cards: Card[] }> = {
  en: {
    eyebrow: 'Our other sites',
    h2: 'More of Lapland, from our network',
    cards: [
      { href: 'https://laplandstays.com/property-types/', label: 'All places to stay in Lapland', body: 'Compare hotels, cabins and glass igloos.' },
      { href: 'https://laplandwellness.com/spas/', label: 'Spas and saunas', body: 'Where to swim, have a sauna and try ice swimming.' },
      { href: 'https://laplandkids.com/itineraries/', label: 'Trip plans for families', body: 'Day-by-day plans for winter and summer.' },
      { href: 'https://laplandactivities.fi/categories/northern-lights/', label: 'Aurora trips', body: 'Photo tours, snowmobile trips and snowshoe walks.' },
    ],
  },
  fi: {
    eyebrow: 'Muut sivustomme',
    h2: 'Lisää Lappia verkostostamme',
    cards: [
      { href: 'https://laplandstays.com/property-types/', label: 'Kaikki Lapin majoitukset', body: 'Vertaile hotelleja, mökkejä ja lasi-igluja.' },
      { href: 'https://laplandwellness.com/spas/', label: 'Kylpylät ja saunat', body: 'Missä pääset uimaan, saunaan ja avantoon.' },
      { href: 'https://laplandkids.com/itineraries/', label: 'Matkaohjelmia lapsiperheille', body: 'Valmiita päiväohjelmia talveen ja kesään.' },
      { href: 'https://laplandactivities.fi/categories/northern-lights/', label: 'Revontuliretket', body: 'Kuvausretkiä, kelkkaretkiä ja lumikenkäretkiä.' },
    ],
  },
  de: {
    eyebrow: 'Unsere weiteren Websites',
    h2: 'Mehr von Lappland, aus unserem Netzwerk',
    cards: [
      { href: 'https://laplandstays.com/property-types/', label: 'Alle Unterkünfte in Lappland', body: 'Hotels, Hütten und Glasiglus vergleichen.' },
      { href: 'https://laplandwellness.com/spas/', label: 'Spas und Saunen', body: 'Wo Sie schwimmen, saunieren und eisbaden können.' },
      { href: 'https://laplandkids.com/itineraries/', label: 'Reisepläne für Familien', body: 'Fertige Tagesprogramme für Winter und Sommer.' },
      { href: 'https://laplandactivities.fi/categories/northern-lights/', label: 'Polarlicht-Ausflüge', body: 'Fototouren, Schneemobil- und Schneeschuhtouren.' },
    ],
  },
  ja: {
    eyebrow: '姉妹サイト',
    h2: 'ネットワークから、ラップランドをもっと',
    cards: [
      { href: 'https://laplandstays.com/property-types/', label: 'ラップランドのすべての宿', body: 'ホテル、コテージ、ガラスイグルーを比べられます。' },
      { href: 'https://laplandwellness.com/spas/', label: 'スパとサウナ', body: '泳げる場所、サウナ、アイススイミングを紹介。' },
      { href: 'https://laplandkids.com/itineraries/', label: '家族向けの旅程', body: '冬と夏の1日ごとのプラン。' },
      { href: 'https://laplandactivities.fi/categories/northern-lights/', label: 'オーロラツアー', body: '撮影ツアー、スノーモービル、スノーシュー。' },
    ],
  },
  es: {
    eyebrow: 'Nuestros otros sitios',
    h2: 'Más Laponia, desde nuestra red',
    cards: [
      { href: 'https://laplandstays.com/property-types/', label: 'Todos los alojamientos de Laponia', body: 'Compare hoteles, cabañas e iglús de cristal.' },
      { href: 'https://laplandwellness.com/spas/', label: 'Spas y saunas', body: 'Dónde nadar, ir a la sauna y probar el baño en hielo.' },
      { href: 'https://laplandkids.com/itineraries/', label: 'Programas de viaje para familias', body: 'Planes de cada día para invierno y verano.' },
      { href: 'https://laplandactivities.fi/categories/northern-lights/', label: 'Salidas para ver auroras', body: 'Salidas fotográficas, en moto de nieve y con raquetas.' },
    ],
  },
  'pt-BR': {
    eyebrow: 'Nossos outros sites',
    h2: 'Mais da Lapônia, da nossa rede',
    cards: [
      { href: 'https://laplandstays.com/property-types/', label: 'Todas as hospedagens na Lapônia', body: 'Compare hotéis, cabanas e iglus de vidro.' },
      { href: 'https://laplandwellness.com/spas/', label: 'Spas e saunas', body: 'Onde nadar, fazer sauna e experimentar o banho no gelo.' },
      { href: 'https://laplandkids.com/itineraries/', label: 'Roteiros de viagem para famílias', body: 'Programas prontos dia a dia, para inverno e verão.' },
      { href: 'https://laplandactivities.fi/categories/northern-lights/', label: 'Passeios para ver a aurora', body: 'Passeios de fotografia, de moto de neve e com raquetes de neve.' },
    ],
  },
  'zh-CN': {
    eyebrow: '我们的其他网站',
    h2: '来自我们网络的更多拉普兰内容',
    cards: [
      { href: 'https://laplandstays.com/property-types/', label: '拉普兰的全部住宿', body: '比较酒店、小屋和玻璃屋。' },
      { href: 'https://laplandwellness.com/spas/', label: '水疗与桑拿', body: '在哪里可以游泳、蒸桑拿、体验冰泳。' },
      { href: 'https://laplandkids.com/itineraries/', label: '家庭行程安排', body: '冬季和夏季的每日行程。' },
      { href: 'https://laplandactivities.fi/categories/northern-lights/', label: '极光行程', body: '摄影、雪地摩托和雪鞋行程。' },
    ],
  },
  ko: {
    eyebrow: '저희의 다른 사이트',
    h2: '네트워크에서 만나는 더 많은 라플란드',
    cards: [
      { href: 'https://laplandstays.com/property-types/', label: '라플란드의 모든 숙소', body: '호텔, 오두막, 유리 이글루를 비교해 보세요.' },
      { href: 'https://laplandwellness.com/spas/', label: '스파와 사우나', body: '수영, 사우나, 얼음물 입수를 할 수 있는 곳.' },
      { href: 'https://laplandkids.com/itineraries/', label: '가족 여행 일정', body: '겨울과 여름의 하루하루 일정.' },
      { href: 'https://laplandactivities.fi/categories/northern-lights/', label: '오로라 투어', body: '사진 투어, 스노모빌 투어, 스노슈 투어.' },
    ],
  },
  fr: {
    eyebrow: 'Nos autres sites',
    h2: 'Plus de Laponie, depuis notre réseau',
    cards: [
      { href: 'https://laplandstays.com/property-types/', label: 'Tous les hébergements en Laponie', body: 'Comparez hôtels, chalets et igloos de verre.' },
      { href: 'https://laplandwellness.com/spas/', label: 'Spas et saunas', body: 'Où nager, aller au sauna et tester le bain glacé.' },
      { href: 'https://laplandkids.com/itineraries/', label: 'Programmes de voyage pour les familles', body: 'Des journées toutes prêtes pour l’hiver et l’été.' },
      { href: 'https://laplandactivities.fi/categories/northern-lights/', label: 'Sorties aux aurores', body: 'Sorties photo, en motoneige et en raquettes.' },
    ],
  },
  it: {
    eyebrow: 'Gli altri nostri siti',
    h2: 'Altra Lapponia, dalla nostra rete',
    cards: [
      { href: 'https://laplandstays.com/property-types/', label: 'Tutti gli alloggi in Lapponia', body: 'Confronti hotel, chalet e igloo di vetro.' },
      { href: 'https://laplandwellness.com/spas/', label: 'Spa e saune', body: 'Dove nuotare, fare la sauna e provare il bagno nel ghiaccio.' },
      { href: 'https://laplandkids.com/itineraries/', label: 'Programmi di viaggio per famiglie', body: 'Giornate già pronte per l’inverno e l’estate.' },
      { href: 'https://laplandactivities.fi/categories/northern-lights/', label: 'Uscite per l’aurora', body: 'Uscite fotografiche, in motoslitta e con le ciaspole.' },
    ],
  },
  nl: {
    eyebrow: 'Onze andere sites',
    h2: 'Meer van Lapland, uit ons netwerk',
    cards: [
      { href: 'https://laplandstays.com/property-types/', label: 'Alle verblijven in Lapland', body: 'Vergelijk hotels, huisjes en glazen iglo’s.' },
      { href: 'https://laplandwellness.com/spas/', label: 'Spa’s en sauna’s', body: 'Waar u kunt zwemmen, de sauna in kunt en ijsbaden kunt proberen.' },
      { href: 'https://laplandkids.com/itineraries/', label: 'Reisprogramma’s voor gezinnen', body: 'Kant-en-klare dagprogramma’s voor winter en zomer.' },
      { href: 'https://laplandactivities.fi/categories/northern-lights/', label: 'Noorderlichttochten', body: 'Fototours, sneeuwscootertochten en sneeuwschoentochten.' },
    ],
  },
  sv: {
    eyebrow: 'Våra andra webbplatser',
    h2: 'Mer av Lappland, från vårt nätverk',
    cards: [
      { href: 'https://laplandstays.com/property-types/', label: 'Alla boenden i Lappland', body: 'Jämför hotell, stugor och glasigloer.' },
      { href: 'https://laplandwellness.com/spas/', label: 'Spa och bastu', body: 'Var du kan bada, basta och prova isvak.' },
      { href: 'https://laplandkids.com/itineraries/', label: 'Reseprogram för barnfamiljer', body: 'Färdiga dagsprogram för vinter och sommar.' },
      { href: 'https://laplandactivities.fi/categories/northern-lights/', label: 'Norrskensturer', body: 'Fototurer, skoterturer och snöskoturer.' },
    ],
  },
}

/**
 * Card artwork, keyed by the sibling's host so it cannot drift out of step
 * with the twelve translated card lists (Vesa 2026-08-02: "totta kai näissä
 * pitää olla kuvat myös" — the grid was five text boxes).
 *
 * The images are decorative: `alt=""` and aria-hidden, because the card's own
 * heading already states where the link goes. An alt here would either repeat
 * that heading to a screen reader or need twelve translations of a sentence
 * nobody asked for.
 *
 * 🔴 Generated for this site only. No LV image may appear on two ecosystem
 * sites, so these are NOT the sibling sites' own artwork — they are scenes
 * that describe what the reader will find there.
 */
const CARD_IMAGE: Record<string, string> = {
  'laplandstays.com': '/images/net-stays.webp',
  'laplandwellness.com': '/images/net-wellness.webp',
  'laplandkids.com': '/images/net-kids.webp',
  'laplandactivities.fi': '/images/net-activities.webp',
}

const cardImage = (href: string): string | undefined => {
  try {
    return CARD_IMAGE[new URL(href).hostname.replace(/^www\./, '')]
  } catch {
    return undefined
  }
}

export default function RelatedSites() {
  const lang = useLang()
  const t = COPY[lang]

  return (
    <section className="bg-[color:var(--color-deep-night)] py-14 sm:py-20 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-7">
        <div className="text-center max-w-2xl mx-auto mb-9 sm:mb-14">
          <span className="eyebrow">{t.eyebrow}</span>
          <h2 className="mt-5 font-heading text-3xl sm:text-4xl md:text-5xl text-[color:var(--color-snow)] leading-[1.1]">
            {t.h2}
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 md:gap-8">
          {t.cards.map((card) => {
            const img = cardImage(card.href)
            return (
              <a
                key={card.href}
                href={sisterHref(card.href, lang)}
                target="_blank"
                rel="noopener"
                className="group card-onyx p-5 sm:p-7 flex flex-col"
              >
                {img && (
                  <div className="relative aspect-[2/1] sm:aspect-[16/9] -mx-5 sm:-mx-7 -mt-5 sm:-mt-7 mb-5 sm:mb-6 overflow-hidden bg-[color:var(--color-deep-night)]">
                    <img
                      src={img}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                    {/* Text only: the card is a link. The links are in the credit line under the cards. */}
                    <PhotoCredit credit={creditFor(img)} plain />
                  </div>
                )}
                <h3 className="font-heading text-2xl text-[color:var(--color-snow)] leading-snug flex items-start gap-2 group-hover:text-[color:var(--color-brass)] transition-colors">
                  {card.label}
                  <ArrowUpRight
                    size={18}
                    className="mt-1 shrink-0 text-[color:var(--color-brass)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </h3>
                <p className="mt-3 text-[color:var(--color-bone)]/70 text-sm font-body leading-relaxed">
                  {card.body}
                </p>
              </a>
            )
          })}
        </div>
        <CardCredits
          items={t.cards.map((card) => ({ label: card.label, credit: creditFor(cardImage(card.href)) }))}
        />
      </div>
    </section>
  )
}

/**
 * Credit line under the network cards: each card's open-licence photograph with the links CC BY / BY-SA §3(a) and
 * §4(b) require (file page and licence deed). The marks on the pictures are text only because the cards are links.
 */
function CardCredits({ items }: { items: { label: string; credit?: ReturnType<typeof creditFor> }[] }) {
  const lang = useLang()
  const w = SITE_COPY[lang].photo
  const rows = items.filter((i): i is { label: string; credit: NonNullable<ReturnType<typeof creditFor>> } => !!i.credit && i.credit.kind !== 'own' && i.credit.kind !== 'sembo')
  if (!rows.length) return null
  const link = 'lv-tap underline underline-offset-2 hover:text-[color:var(--color-snow)]'
  return (
    <p className="mt-8 text-center max-lg:mx-auto max-lg:w-fit max-lg:text-left text-sm leading-relaxed text-[color:var(--color-bone)]/70 font-body" data-photo-credits>
      {w.credit}:{' '}
      {rows.map((r, i) => (
        <span key={r.label}>
          {i > 0 && '; '}
          <a href={r.credit.sourceUrl} target="_blank" rel="noopener" className={link}>
            {r.label}
          </a>
          : {r.credit.author},{' '}
          <a href={r.credit.licenseUrl} target="_blank" rel="license noopener" className={`${link} whitespace-nowrap`}>
            {r.credit.license}
          </a>
          {r.credit.cropped && ` (${w.cropped})`}
        </span>
      ))}
    </p>
  )
}
