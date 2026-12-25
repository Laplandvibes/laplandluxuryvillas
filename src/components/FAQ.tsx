import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { useLang, useLocalePath, type Lang } from '../i18n/useLang'

/**
 * Home FAQ — editorial Q&A on the onyx "members-club" surface (Cormorant
 * headings, brass accents, bone body). `a` feeds both the visible answer and the
 * FAQPage JSON-LD, so there is a single source of truth.
 *
 * Brand rules honoured: NO invented nightly prices, no fabricated statistics,
 * no banned adjectives.
 *
 * 🔴 WE ARE NOT A BOOKING AGENCY AND NOT A CONCIERGE (Vesa 2026-08-02).
 * An answer must never say we arrange, confirm, quote or hold anything. We
 * read an enquiry and reply with a suggestion; a property's OWN services may
 * be described as the property's. Rates live on the property's booking page.
 * `a` also feeds the FAQPage JSON-LD, so a wrong answer here goes to Google
 * as structured data.
 */
export interface VillaFaq {
  q: string
  a: string
}

export const VILLA_FAQ_BY_LANG: Record<Lang, VillaFaq[]> = {
  en: [
    {
      q: 'What is an aurora villa?',
      a: 'It is a cabin or suite where you can see the sky from indoors. Some have a glass roof above the bed, others a large window or glass wall. Some are separate cabins and some are hotel suites, so check before you book.',
    },
    {
      q: 'What is included in the price?',
      a: 'It varies. Breakfast is included at Arctic TreeHouse, Aurora Village and Levin Iglut, for example. Only some of the rooms have their own sauna. Airport transfers often cost extra, so ask about them.',
    },
    {
      q: 'How many people can stay in one villa?',
      a: 'Glass-roof cabins usually take two to four people. The Kelo-Glass Igloo takes six and the largest apartments at Saaga take eight. Each page shows the number of guests.',
    },
    {
      q: 'When is the best time to see the aurora?',
      a: 'The aurora season runs from late August to early April, when the nights are dark. In Lapland the aurora peaks at around 11.30 pm. The sky has to be clear. You cannot see it in summer, because the nights are light.',
    },
    {
      q: 'Can the property arrange transfers and trips?',
      a: 'Often, yes. Apukka, Star Arctic and the Nellim hotel run their own trips. Arctic TreeHouse arranges airport transfers for an extra charge. Book them when you book your room, because places fill up around Christmas and the winter holidays.',
    },
    {
      q: 'How do I book?',
      a: 'You book directly with the property or on its booking page. The link is on each page. We do not take payments and cannot confirm a booking. We are happy to help you choose.',
    },
  ],

  fi: [
    {
      q: 'Mikä revontulihuvila on?',
      a: 'Se on mökki tai sviitti, josta näet taivaan sisältä. Osassa on lasikatto sängyn yllä, osassa iso ikkuna tai lasiseinä. Osa on erillisiä mökkejä ja osa hotellin sviittejä, joten tarkista se ennen varaamista.',
    },
    {
      q: 'Mitä hintaan kuuluu?',
      a: 'Se vaihtelee paikoittain. Aamiainen kuuluu hintaan esimerkiksi Arctic TreeHousessa, Aurora Villagessa ja Levin Igluissa. Oma sauna on vain osassa huoneita. Lentokenttäkuljetus maksetaan usein erikseen, joten kysy siitä.',
    },
    {
      q: 'Montako henkilöä huvilaan mahtuu?',
      a: 'Lasikattoisiin mökkeihin mahtuu yleensä kahdesta neljään. Kelo-Glass Iglooseen mahtuu kuusi ja Saagan suurimpiin huoneistoihin kahdeksan. Henkilömäärä näkyy jokaisen majoituksen sivulla.',
    },
    {
      q: 'Milloin revontulia näkee parhaiten?',
      a: 'Revontulikausi kestää elokuun lopusta huhtikuun alkuun, kun yöt ovat pimeitä. Lapissa revontulia näkyy eniten kello 23.30 aikaan. Taivaan pitää olla selkeä. Kesällä revontulia ei näe, koska yöt ovat valoisia.',
    },
    {
      q: 'Saako majoituksesta kuljetuksen ja retkiä?',
      a: 'Usein saa. Apukalla, Star Arcticilla ja Nellimin hotellilla on omia retkiä. Arctic TreeHouse järjestää lentokenttäkuljetuksia lisämaksusta. Varaa ne samalla kun varaat huoneen, sillä joulun ja talvilomien aikaan paikat täyttyvät.',
    },
    {
      q: 'Miten varaan?',
      a: 'Varaat suoraan majoituspaikasta tai sen varaussivulta. Linkki on jokaisen majoituksen sivulla. Me emme ota maksuja emmekä voi vahvistaa varausta. Autamme mielellämme valinnassa.',
    },
  ],

  de: [
    {
      q: 'Was ist eine Polarlicht-Villa?',
      a: 'Eine Hütte oder Suite, aus der Sie den Himmel von innen sehen. Manche haben ein Glasdach über dem Bett, andere ein großes Fenster oder eine Glaswand. Manche sind freistehende Hütten, andere Hotelsuiten, prüfen Sie das also vor der Buchung.',
    },
    {
      q: 'Was ist im Preis enthalten?',
      a: 'Das ist unterschiedlich. Das Frühstück ist zum Beispiel im Arctic TreeHouse, im Aurora Village und bei Levin Iglut inklusive. Eine eigene Sauna haben nur manche Zimmer. Der Flughafentransfer kostet oft extra, fragen Sie danach.',
    },
    {
      q: 'Für wie viele Personen ist eine Villa gedacht?',
      a: 'In Hütten mit Glasdach passen meist zwei bis vier Personen. Das Kelo-Glass Igloo bietet Platz für sechs, die größten Apartments im Saaga für acht. Die Personenzahl steht auf der Seite jeder Unterkunft.',
    },
    {
      q: 'Wann sieht man Polarlichter am besten?',
      a: 'Die Polarlichtsaison dauert von Ende August bis Anfang April, wenn die Nächte dunkel sind. In Lappland sind Polarlichter am häufigsten gegen 23.30 Uhr zu sehen. Der Himmel muss klar sein. Im Sommer sieht man sie nicht, weil die Nächte hell sind.',
    },
    {
      q: 'Organisiert die Unterkunft Transfers und Ausflüge?',
      a: 'Oft ja. Apukka, Star Arctic und das Hotel in Nellim bieten eigene Ausflüge an. Arctic TreeHouse organisiert Flughafentransfers gegen Aufpreis. Buchen Sie alles zusammen mit dem Zimmer, denn um Weihnachten und in den Winterferien sind die Plätze schnell weg.',
    },
    {
      q: 'Wie buche ich?',
      a: 'Sie buchen direkt bei der Unterkunft oder auf ihrer Buchungsseite. Der Link steht auf der Seite jeder Unterkunft. Wir nehmen keine Zahlungen an und können keine Buchung bestätigen. Bei der Auswahl helfen wir gern.',
    },
  ],

  ja: [
    {
      q: 'オーロラヴィラとは？',
      a: '室内から空が見えるキャビンやスイートのことです。ベッドの上がガラス天井の宿もあれば、大きな窓やガラス壁の宿もあります。独立したキャビンとホテルのスイートがあるので、予約の前にご確認ください。',
    },
    {
      q: '料金には何が含まれますか？',
      a: '宿によって違います。例えばArctic TreeHouse、Aurora Village、Levin Iglutは朝食付きです。専用サウナがあるのは一部の部屋だけです。空港送迎は別料金のことが多いので、お尋ねください。',
    },
    {
      q: '1棟に何人泊まれますか？',
      a: 'ガラス天井のキャビンは、たいてい2〜4名です。Kelo-Glass Iglooは6名、Saagaの一番大きなアパートメントは8名まで泊まれます。定員は各宿のページに載せています。',
    },
    {
      q: 'オーロラが一番よく見えるのはいつですか？',
      a: 'オーロラのシーズンは、夜が暗い8月下旬から4月上旬までです。ラップランドで最もよく見えるのは23時30分ごろです。空が晴れている必要があります。夏は夜が明るいので見えません。',
    },
    {
      q: '宿で送迎やツアーを手配できますか？',
      a: 'できることが多いです。Apukka、Star Arctic、ネッリムのホテルには独自のツアーがあります。Arctic TreeHouseは別料金で空港送迎を手配します。クリスマスと冬休みは混み合うので、部屋と一緒に予約しましょう。',
    },
    {
      q: '予約はどうすればいいですか？',
      a: '宿に直接、または宿の予約ページから予約します。リンクは各宿のページにあります。私たちは支払いをお受けせず、予約の確定もできません。宿選びは喜んでお手伝いします。',
    },
  ],

  es: [
    {
      q: '¿Qué es una villa para ver auroras?',
      a: 'Es una cabaña o suite desde la que se ve el cielo sin salir. Unas tienen techo de cristal sobre la cama, otras una ventana grande o una pared de cristal. Unas son cabañas independientes y otras suites de hotel, así que compruébelo antes de reservar.',
    },
    {
      q: '¿Qué incluye el precio?',
      a: 'Depende del lugar. El desayuno está incluido, por ejemplo, en Arctic TreeHouse, Aurora Village y Levin Iglut. Solo algunas habitaciones tienen sauna propia. El traslado del aeropuerto suele pagarse aparte, así que pregunte.',
    },
    {
      q: '¿Cuántas personas caben en una villa?',
      a: 'En las cabañas con techo de cristal suelen caber de dos a cuatro personas. En el Kelo-Glass Igloo caben seis y en los apartamentos más grandes del Saaga, ocho. El número de personas está en la página de cada alojamiento.',
    },
    {
      q: '¿Cuándo se ven mejor las auroras?',
      a: 'La temporada de auroras va de finales de agosto a principios de abril, cuando las noches son oscuras. En Laponia se ven más hacia las 23.30. El cielo tiene que estar despejado. En verano no se ven, porque las noches son claras.',
    },
    {
      q: '¿Organiza el alojamiento traslados y excursiones?',
      a: 'A menudo, sí. Apukka, Star Arctic y el hotel de Nellim tienen excursiones propias. Arctic TreeHouse organiza traslados al aeropuerto con coste adicional. Resérvelos junto con la habitación, porque en Navidad y en las vacaciones de invierno se llena todo.',
    },
    {
      q: '¿Cómo reservo?',
      a: 'Reserva directamente con el alojamiento o en su página de reserva. El enlace está en la página de cada alojamiento. Nosotros no aceptamos pagos ni podemos confirmar reservas. Con gusto le ayudamos a elegir.',
    },
  ],

  'pt-BR': [
    {
      q: 'O que é uma villa para ver a aurora?',
      a: 'É uma cabana ou suíte de onde você vê o céu sem sair. Algumas têm teto de vidro sobre a cama, outras uma janela grande ou uma parede de vidro. Algumas são cabanas separadas e outras são suítes de hotel, então confira antes de reservar.',
    },
    {
      q: 'O que está incluído no preço?',
      a: 'Varia de lugar para lugar. O café da manhã está incluído, por exemplo, no Arctic TreeHouse, no Aurora Village e no Levin Iglut. Só alguns quartos têm sauna própria. O traslado do aeroporto costuma ser pago à parte, então pergunte.',
    },
    {
      q: 'Quantas pessoas cabem em uma villa?',
      a: 'As cabanas com teto de vidro costumam acomodar de duas a quatro pessoas. O Kelo-Glass Igloo acomoda seis e os maiores apartamentos do Saaga, oito. O número de pessoas está na página de cada hospedagem.',
    },
    {
      q: 'Qual é a melhor época para ver a aurora?',
      a: 'A temporada da aurora vai do fim de agosto ao início de abril, quando as noites são escuras. Na Lapônia, ela aparece mais por volta das 23h30. O céu precisa estar limpo. No verão não dá para vê-la, porque as noites são claras.',
    },
    {
      q: 'A hospedagem organiza traslados e passeios?',
      a: 'Muitas vezes, sim. Apukka, Star Arctic e o hotel de Nellim têm passeios próprios. O Arctic TreeHouse organiza traslados do aeroporto, pagos à parte. Reserve junto com o quarto, porque tudo lota no Natal e nas férias de inverno.',
    },
    {
      q: 'Como faço a reserva?',
      a: 'Você reserva direto com a hospedagem ou na página de reserva dela. O link está na página de cada hospedagem. Nós não recebemos pagamentos e não podemos confirmar reservas. Ajudamos com prazer na escolha.',
    },
  ],

  'zh-CN': [
    {
      q: '什么是极光别墅？',
      a: '就是在室内能看到天空的木屋或套房。有的床上方是玻璃屋顶，有的是大窗或玻璃墙。有的是独立木屋，有的是酒店套房，请在预订前确认。',
    },
    {
      q: '价格包含什么？',
      a: '每处住宿不同。例如 Arctic TreeHouse、Aurora Village 和 Levin Iglut 都含早餐。只有部分客房有私人桑拿。机场接送常常另外收费，请咨询。',
    },
    {
      q: '一栋别墅能住几个人？',
      a: '玻璃屋顶木屋一般可住两到四人。Kelo-Glass Igloo 可住六人，Saaga 最大的公寓可住八人。可住人数写在每处住宿的页面上。',
    },
    {
      q: '什么时候最容易看到极光？',
      a: '极光季从8月下旬持续到次年4月上旬，那时夜晚够黑。在拉普兰，23 点 30 分左右极光最多。天空必须晴朗。夏天夜晚太亮，看不到极光。',
    },
    {
      q: '住宿方能安排接送和行程吗？',
      a: '通常可以。Apukka、Star Arctic 和内利姆的酒店都有自己的行程。Arctic TreeHouse 可安排机场接送，另外收费。请和客房一起预订，因为圣诞节和寒假期间很快就会订满。',
    },
    {
      q: '怎么预订？',
      a: '直接向住宿方预订，或在其预订页面上预订。链接在每处住宿的页面上。我们不收款，也无法确认预订。我们很乐意帮您挑选。',
    },
  ],

  ko: [
    {
      q: '오로라 빌라란 무엇인가요?',
      a: '실내에서 하늘을 볼 수 있는 캐빈이나 스위트입니다. 침대 위에 유리 지붕이 있는 곳도 있고 큰 창이나 유리벽이 있는 곳도 있습니다. 독립된 캐빈도 있고 호텔 스위트도 있으니 예약하기 전에 확인하세요.',
    },
    {
      q: '요금에는 무엇이 포함되나요?',
      a: '숙소마다 다릅니다. 예를 들어 Arctic TreeHouse, Aurora Village, Levin Iglut은 조식이 포함됩니다. 전용 사우나는 일부 객실에만 있습니다. 공항 교통편은 따로 요금을 내는 경우가 많으니 문의하세요.',
    },
    {
      q: '빌라 한 채에 몇 명이 묵을 수 있나요?',
      a: '유리 지붕 캐빈에는 보통 두 명에서 네 명이 묵습니다. Kelo-Glass Igloo는 여섯 명, Saaga의 가장 큰 아파트는 여덟 명까지 가능합니다. 인원은 각 숙소 페이지에 나와 있습니다.',
    },
    {
      q: '오로라는 언제 가장 잘 보이나요?',
      a: '오로라 시즌은 밤이 어두운 8월 말부터 4월 초까지입니다. 라플란드에서는 밤 11시 30분 무렵에 가장 많이 나타납니다. 하늘이 맑아야 합니다. 여름에는 밤이 환해서 보이지 않습니다.',
    },
    {
      q: '숙소에서 교통편과 투어를 마련해 주나요?',
      a: '그런 곳이 많습니다. Apukka, Star Arctic, 넬림의 호텔은 자체 투어를 운영합니다. Arctic TreeHouse는 추가 요금을 받고 공항 교통편을 마련해 줍니다. 크리스마스와 겨울 방학에는 자리가 금세 차니 객실과 함께 예약하세요.',
    },
    {
      q: '예약은 어떻게 하나요?',
      a: '숙소에 직접 예약하거나 숙소의 예약 페이지에서 예약합니다. 링크는 각 숙소 페이지에 있습니다. 저희는 결제를 받지 않으며 예약을 확정해 드릴 수 없습니다. 고르는 일은 기꺼이 도와드립니다.',
    },
  ],

  fr: [
    {
      q: 'Qu’est-ce qu’une villa à aurores ?',
      a: 'C’est une cabane ou une suite d’où l’on voit le ciel de l’intérieur. Certaines ont un toit de verre au-dessus du lit, d’autres une grande fenêtre ou une paroi de verre. Il y a des cabanes indépendantes et des suites d’hôtel, vérifiez donc avant de réserver.',
    },
    {
      q: 'Que comprend le prix ?',
      a: 'Cela varie. Le petit-déjeuner est compris à l’Arctic TreeHouse, à Aurora Village et à Levin Iglut, par exemple. Seules certaines chambres ont leur propre sauna. Le transfert depuis l’aéroport est souvent payant, renseignez-vous.',
    },
    {
      q: 'Combien de personnes peuvent loger dans une villa ?',
      a: 'Les cabanes à toit de verre accueillent en général deux à quatre personnes. Le Kelo-Glass Igloo en accueille six et les plus grands appartements du Saaga huit. Chaque page indique le nombre de personnes.',
    },
    {
      q: 'Quel est le meilleur moment pour voir les aurores ?',
      a: 'La saison des aurores va de fin août à début avril, quand les nuits sont sombres. En Laponie, c’est vers 23 h 30 qu’on en voit le plus. Le ciel doit être dégagé. En été, on ne les voit pas, car les nuits sont claires.',
    },
    {
      q: 'L’hébergement peut-il organiser des transferts et des excursions ?',
      a: 'Souvent, oui. Apukka, le Star Arctic et l’hôtel de Nellim ont leurs propres excursions. L’Arctic TreeHouse organise des transferts depuis l’aéroport en supplément. Réservez-les en même temps que la chambre, car tout se remplit à Noël et pendant les vacances d’hiver.',
    },
    {
      q: 'Comment réserver ?',
      a: 'Vous réservez directement auprès de l’hébergement ou sur sa page de réservation. Le lien figure sur chaque page. Nous ne prenons pas de paiements et ne pouvons pas confirmer de réservation. Nous vous aidons volontiers à choisir.',
    },
  ],

  it: [
    {
      q: 'Che cos’è una villa per l’aurora?',
      a: 'È uno chalet o una suite da cui si vede il cielo stando all’interno. Alcuni hanno un tetto di vetro sopra il letto, altri una grande finestra o una parete di vetro. Alcuni sono chalet indipendenti e altri suite d’hotel, quindi controlli prima di prenotare.',
    },
    {
      q: 'Che cosa è incluso nel prezzo?',
      a: 'Dipende. La colazione è inclusa per esempio all’Arctic TreeHouse, ad Aurora Village e a Levin Iglut. Solo alcune camere hanno la propria sauna. Il transfer dall’aeroporto spesso si paga a parte, quindi lo chieda.',
    },
    {
      q: 'Quante persone possono stare in una villa?',
      a: 'Gli chalet con tetto di vetro ospitano di solito da due a quattro persone. Il Kelo-Glass Igloo ne ospita sei e gli appartamenti più grandi del Saaga otto. Il numero di ospiti è sulla pagina di ogni alloggio.',
    },
    {
      q: 'Quando si vede meglio l’aurora?',
      a: 'La stagione dell’aurora va da fine agosto a inizio aprile, quando le notti sono buie. In Lapponia se ne vedono di più intorno alle 23.30. Il cielo deve essere sereno. D’estate non si vede, perché le notti sono luminose.',
    },
    {
      q: 'La struttura può organizzare transfer ed escursioni?',
      a: 'Spesso sì. Apukka, Star Arctic e l’hotel di Nellim hanno escursioni proprie. L’Arctic TreeHouse organizza transfer dall’aeroporto a pagamento. Li prenoti insieme alla camera, perché a Natale e nelle vacanze invernali i posti finiscono.',
    },
    {
      q: 'Come si prenota?',
      a: 'Si prenota direttamente con la struttura o sulla sua pagina di prenotazione. Il link è sulla pagina di ogni alloggio. Noi non accettiamo pagamenti e non possiamo confermare prenotazioni. La aiutiamo volentieri a scegliere.',
    },
  ],

  nl: [
    {
      q: 'Wat is een noorderlichtvilla?',
      a: 'Dat is een cabin of suite waar u de hemel van binnenuit ziet. Sommige hebben een glazen dak boven het bed, andere een groot raam of een glazen wand. Sommige zijn losse cabins en andere hotelsuites, dus controleer dat voor het boeken.',
    },
    {
      q: 'Wat is bij de prijs inbegrepen?',
      a: 'Dat verschilt. Het ontbijt is bijvoorbeeld inbegrepen bij Arctic TreeHouse, Aurora Village en Levin Iglut. Alleen sommige kamers hebben een eigen sauna. Een luchthaventransfer kost vaak extra, dus vraag ernaar.',
    },
    {
      q: 'Hoeveel personen kunnen er in een villa?',
      a: 'In cabins met glazen dak kunnen meestal twee tot vier personen. In de Kelo-Glass Igloo kunnen er zes en in de grootste appartementen van Saaga acht. Het aantal gasten staat op de pagina van elk verblijf.',
    },
    {
      q: 'Wanneer ziet u het noorderlicht het best?',
      a: 'Het noorderlichtseizoen loopt van eind augustus tot begin april, als de nachten donker zijn. In Lapland is het noorderlicht het vaakst rond 23.30 uur te zien. De hemel moet helder zijn. In de zomer ziet u het niet, omdat de nachten licht zijn.',
    },
    {
      q: 'Kan het verblijf transfers en excursies regelen?',
      a: 'Vaak wel. Apukka, Star Arctic en het hotel in Nellim hebben eigen excursies. Arctic TreeHouse regelt luchthaventransfers tegen betaling. Boek ze samen met de kamer, want rond Kerst en in de wintervakanties raakt alles vol.',
    },
    {
      q: 'Hoe boek ik?',
      a: 'U boekt rechtstreeks bij het verblijf of op de boekingspagina ervan. De link staat op de pagina van elk verblijf. Wij nemen geen betalingen aan en kunnen geen boeking bevestigen. We helpen u graag kiezen.',
    },
  ],

  sv: [
    {
      q: 'Vad är en norrskensvilla?',
      a: 'Det är en stuga eller svit där du ser himlen inifrån. En del har glastak över sängen, andra ett stort fönster eller en glasvägg. En del är fristående stugor och en del är hotellsviter, så kontrollera det innan du bokar.',
    },
    {
      q: 'Vad ingår i priset?',
      a: 'Det varierar. Frukost ingår till exempel på Arctic TreeHouse, Aurora Village och Levin Iglut. Bara en del av rummen har egen bastu. Flygplatstransfer kostar ofta extra, så fråga om den.',
    },
    {
      q: 'Hur många får plats i en villa?',
      a: 'Stugor med glastak rymmer oftast två till fyra. Kelo-Glass Igloo rymmer sex och de största lägenheterna på Saaga åtta. Antalet gäster står på varje boendes sida.',
    },
    {
      q: 'När ser man norrsken bäst?',
      a: 'Norrskenssäsongen varar från slutet av augusti till början av april, när nätterna är mörka. I Lappland syns norrskenet mest runt klockan 23.30. Himlen måste vara klar. På sommaren syns det inte, eftersom nätterna är ljusa.',
    },
    {
      q: 'Kan boendet ordna transfer och utflykter?',
      a: 'Ofta, ja. Apukka, Star Arctic och hotellet i Nellim har egna utflykter. Arctic TreeHouse ordnar flygplatstransfer mot extra avgift. Boka dem samtidigt som rummet, för det blir fullt runt jul och sportloven.',
    },
    {
      q: 'Hur bokar jag?',
      a: 'Du bokar direkt hos boendet eller på dess bokningssida. Länken finns på varje boendes sida. Vi tar inte emot betalningar och kan inte bekräfta en bokning. Vi hjälper dig gärna att välja.',
    },
  ],
}

// Contextual links under the FAQ — the natural next step after reading the
// answers (premium_design_standard: FAQ/big blocks get contextual links).
const FAQ_LINKS: Record<Lang, { prompt: string; collection: string; inquiry: string }> = {
  en: { prompt: 'Did not find your answer?', collection: 'See the villas', inquiry: 'Ask for suggestions' },
  fi: { prompt: 'Etkö löytänyt vastausta?', collection: 'Katso huvilat', inquiry: 'Pyydä ehdotus' },
  de: { prompt: 'Keine Antwort gefunden?', collection: 'Zu den Villen', inquiry: 'Vorschläge anfragen' },
  ja: { prompt: '答えが見つかりませんでしたか？', collection: 'ヴィラを見る', inquiry: '提案を頼む' },
  es: { prompt: '¿No ha encontrado la respuesta?', collection: 'Ver las villas', inquiry: 'Pedir sugerencias' },
  'pt-BR': { prompt: 'Não encontrou a resposta?', collection: 'Ver as vilas', inquiry: 'Pedir sugestões' },
  'zh-CN': { prompt: '没有找到答案？', collection: '查看别墅', inquiry: '请求推荐' },
  ko: { prompt: '답을 찾지 못하셨나요?', collection: '빌라 보기', inquiry: '추천 요청' },
  fr: { prompt: 'Vous n’avez pas trouvé la réponse ?', collection: 'Voir les villas', inquiry: 'Demander des suggestions' },
  it: { prompt: 'Non ha trovato la risposta?', collection: 'Vedi le ville', inquiry: 'Chiedi una proposta' },
  nl: { prompt: 'Geen antwoord gevonden?', collection: "Bekijk de villa's", inquiry: 'Vraag om suggesties' },
  sv: { prompt: 'Hittade du inte svaret?', collection: 'Se villorna', inquiry: 'Be om förslag' },
}

const HEADINGS: Record<Lang, { eyebrow: string; h2: string }> = {
  en: { eyebrow: 'Good to know', h2: 'Questions before you stay' },
  fi: { eyebrow: 'Hyvä tietää', h2: 'Kysymyksiä ennen oleskelua' },
  de: { eyebrow: 'Gut zu wissen', h2: 'Fragen vor Ihrem Aufenthalt' },
  ja: { eyebrow: '知っておきたいこと', h2: 'ご滞在前のよくある質問' },
  es: { eyebrow: 'Bueno saberlo', h2: 'Preguntas antes de su estancia' },
  'pt-BR': { eyebrow: 'Bom saber', h2: 'Perguntas antes da sua estadia' },
  'zh-CN': { eyebrow: '了解一下', h2: '入住前的常见问题' },
  ko: { eyebrow: '알아두면 좋아요', h2: '머무시기 전 자주 묻는 질문' },
  fr: { eyebrow: 'Bon à savoir', h2: 'Questions avant votre séjour' },
  it: { eyebrow: 'Utile da sapere', h2: 'Domande prima del soggiorno' },
  nl: { eyebrow: 'Goed om te weten', h2: 'Vragen voor uw verblijf' },
  sv: { eyebrow: 'Bra att veta', h2: 'Frågor inför din vistelse' },
}

export default function FAQ() {
  const lang = useLang()
  const to = useLocalePath()
  const list = VILLA_FAQ_BY_LANG[lang]
  const h = HEADINGS[lang]
  const links = FAQ_LINKS[lang]

  return (
    <section className="bg-[color:var(--color-onyx)] py-14 sm:py-20 md:py-32 border-y border-[color:var(--color-mist)]/60">
      <div className="mx-auto max-w-3xl px-5 sm:px-7">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="eyebrow">{h.eyebrow}</span>
          <h2 className="mt-5 font-heading text-4xl md:text-5xl text-[color:var(--color-snow)] leading-[1.1]">
            {h.h2}
          </h2>
        </div>

        <div className="divide-y divide-[color:var(--color-mist)]/60">
          {list.map((faq, i) => (
            <details key={i} className="group py-6">
              <summary className="cursor-pointer list-none flex items-start justify-between gap-5">
                <h3 className="font-heading text-2xl md:text-[1.7rem] text-[color:var(--color-snow)] leading-snug">
                  {faq.q}
                </h3>
                <span
                  className="mt-1 shrink-0 text-[color:var(--color-brass)] text-xl leading-none transition-transform duration-300 group-open:rotate-45"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="mt-4 text-[color:var(--color-bone)]/75 text-[15px] sm:text-base leading-relaxed font-body">
                {faq.a}
              </p>
            </details>
          ))}
        </div>

        {/* Contextual links — the natural next step after the answers. */}
        <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-x-8 gap-y-4 text-center">
          <span className="text-[color:var(--color-bone)]/75 text-sm font-body">{links.prompt}</span>
          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            <Link
              to={to('/villas')}
              className="lv-tap inline-flex items-center gap-1.5 text-[color:var(--color-brass)] hover:text-[color:var(--color-brass-bright)] text-[12px] tracking-[0.18em] uppercase font-body group"
            >
              {links.collection}
              <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
            <Link
              to={to('/private-inquiry')}
              className="lv-tap inline-flex items-center gap-1.5 text-[color:var(--color-brass)] hover:text-[color:var(--color-brass-bright)] text-[12px] tracking-[0.18em] uppercase font-body group"
            >
              {links.inquiry}
              <ArrowUpRight size={13} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
