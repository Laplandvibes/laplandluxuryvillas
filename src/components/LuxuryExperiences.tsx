import { ArrowUpRight } from 'lucide-react'
import { LUXURY_PICKS, PRICE_AS_OF, VERIFIED_ON, isLuxuryPriceFresh } from '../shared/gyg/luxury'
import { gygAvailable } from '../shared/gyg/picks'
import GYG_MEDIA_RAW from '../data/gygMedia.json'
import { gygProduct } from '../lib/affiliate'
import { trackAffiliateClick } from '../lib/analytics'
import { useLang, type Lang } from '../i18n/useLang'

/** Retken järjestäjän oma tuotekuva, haettu tuotteen omalta sivulta.
 *  Kuitti per kuva (lähde-URL, CDN-osoite, hakupäivä) on gygMedia.json:issa. */
const GYG_MEDIA = GYG_MEDIA_RAW as Record<string, { image: string; title: string; source: string }>

// ─────────────────────────────────────────────────────────────────────────────
// LuxuryExperiences — the fifteen bookable private experiences.
//
// Vesa 2026-08-01: "miksi meillä ei ole täällä myynnissä vaikka piti olla
// tehtynä jokaiselle sivulle jo syvälinkitetyt luksustuotteet myyntiin?"
//
// They existed as curation and never reached a page: the "Luksus & yksityiset"
// bucket in `shared/activities/heroes.ts` is annotated "→ laplandluxuryvillas
// .com", but the site was missing from `scripts/gyg-rollout.mjs`'s SITES list,
// so nothing was ever rolled out. Meanwhile the five hand-written experience
// CTAs on this site all pointed at `lapland-finland-l2652/?q=…`, and a
// GetYourGuide LOCATION page ignores `?q=` — every one of them landed on the
// same bare listing.
//
// Each card here opens ONE product's own booking page, through the Worker so
// the click lands in D1. Vesa's rule, 2026-07-31: if we name the experience,
// the button belongs on that operator's page, where the visitor picks a date
// and adds to cart. Not a search.
//
// Prices are GetYourGuide's own and are rendered with the source and the date
// beside them, never as our price.
// ─────────────────────────────────────────────────────────────────────────────

const COPY: Record<Lang, { eyebrow: string; h2: string; lede: string; cta: string; from: string; priceNote: (p: string, v: string) => string }> = {
  fi: { eyebrow: 'Varattavissa', h2: 'Yksityiset retket', lede: 'Valitse päivä ja maksa varaussivulla. Sieltä näet myös hinnan, kestön ja lähtöpaikan.', cta: 'Katso vapaat päivät', from: 'alkaen', priceNote: (p, v) => `Hinnat on luettu GetYourGuiden sivulta ${p}. Retkien sivut on tarkistettu ${v}.` },
  en: { eyebrow: 'Bookable', h2: 'Private trips', lede: "Choose a date and pay on the booking page. It also shows the price, the length and the starting point.", cta: 'See free dates', from: 'from', priceNote: (p, v) => `Prices were read on GetYourGuide on ${p}. Trip pages were checked on ${v}.` },
  de: { eyebrow: 'Buchbar', h2: 'Private Ausflüge', lede: 'Wählen Sie ein Datum und bezahlen Sie auf der Buchungsseite. Dort sehen Sie auch Preis, Dauer und Startpunkt.', cta: 'Freie Termine ansehen', from: 'ab', priceNote: (p, v) => `Die Preise wurden am ${p} bei GetYourGuide abgelesen. Die Seiten der Ausflüge wurden am ${v} geprüft.` },
  ja: { eyebrow: '予約できます', h2: 'プライベートツアー', lede: '日にちを選び、予約ページでお支払いください。料金、所要時間、出発場所もそこで確認できます。', cta: '空いている日を見る', from: '', priceNote: (p, v) => `料金は${p}にGetYourGuideで確認しました。ツアーのページは${v}に確認しました。` },
  es: { eyebrow: 'Reservable', h2: 'Excursiones privadas', lede: 'Elija una fecha y pague en la página de reserva. Allí verá también el precio, la duración y el punto de salida.', cta: 'Ver fechas libres', from: 'desde', priceNote: (p, v) => `Precios leídos en GetYourGuide el ${p}. Páginas de las excursiones comprobadas el ${v}.` },
  'pt-BR': { eyebrow: 'Reservável', h2: 'Passeios privativos', lede: 'Escolha uma data e pague na página de reserva. Ali você também vê o preço, a duração e o ponto de partida.', cta: 'Ver datas livres', from: 'a partir de', priceNote: (p, v) => `Preços lidos no GetYourGuide em ${p}. Páginas dos passeios conferidas em ${v}.` },
  'zh-CN': { eyebrow: '可预订', h2: '私人行程', lede: '选好日期，在预订页面付款。那里还能看到价格、时长和出发地点。', cta: '查看可订日期', from: '起价', priceNote: (p, v) => `价格于 ${p} 在 GetYourGuide 上查得。行程页面于 ${v} 核对。` },
  ko: { eyebrow: '예약 가능', h2: '프라이빗 투어', lede: '날짜를 고르고 예약 페이지에서 결제하세요. 요금과 소요 시간, 출발 장소도 그곳에서 볼 수 있습니다.', cta: '가능한 날짜 보기', from: '부터', priceNote: (p, v) => `요금은 ${p}에 GetYourGuide에서 확인했습니다. 투어 페이지는 ${v}에 점검했습니다.` },
  fr: { eyebrow: 'Réservable', h2: 'Excursions privées', lede: "Choisissez une date et payez sur la page de réservation. Vous y voyez aussi le prix, la durée et le lieu de départ.", cta: 'Voir les dates libres', from: 'à partir de', priceNote: (p, v) => `Prix relevés sur GetYourGuide le ${p}. Pages des excursions vérifiées le ${v}.` },
  it: { eyebrow: 'Prenotabile', h2: 'Escursioni private', lede: "Scelga una data e paghi sulla pagina di prenotazione. Lì vede anche il prezzo, la durata e il punto di partenza.", cta: 'Veda le date libere', from: 'da', priceNote: (p, v) => `Prezzi letti su GetYourGuide il ${p}. Pagine delle escursioni controllate il ${v}.` },
  nl: { eyebrow: 'Te boeken', h2: 'Privé-excursies', lede: 'Kies een datum en betaal op de boekingspagina. Daar ziet u ook de prijs, de duur en het vertrekpunt.', cta: 'Bekijk vrije data', from: 'vanaf', priceNote: (p, v) => `Prijzen gelezen op GetYourGuide op ${p}. Pagina’s van de excursies gecontroleerd op ${v}.` },
  sv: { eyebrow: 'Bokningsbart', h2: 'Privata utflykter', lede: 'Välj datum och betala på bokningssidan. Där ser du också pris, längd och startplats.', cta: 'Se lediga datum', from: 'från', priceNote: (p, v) => `Priserna lästes på GetYourGuide ${p}. Utflykternas sidor kontrollerades ${v}.` },
}

type Props = {
  /** Rajaa yhteen osioon. Ilman tata rendataan kaikki viisitoista. */
  category?: 'aurora' | 'wilderness' | 'other'
  /** Osion oma silmaotsikko, otsikko ja ingressi. Ilman naita kaytetaan komponentin omaa copya. */
  eyebrow?: string
  title?: string
  intro?: string
  /** Vuorottelee taustan, jotta osiot erottuvat toisistaan. */
  tone?: 'onyx' | 'night'
  /** Osion ankkuri sivun sisaiseen linkitykseen. */
  id?: string
}

/**
 * 🔴 YKSI kortti koko sivulle (21.9.2026). Aiemmin elamyssivulla oli kaksi eri
 * korttityylia: kasin kirjoitetut "elamykset" isolla kuvalla ja nama viisitoista
 * pelkkana tekstina. Vesa: "nyt tama on vahan kuin tilkkutakki, kaikki vahan
 * hajallaan." Nyt koko sivu kayttaa tata yhta korttia, ja kuva tulee retken
 * omalta tuotesivulta.
 */
export default function LuxuryExperiences({ category, eyebrow, title, intro, tone = 'onyx', id }: Props = {}) {
  const lang = useLang()
  const c = COPY[lang] ?? COPY.en
  const fmt = (n: number) => new Intl.NumberFormat(lang === 'en' ? 'en-GB' : lang, { maximumFractionDigits: 0 }).format(n)
  // 🔴 18.10.2026: a product measured empty or redirecting in this locale gets no card
  // (GYG_UNAVAILABLE in picks.ts; Sampo and the 7 h snowmobile are empty in English only).
  const picks = LUXURY_PICKS.filter((p) => (!category || p.category === category) && gygAvailable(p.path, lang))
  if (picks.length === 0) return null

  return (
    <section
      id={id}
      className={
        tone === 'night'
          ? 'bg-[color:var(--color-deep-night)] py-16 md:py-24'
          : 'bg-[color:var(--color-onyx)] py-16 md:py-24 border-y border-[color:var(--color-mist)]/60'
      }
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-7">
        <span className="eyebrow block text-center lg:text-left">{eyebrow ?? c.eyebrow}</span>
        <h2 className="mt-3 font-heading text-3xl md:text-4xl text-[color:var(--color-snow)] leading-[1.1] text-center lg:text-left">{title ?? c.h2}</h2>
        <p className="mt-4 max-w-2xl mx-auto w-fit lg:mx-0 lg:w-auto text-[color:var(--color-bone)]/85 font-body leading-relaxed">{intro ?? c.lede}</p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 sm:max-lg:[&>*:last-child:nth-child(odd)]:col-span-2 sm:max-lg:[&>*:last-child:nth-child(odd)]:justify-self-center sm:max-lg:[&>*:last-child:nth-child(odd)]:w-[calc(50%_-_0.625rem)]">
          {picks.map((p) => {
            const id = p.path.slice(p.path.lastIndexOf('-t') + 2)
            const href = gygProduct(p.path, `experience_${id}`, lang)
            return (
              <a
                key={p.path}
                href={href}
                target="_blank"
                rel="sponsored nofollow noopener"
                onClick={() => trackAffiliateClick('gyg', `luxury_experience:${id}`, href)}
                className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[color:var(--color-mist)]/60 bg-[color:var(--color-deep-night)] no-underline transition-colors hover:border-[color:var(--color-brass)]/60"
              >
                {/* 🔴 Retken JÄRJESTÄJÄN oma valokuva, haettu tuotteen omalta
                    sivulta jonne tämä nappi vie (scripts/fetch-gyg-media.mjs,
                    kuitit src/data/gygMedia.json). Vesa 21.9.2026: "miksi näissä
                    ei ole kuvia getyourguiden syötteestä". Ei tekoälyä eikä
                    kuvapankkia: tämä on kuva juuri tästä retkestä. */}
                {GYG_MEDIA[id]?.image && (
                  <div className="aspect-[3/2] w-full overflow-hidden bg-[color:var(--color-onyx)]">
                    <img
                      src={GYG_MEDIA[id].image}
                      alt=""
                      loading="lazy"
                      decoding="async"
                      width={1200}
                      height={800}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                <div className="p-6 pb-4">
                  <div className="mb-2 flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] font-body text-[color:var(--color-bone)]/75">
                    <span>{p.place}</span>
                    {p.duration && (
                      <>
                        <span className="text-[color:var(--color-mist)]">·</span>
                        <span>{p.duration}</span>
                      </>
                    )}
                  </div>
                  <h3 className="font-heading text-xl text-[color:var(--color-snow)] leading-tight">{p.title}</h3>
                </div>

                <div className="flex items-end justify-between gap-3 px-6 pb-6">
                  {/* Yli 7 vrk vanha GYG-hinta ei näy (Vesa 4.10.2026, shared/gyg/luxury.ts). */}
                  {isLuxuryPriceFresh() ? (
                    <div>
                      <div className="text-[10px] uppercase tracking-[0.16em] font-body text-[color:var(--color-bone)]/70">{c.from}</div>
                      <div className="font-heading text-xl text-[color:var(--color-brass)]">{fmt(p.price)} €</div>
                    </div>
                  ) : <div />}
                  <span className="inline-flex shrink-0 items-center gap-1.5 border border-[color:var(--color-brass)]/70 px-3.5 py-2 text-[10px] tracking-[0.18em] uppercase font-body text-[color:var(--color-brass)] transition-colors group-hover:bg-[color:var(--color-brass)] group-hover:text-[color:var(--color-deep-night)]">
                    {c.cta}
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </span>
                </div>
              </a>
            )
          })}
        </div>

        {isLuxuryPriceFresh() && (
          <p className="mt-6 text-base leading-relaxed font-body text-[color:var(--color-bone)]/75">{c.priceNote(PRICE_AS_OF, VERIFIED_ON)}</p>
        )}
      </div>
    </section>
  )
}
