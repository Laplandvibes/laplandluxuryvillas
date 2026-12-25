import { useLang, type Lang } from '../i18n/useLang'
import { sisterHref } from '../lib/sisterHref'
import { Nuoli, Osio, OsionOtsikko, type Vari } from './evOsat'

/**
 * Kolme suomalaista tuotetta mukaan kotiin (Vesa 12.8.2026). Linkki vie verkoston omalle sivulle laplandgifts.com, jossa ovat tuore hinta,
 * toimitusmaat ja kauppa. Hintaa ei toisteta tässä, koska se vanhenee muutamassa viikossa. Osio lupaa toimituksen ulkomaille, joten tähän
 * kelpaa vain tuote, jonka kauppa toimittaa Suomen ulkopuolelle: Marttiini ja Pahkataide kaikkialle, North Outdoor EU-maihin (laplandgifts
 * src/data/partners.ts, luettu 25.12.2026). Finlaysonin pellavasetti vaihtui pois, koska kauppa toimittaa vain Manner-Suomeen.
 */
interface Tuote {
  slug: string
  image: string
  /** Kuva valkoista vasten: näytetään kokonaan eikä rajata. */
  kokonaan?: true
  name: Record<Lang, string>
  note: Record<Lang, string>
}

const TUOTTEET: Tuote[] = [
  {
    slug: 'north-outdoor-sointu-cardigan',
    image: 'prod-north-outdoor-sointu-cardigan',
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
    slug: 'pahkataide-kuksa-bear',
    image: 'prod-pahkataide-kuksa-bear',
    name: {
      fi: 'Pahkataide Visaluukuksa Karhu',
      en: 'Pahkataide curly birch kuksa with a bear bone inlay',
      de: 'Pahkataide Kuksa aus Maserbirke mit Bären-Knocheneinlage',
      sv: 'Pahkataide kåsa i masurbjörk med björn i beninläggning',
      fr: 'Kuksa Pahkataide en bouleau madré avec un ours en os',
      es: 'Kuksa Pahkataide de abedul rizado con oso en hueso',
      it: 'Kuksa Pahkataide in betulla fiammata con orso in osso',
      nl: 'Pahkataide kuksa van vlamberken met benen beerinleg',
      'pt-BR': 'Kuksa Pahkataide de bétula flamejada com urso em osso',
      ja: 'パフカタイデ カーリーバーチのククサ 骨の象嵌入り（クマ）',
      'zh-CN': 'Pahkataide 卷纹桦木库克萨，骨片镶嵌熊图案',
      ko: '파흐카타이데 무늬자작나무 쿡사, 곰 무늬 뼈 상감',
    },
    note: {
      fi: 'Visakoivusta tehty puukuppi, jonka kahvassa on karhu luuhun kaiverrettuna.',
      en: 'A wooden cup made from curly birch, with a bear on the bone inlay of the handle.',
      de: 'Eine Kuksa aus Maserbirke, mit einer Knocheneinlage am Griff, die einen Bären zeigt.',
      sv: 'En kåsa i masurbjörk, med en beninläggning på handtaget som bär ett björnmotiv.',
      fr: 'Une kuksa en bouleau madré, dont la poignée porte une incrustation en os à motif d’ours.',
      es: 'Una kuksa de abedul rizado con una incrustación de hueso en el asa con un motivo de oso.',
      it: 'Una kuksa in betulla fiammata con un intarsio in osso sul manico che raffigura un orso.',
      nl: 'Een kuksa van vlamberkenhout met op het handvat een benen inleg met een beer als motief.',
      'pt-BR': 'Uma kuksa de bétula flamejada, com uma incrustação de osso no cabo que traz um urso.',
      ja: 'カーリーバーチで作られたククサ。持ち手にはクマを描いた骨の象嵌があります。',
      'zh-CN': '用卷纹桦木制成的库克萨，手柄上镶有刻着熊的骨片。',
      ko: '무늬자작나무로 만든 쿡사로, 손잡이에 곰을 새긴 뼈 상감이 있습니다.',
    },
  },
  {
    slug: 'marttiini-lapinleuku-255',
    image: 'prod-marttiini-lapinleuku-255',
    kokonaan: true,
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

const COPY: Record<Lang, { h2: string; lede: string; cta: string; myyja: string }> = {
  fi: {
    h2: 'Esineet, jotka jäävät',
    lede: 'Kolme suomalaista tuotetta, jotka voit tilata kotiin myös ulkomaille.',
    cta: 'Katso tuote',
    myyja: 'Tuotteet myy ja lähettää suomalainen verkkokauppa.',
  },
  en: {
    h2: 'The things that stay',
    lede: 'Three Finnish products you can order home, also outside Finland.',
    cta: 'See the product',
    myyja: 'A Finnish online shop sells and ships the products.',
  },
  de: {
    h2: 'Die Dinge, die bleiben',
    lede: 'Drei finnische Produkte, die Sie sich auch ins Ausland nach Hause schicken lassen können.',
    cta: 'Produkt ansehen',
    myyja: 'Verkauf und Versand übernimmt ein finnischer Onlineshop.',
  },
  sv: {
    h2: 'Sakerna som blir kvar',
    lede: 'Tre finska produkter som du kan beställa hem, även utanför Finland.',
    cta: 'Se produkten',
    myyja: 'En finsk nätbutik säljer och skickar produkterna.',
  },
  fr: {
    h2: 'Ce qui reste',
    lede: 'Trois produits finlandais que vous pouvez commander chez vous, même hors de Finlande.',
    cta: 'Voir le produit',
    myyja: 'Une boutique en ligne finlandaise vend et expédie les produits.',
  },
  es: {
    h2: 'Lo que se queda',
    lede: 'Tres productos finlandeses que puede pedir a casa, también fuera de Finlandia.',
    cta: 'Ver el producto',
    myyja: 'Una tienda en línea finlandesa vende y envía los productos.',
  },
  it: {
    h2: 'Le cose che restano',
    lede: 'Tre prodotti finlandesi che può ordinare a casa, anche fuori dalla Finlandia.',
    cta: 'Vedi il prodotto',
    myyja: 'I prodotti sono venduti e spediti da un negozio online finlandese.',
  },
  nl: {
    h2: 'De dingen die blijven',
    lede: 'Drie Finse producten die u naar huis kunt laten sturen, ook buiten Finland.',
    cta: 'Bekijk het product',
    myyja: 'Een Finse webwinkel verkoopt en verstuurt de producten.',
  },
  'pt-BR': {
    h2: 'O que fica',
    lede: 'Três produtos finlandeses que você pode pedir em casa, também fora da Finlândia.',
    cta: 'Ver o produto',
    myyja: 'Uma loja on-line finlandesa vende e envia os produtos.',
  },
  ja: {
    h2: 'あとに残るもの',
    lede: '海外からも自宅に取り寄せられる、フィンランドの3つの品。',
    cta: '商品を見る',
    myyja: '販売と発送はフィンランドのオンラインショップが行います。',
  },
  'zh-CN': {
    h2: '留下来的东西',
    lede: '三件芬兰好物，在芬兰以外也能订购送到家。',
    cta: '查看商品',
    myyja: '商品由一家芬兰网店销售和发货。',
  },
  ko: {
    h2: '남는 물건들',
    lede: '핀란드 밖에서도 집으로 주문할 수 있는 핀란드 제품 세 가지.',
    cta: '상품 보기',
    myyja: '판매와 배송은 핀란드 온라인 상점이 맡습니다.',
  },
}

export default function LaplandObjects({ yla, ala }: { yla: Vari; ala: Vari }) {
  const lang = useLang()
  const c = COPY[lang]
  return (
    <Osio yla={yla} ala={ala}>
      <OsionOtsikko otsikko={c.h2} johdanto={`${c.lede}${lang === 'ja' || lang === 'zh-CN' ? '' : ' '}${c.myyja}`} />
      <div className="lx-kortit lx-kortit--rivit" data-maara={TUOTTEET.length}>
        {TUOTTEET.map((t) => (
          <a key={t.slug} className="ev-kortti lx-tuote" href={sisterHref(`https://laplandgifts.com/product/${t.slug}/`, lang)} target="_blank" rel="noopener">
            <div className="ev-kortti-kuva" data-kokonaan={t.kokonaan}><img src={`/img/objects/${t.image}.webp`} alt={t.name[lang]} loading="lazy" decoding="async" /></div>
            <div className="ev-kortti-sisus">
              <h3>{t.name[lang]}</h3>
              <p>{t.note[lang]}</p>
              <span className="ev-linkki">{c.cta}<Nuoli suunta="ulos" /></span>
            </div>
          </a>
        ))}
      </div>
    </Osio>
  )
}
