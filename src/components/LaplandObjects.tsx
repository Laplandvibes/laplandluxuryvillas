import { ArrowUpRight } from 'lucide-react'
import { useLang, type Lang } from '../i18n/useLang'

// ─────────────────────────────────────────────────────────────────────────────
// LaplandObjects — the things worth taking home from the villa.
//
// Vesa 2026-08-12: "kyllähän näitä kalliita tuotteita pitää luxus sivulle
// sitten laittaa myös tarjolle, mutta hyvällä maulla ja extra hienoilla
// mainoksilla että luxus ja tyylikkyys huokuu, mustaa kiiltoa" — and then,
// when I had built the page on the wrong site: "minä kyllä puhuin luxurista
// niin laplandluxuryvillas.com".
//
// 🔴🔴 TWO OF THE THREE CARDS LINKED TO A 404 (measured 20.9.2026, after Vesa
// clicked one: *"nämä menee 404 sivulle ja eihän me näistä tuotteista edes
// saada provisiota? nämä tuotteet pitää löytyä jostain ja kalleimmat
// mahdolliset myyntiin."*). `lapuan-kankurit-kaamos-blanket` and
// `moomin-mystical-forest-wool-throw` had left the gifts catalogue, so the
// cards sold nothing and earned nothing. A product slug on another site is a
// FOREIGN KEY: it must be checked against that site's live sitemap, not
// remembered. All three below returned HTTP 200 on 20.9.2026.
//
// 🔴 The picks are now the most expensive objects the shop will send abroad,
// which is what Vesa asked for. Measured from `laplandgifts/src/data/`:
// Halti's two shell jackets (280 € / 250 €) are more expensive still, but the
// Halti affiliate programme is the FI shop, which ships inside Finland only
// (partners.ts: `shipsTo: 'fi'`, delivery policy read 4.8.2026), and a card a
// foreign guest cannot order is worse than no card. Iittala and Makia are
// Finland-only for the same reason. Experiences are excluded on purpose: this
// section is about objects that go home in the luggage.
//
// 🔴 The link goes to the laplandgifts product page, not straight to the
// partner. The affiliate wiring, the price date and the shipping badge all
// live there, and duplicating them here would mean two places to keep true.
// This is also the internal network link the ecosystem was missing.
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Nimi ja kuvaus jokaisella sivuston kielellä, kuten sivuston muu copy
 * (`Record<Lang, …>`): puuttuva kieli kaatuu tyyppitarkistukseen eikä
 * putoa englantiin. Tuotenimet laplandgiftsin tuotesivun omassa asussa
 * kaikilla kielillä. pt-BR/ja/zh olivat täällä ensin oikein: giftsin
 * lapp-kantaiset nimet korjattiin samoiksi 5.10.2026 (GLOSSARY Banned alternates).
 */
interface Obj {
  slug: string
  image: string
  price: string
  name: Record<Lang, string>
  note: Record<Lang, string>
}

/** Hinta on kumppanikaupan oma ja luettu tällä päivämäärällä. */
const PRICE_AS_OF = '2026-09-20'

const OBJECTS: Obj[] = [
  {
    slug: 'north-outdoor-sointu-cardigan',
    image: 'prod-north-outdoor-sointu-cardigan',
    price: '199,95 €',
    name: {
      fi: 'North Outdoor Sointu -merinoneuletakki',
      en: 'North Outdoor Sointu merino cardigan',
      de: 'North Outdoor Sointu Merino-Strickjacke',
      sv: 'North Outdoor Sointu merinokofta',
      fr: 'Cardigan mérinos North Outdoor Sointu',
      es: 'Cárdigan de merino North Outdoor Sointu',
      it: 'Cardigan in merino North Outdoor Sointu',
      nl: 'North Outdoor Sointu merinovest',
      'pt-BR': 'Cardigã de merino North Outdoor Sointu',
      ja: 'ノースアウトドア Sointu メリノカーディガン',
      'zh-CN': 'North Outdoor Sointu 美利奴开衫',
      ko: '노스아웃도어 Sointu 메리노 카디건',
    },
    note: {
      fi: 'Suomessa neulottu merinovillatakki. Lämmin mökillä ja ulkona.',
      en: 'A merino cardigan knitted in Finland. Warm in the cabin and outdoors.',
      de: 'Eine in Finnland gestrickte Merinojacke. Warm in der Hütte und draußen.',
      sv: 'En merinokofta stickad i Finland. Varm både i stugan och ute.',
      fr: 'Un gilet en mérinos tricoté en Finlande. Chaud au chalet comme dehors.',
      es: 'Una chaqueta de lana merina tejida en Finlandia. Abriga en la cabaña y al aire libre.',
      it: 'Un cardigan in merino lavorato a maglia in Finlandia. Caldo nello chalet e all’aperto.',
      nl: 'Een merinovest, gebreid in Finland. Warm in de hut en buiten.',
      'pt-BR': 'Um cardigã de lã merino tricotado na Finlândia. Aquece na cabana e ao ar livre.',
      ja: 'フィンランドで編まれたメリノウールのカーディガン。コテージでも屋外でも暖かです。',
      'zh-CN': '在芬兰编织的美利奴羊毛开衫。在小屋里和户外都暖和。',
      ko: '핀란드에서 뜬 메리노 카디건. 오두막에서도 밖에서도 따뜻합니다.',
    },
  },
  {
    slug: 'fl-lino-linen-duvet-set',
    image: 'prod-fl-lino-linen-duvet-set',
    price: '199,95 €',
    name: {
      fi: 'Finlayson Lino-pellavapussilakanasetti',
      en: 'Finlayson Lino linen duvet set',
      de: 'Finlayson Lino Leinen-Bettwäsche-Set',
      sv: 'Finlayson Lino linnepåslakansset',
      fr: 'Parure de couette en lin Finlayson Lino',
      es: 'Juego de funda nórdica de lino Finlayson Lino',
      it: 'Set copripiumino in lino Finlayson Lino',
      nl: 'Finlayson Lino linnen dekbedovertrekset',
      'pt-BR': 'Jogo de capa de edredom de linho Finlayson Lino',
      ja: 'フィンレイソン Lino リネン掛け布団カバーセット',
      'zh-CN': 'Finlayson Lino 亚麻被套组',
      ko: '핀레이슨 Lino 리넨 이불커버 세트',
    },
    note: {
      fi: 'Pestyä pellavaa, joka pehmenee joka pesussa.',
      en: 'Washed linen that gets softer with every wash.',
      de: 'Gewaschenes Leinen, das mit jeder Wäsche weicher wird.',
      sv: 'Tvättat linne som blir mjukare för varje tvätt.',
      fr: 'Du lin lavé, plus doux à chaque lavage.',
      es: 'Lino lavado que se suaviza con cada lavado.',
      it: 'Lino lavato, più morbido a ogni lavaggio.',
      nl: 'Gewassen linnen dat bij elke wasbeurt zachter wordt.',
      'pt-BR': 'Linho lavado que fica mais macio a cada lavagem.',
      ja: '洗うたびに柔らかくなる、ウォッシュドリネン。',
      'zh-CN': '水洗亚麻，越洗越柔软。',
      ko: '빨수록 부드러워지는 워싱 리넨.',
    },
  },
  {
    slug: 'marttiini-lapinleuku-255',
    image: 'prod-marttiini-lapinleuku-255',
    price: '120 €',
    name: {
      fi: 'Marttiini Lapinleuku 255',
      en: 'Marttiini Lapinleuku 255',
      de: 'Marttiini Lapinleuku 255',
      sv: 'Marttiini Lapinleuku 255',
      fr: 'Couteau traditionnel de Laponie Marttiini 255',
      es: 'Cuchillo tradicional de Laponia Marttiini 255',
      it: 'Coltello tradizionale della Lapponia Marttiini 255',
      nl: 'Marttiini Lapinleuku 255',
      'pt-BR': 'Faca tradicional da Lapônia Marttiini 255',
      ja: 'マルッティーニ ラップランドナイフ 255',
      'zh-CN': 'Marttiini 拉普兰刀 255',
      ko: '마르띠니 라플란드 나이프 255',
    },
    note: {
      fi: 'Leveäteräinen puukko rovaniemeläiseltä Marttiinilta.',
      en: 'A broad-bladed knife from Marttiini in Rovaniemi.',
      de: 'Ein Messer mit breiter Klinge von Marttiini aus Rovaniemi.',
      sv: 'En kniv med brett blad från Marttiini i Rovaniemi.',
      fr: 'Un couteau à lame large de Marttiini, à Rovaniemi.',
      es: 'Un cuchillo de hoja ancha de Marttiini, de Rovaniemi.',
      it: 'Un coltello a lama larga di Marttiini, da Rovaniemi.',
      nl: 'Een mes met breed lemmet van Marttiini uit Rovaniemi.',
      'pt-BR': 'Uma faca de lâmina larga da Marttiini, de Rovaniemi.',
      ja: 'ロヴァニエミのMarttiiniによる、刃の広いナイフ。',
      'zh-CN': '罗瓦涅米 Marttiini 出品的宽刃刀。',
      ko: '로바니에미의 Marttiini가 만든, 날이 넓은 칼.',
    },
  },
]

const COPY: Record<Lang, { eyebrow: string; h2: string; lede: string; cta: string; note: string }> = {
  fi: {
    eyebrow: 'Mukaan',
    h2: 'Esineet, jotka jäävät',
    lede: 'Kolme suomalaista tuotetta, jotka voit tilata kotiin myös ulkomaille.',
    cta: 'Katso tuote',
    note: `Hinnat kumppanikaupan omia, luettu ${PRICE_AS_OF}. Tuotteet myy ja lähettää suomalainen kauppa, emme me.`,
  },
  en: {
    eyebrow: 'To take home',
    h2: 'The things that stay',
    lede: 'Three Finnish products you can order home, also outside Finland.',
    cta: 'See the product',
    note: `Prices are the partner shop’s own, read ${PRICE_AS_OF}. A Finnish shop sells and ships these, not us.`,
  },
  de: {
    eyebrow: 'Für zu Hause',
    h2: 'Die Dinge, die bleiben',
    lede: 'Drei finnische Produkte, die Sie sich auch ins Ausland nach Hause schicken lassen können.',
    cta: 'Produkt ansehen',
    note: `Preise vom Partnershop, gelesen am ${PRICE_AS_OF}. Verkauf und Versand über einen finnischen Shop, nicht über uns.`,
  },
  sv: {
    eyebrow: 'Med hem',
    h2: 'Sakerna som blir kvar',
    lede: 'Tre finska produkter som du kan beställa hem, även utanför Finland.',
    cta: 'Se produkten',
    note: `Priser från partnerbutiken, avlästa ${PRICE_AS_OF}. En finländsk butik säljer och skickar dessa, inte vi.`,
  },
  fr: {
    eyebrow: 'À rapporter',
    h2: 'Ce qui reste',
    lede: 'Trois produits finlandais que vous pouvez commander chez vous, même hors de Finlande.',
    cta: 'Voir le produit',
    note: `Prix de la boutique partenaire, relevés le ${PRICE_AS_OF}. Une boutique finlandaise vend et expédie, pas nous.`,
  },
  es: {
    eyebrow: 'Para llevar',
    h2: 'Lo que se queda',
    lede: 'Tres productos finlandeses que puede pedir a casa, también fuera de Finlandia.',
    cta: 'Ver el producto',
    note: `Precios de la tienda asociada, leídos el ${PRICE_AS_OF}. Una tienda finlandesa vende y envía, no nosotros.`,
  },
  it: {
    eyebrow: 'Da portare a casa',
    h2: 'Le cose che restano',
    lede: 'Tre prodotti finlandesi che può ordinare a casa, anche fuori dalla Finlandia.',
    cta: 'Vedi il prodotto',
    note: `Prezzi del negozio partner, letti il ${PRICE_AS_OF}. Vende e spedisce un negozio finlandese, non noi.`,
  },
  nl: {
    eyebrow: 'Mee naar huis',
    h2: 'De dingen die blijven',
    lede: 'Drie Finse producten die u naar huis kunt laten sturen, ook buiten Finland.',
    cta: 'Bekijk het product',
    note: `Prijzen van de partnerwinkel, gelezen op ${PRICE_AS_OF}. Een Finse winkel verkoopt en verzendt, wij niet.`,
  },
  'pt-BR': {
    eyebrow: 'Para levar',
    h2: 'O que fica',
    lede: 'Três produtos finlandeses que você pode pedir em casa, também fora da Finlândia.',
    cta: 'Ver o produto',
    note: `Preços da loja parceira, lidos em ${PRICE_AS_OF}. Uma loja finlandesa vende e envia, não nós.`,
  },
  ja: {
    eyebrow: '持ち帰る',
    h2: 'あとに残るもの',
    lede: '海外からも自宅に取り寄せられる、フィンランドの3つの品。',
    cta: '商品を見る',
    note: `価格は提携店のもので、${PRICE_AS_OF} に確認しました。販売と発送はフィンランドの店で、当サイトではありません。`,
  },
  'zh-CN': {
    eyebrow: '带回家',
    h2: '留下来的东西',
    lede: '三件芬兰好物，在芬兰以外也能订购送到家。',
    cta: '查看商品',
    note: `价格为合作商店自己的定价，于 ${PRICE_AS_OF} 读取。由芬兰的商店销售并寄送，而非我们。`,
  },
  ko: {
    eyebrow: '가져갈 것',
    h2: '남는 물건들',
    lede: '핀란드 밖에서도 집으로 주문할 수 있는 핀란드 제품 세 가지.',
    cta: '상품 보기',
    note: `가격은 제휴 상점의 것이며 ${PRICE_AS_OF}에 확인했습니다. 핀란드의 상점이 판매하고 배송합니다.`,
  },
}

/** laplandgifts on verkoston oma sivusto, joten linkki on tavallinen. */
const giftsUrl = (slug: string, lang: Lang) => {
  const prefix = lang === 'en' ? '' : `/${lang === 'pt-BR' ? 'br' : lang === 'zh-CN' ? 'cn' : lang === 'ko' ? 'kr' : lang}`
  return `https://laplandgifts.com${prefix}/product/${slug}`
}

export default function LaplandObjects() {
  const lang = useLang()
  const c = COPY[lang]

  return (
    <section className="border-y border-[color:var(--color-mist)]/60 bg-[color:var(--color-onyx)] py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-7">
        <span className="eyebrow block text-center lg:text-left">{c.eyebrow}</span>
        <h2 className="mt-3 font-heading text-3xl leading-[1.1] text-[color:var(--color-snow)] md:text-4xl text-center lg:text-left">
          {c.h2}
        </h2>
        <p className="mt-4 max-w-2xl mx-auto w-fit lg:mx-0 lg:w-auto font-body leading-relaxed text-[color:var(--color-bone)]/85">
          {c.lede}
        </p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 sm:max-lg:[&>*:last-child:nth-child(odd)]:col-span-2 sm:max-lg:[&>*:last-child:nth-child(odd)]:justify-self-center sm:max-lg:[&>*:last-child:nth-child(odd)]:w-[calc(50%_-_0.625rem)]">
          {OBJECTS.map((o) => (
            <a
              key={o.slug}
              href={giftsUrl(o.slug, lang)}
              className="group flex flex-col overflow-hidden rounded-lg border border-[color:var(--color-mist)] bg-[color:var(--color-charcoal)] transition-colors hover:border-[color:var(--color-brass)]/70"
            >
              {/* 🔴 Kuvalava on valkoinen mustan kortin sisällä: kumppanien
                  tuotekuvat on kuvattu valkoista vasten, joten musta lava
                  tekisi jokaisesta kuvasta valkoisen laatikon. Sama ratkaisu
                  kuin laplandgiftsin tuotekortissa. */}
              <div className="m-3 mb-0 overflow-hidden rounded bg-white p-4">
                <picture>
                  <source srcSet={`/img/objects/${o.image}.avif`} type="image/avif" />
                  <img
                    src={`/img/objects/${o.image}.webp`}
                    alt={o.name[lang]}
                    width={720}
                    height={720}
                    loading="lazy"
                    decoding="async"
                    className="mx-auto aspect-square w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </picture>
              </div>
              <div className="flex flex-1 flex-col gap-2 p-5">
                <h3 className="font-heading text-xl leading-snug text-[color:var(--color-snow)]">
                  {o.name[lang]}
                </h3>
                <p className="flex-1 font-body text-sm leading-relaxed text-[color:var(--color-bone)]/70">
                  {o.note[lang]}
                </p>
                <div className="mt-2 flex items-center justify-between">
                  <span className="font-heading text-lg text-[color:var(--color-brass)]">
                    {o.price}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-body text-sm text-[color:var(--color-bone)]/80 group-hover:text-[color:var(--color-brass-bright)]">
                    {c.cta}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>

        <p className="mt-8 font-body text-base leading-relaxed text-[color:var(--color-bone)]/75">
          {c.note}
        </p>
      </div>
    </section>
  )
}
