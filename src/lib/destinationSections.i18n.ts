import type { Lang } from './affiliate'

/**
 * Labels for the three destination-page sections added 2026-08-02, after Vesa
 * was asked what was still missing from these pages and answered: images,
 * a map and distances, when to come month by month, and something bookable.
 *
 * Site-local rather than in `shared/destinations/labels.ts` because these
 * sections are this site's design, not yet a network pattern. Promote them
 * there the moment a second site wants them — but not before, or the network
 * inherits a shape nobody else has agreed to.
 *
 * 🔴 No place name appears INSIDE a sentence here. Finnish would need
 * Inarissa / Levillä / Ylläksellä and German in Inari / auf Levi, so headings
 * that name a destination use the `"<Place>: <heading>"` form instead — the
 * same rule `DestinationFaq` follows.
 */
type L = Record<Lang, string>

export const SECTION_LABELS: {
  capWinter: L; capSummer: L;
  locEyebrow: L; locH2: L; locLede: L; arcticCircle: L; thisPlace: L; locNote: L;
  seasonEyebrow: L; seasonH2: L; seasonLede: L; daylight: L; hoursShort: L;
  midnightSun: L; polarNight: L; darkSky: L; seasonMethod: L;
  expEyebrow: L; expH2: L; expLede: L; expFrom: L; expCta: L;
  expNoneCta: L; expNoneNote: L; expPriceNote: L;
} = {
  // ── Editorial image captions ──────────────────────────────────────────────
  // The season, not a description of the photograph: the images are generic
  // northern scenes and must not claim to BE the named place (network rule —
  // no AI image may stand in as the portrait of a real named location).
  capWinter: { en: 'The dark season', fi: 'Pimeä kausi', de: 'Die dunkle Jahreszeit', ja: '暗い季節', es: 'La estación oscura', 'pt-BR': 'A estação escura', 'zh-CN': '暗季', ko: '어두운 계절', fr: 'La saison sombre', it: 'La stagione buia', nl: 'Het donkere seizoen', sv: 'Den mörka årstiden' },
  capSummer: { en: 'The light season', fi: 'Valoisa kausi', de: 'Die helle Jahreszeit', ja: '明るい季節', es: 'La estación luminosa', 'pt-BR': 'A estação clara', 'zh-CN': '亮季', ko: '밝은 계절', fr: 'La saison claire', it: 'La stagione luminosa', nl: 'Het lichte seizoen', sv: 'Den ljusa årstiden' },

  // ── Locator ───────────────────────────────────────────────────────────────
  locEyebrow: { en: 'Where it is', fi: 'Missä se on', de: 'Wo es liegt', ja: '場所', es: 'Dónde está', 'pt-BR': 'Onde fica', 'zh-CN': '所在位置', ko: '위치', fr: 'Où il se trouve', it: 'Dove si trova', nl: 'Waar het ligt', sv: 'Var det ligger' },
  locH2: { en: 'How far north, and how you arrive', fi: 'Kuinka pohjoisessa, ja miten tänne tullaan', de: 'Wie weit im Norden, und wie Sie ankommen', ja: 'どれほど北か、そしてどう着くか', es: 'Cuán al norte, y cómo se llega', 'pt-BR': 'Quão ao norte, e como se chega', 'zh-CN': '有多靠北，以及如何抵达', ko: '얼마나 북쪽인지, 그리고 도착하는 방법', fr: 'À quel point au nord, et comment arriver', it: 'Quanto a nord, e come si arriva', nl: 'Hoe ver noordelijk, en hoe u er komt', sv: 'Hur långt norrut, och hur du kommer hit' },
  locLede: {
    en: 'The scale shows how far the place is from the Arctic Circle. Further north the polar night and the midnight sun last longer, and the aurora shows more often.',
    fi: 'Kartan asteikko näyttää, kuinka kaukana napapiiristä paikka on. Pohjoisessa kaamos ja yötön yö kestävät pidempään, ja revontulia näkyy useammin.',
    de: 'Die Skala zeigt, wie weit der Ort vom Polarkreis entfernt ist. Weiter nördlich dauern Polarnacht und Mitternachtssonne länger, und Polarlichter sind häufiger zu sehen.',
    ja: '目盛りは、その場所が北極圏の線からどのくらい離れているかを示します。北へ行くほど極夜と白夜は長く続き、オーロラもよく見えます。',
    es: 'La escala muestra a qué distancia del Círculo Polar Ártico está el lugar. Más al norte, la noche polar y el sol de medianoche duran más, y la aurora se ve más a menudo.',
    'pt-BR': 'A escala mostra a que distância do Círculo Polar Ártico o lugar fica. Mais ao norte, a noite polar e o sol da meia-noite duram mais, e a aurora aparece com mais frequência.',
    'zh-CN': '刻度显示这里距北极圈有多远。越往北，极夜和白夜持续得越久，极光也出现得越频繁。',
    ko: '눈금은 이곳이 북극권 한계선에서 얼마나 떨어져 있는지 보여 줍니다. 북쪽으로 갈수록 극야와 백야가 길어지고 오로라도 더 자주 나타납니다.',
    fr: "L’échelle montre à quelle distance du cercle polaire se trouve le lieu. Plus au nord, la nuit polaire et le soleil de minuit durent plus longtemps, et l’aurore se montre plus souvent.",
    it: "La scala mostra quanto dista il luogo dal Circolo Polare Artico. Più a nord la notte polare e il sole di mezzanotte durano di più, e l’aurora si vede più spesso.",
    nl: 'De schaal laat zien hoe ver de plek van de poolcirkel ligt. Verder naar het noorden duren de poolnacht en de middernachtzon langer, en is het noorderlicht vaker te zien.',
    sv: 'Skalan visar hur långt från polcirkeln platsen ligger. Längre norrut varar polarnatten och midnattssolen längre, och norrskenet syns oftare.',
  },
  arcticCircle: { en: 'Arctic Circle', fi: 'Napapiiri', de: 'Polarkreis', ja: '北極圏', es: 'Círculo Polar Ártico', 'pt-BR': 'Círculo Polar Ártico', 'zh-CN': '北极圈', ko: '북극권', fr: 'Cercle polaire arctique', it: 'Circolo Polare Artico', nl: 'Poolcirkel', sv: 'Polcirkeln' },
  thisPlace: { en: 'This place', fi: 'Tämä paikka', de: 'Dieser Ort', ja: 'この場所', es: 'Este lugar', 'pt-BR': 'Este lugar', 'zh-CN': '这里', ko: '이곳', fr: 'Ce lieu', it: 'Questo luogo', nl: 'Deze plek', sv: 'Den här platsen' },
  locNote: {
    en: 'The distances are by road from the airport. The table above shows the sources.',
    fi: 'Etäisyydet ovat ajomatkoja lentoasemalta. Lähteet näet yllä olevasta taulukosta.',
    de: 'Die Entfernungen sind Straßenkilometer ab dem Flughafen. Die Quellen stehen in der Tabelle oben.',
    ja: '距離は空港からの道のりです。出典は上の表をご覧ください。',
    es: 'Las distancias son por carretera desde el aeropuerto. Las fuentes están en la tabla de arriba.',
    'pt-BR': 'As distâncias são por estrada a partir do aeroporto. As fontes estão na tabela acima.',
    'zh-CN': '距离为从机场出发的公路里程。资料来源见上方表格。',
    ko: '거리는 공항에서 오는 도로 기준입니다. 출처는 위 표에서 볼 수 있습니다.',
    fr: "Les distances sont des trajets routiers depuis l’aéroport. Les sources figurent dans le tableau ci-dessus.",
    it: "Le distanze sono percorsi stradali dall’aeroporto. Le fonti sono nella tabella qui sopra.",
    nl: 'De afstanden zijn over de weg vanaf de luchthaven. De bronnen staan in de tabel hierboven.',
    sv: 'Avstånden är körsträckor från flygplatsen. Källorna ser du i tabellen ovan.',
  },

  // ── Season ────────────────────────────────────────────────────────────────
  seasonEyebrow: { en: 'When to come', fi: 'Milloin kannattaa tulla', de: 'Wann sich die Reise lohnt', ja: 'いつ行くか', es: 'Cuándo venir', 'pt-BR': 'Quando vir', 'zh-CN': '什么时候来', ko: '언제 갈까', fr: 'Quand venir', it: 'Quando venire', nl: 'Wanneer te gaan', sv: 'När du ska komma' },
  seasonH2: { en: 'Locked H2 (headings file, one per destination)', fi: 'Lukittu H2 (otsikkotiedosto, oma jokaiselle kohteelle)', de: 'Das Licht, Monat für Monat', ja: '月ごとの光', es: 'La luz, mes a mes', 'pt-BR': 'A luz, mês a mês', 'zh-CN': '逐月的光', ko: '월별 빛의 변화', fr: 'La lumière, mois par mois', it: 'La luce, mese per mese', nl: 'Het licht, maand voor maand', sv: 'Ljuset, månad för månad' },
  seasonLede: {
    en: 'Each bar shows how many hours of daylight there are in the middle of the month.',
    fi: 'Palkki näyttää, montako tuntia päivä on valoisa kuukauden puolivälissä.',
    de: 'Der Balken zeigt, wie viele Stunden es zur Monatsmitte hell ist.',
    ja: '棒グラフは、月の半ばに明るい時間が何時間あるかを示します。',
    es: 'La barra muestra cuántas horas de luz hay a mitad de mes.',
    'pt-BR': 'A barra mostra quantas horas de luz há no meio do mês.',
    'zh-CN': '条形图显示每月中旬一天有几小时白昼。',
    ko: '막대는 그달 중순에 낮이 몇 시간인지 보여 줍니다.',
    fr: "La barre indique combien d’heures de jour il y a au milieu du mois.",
    it: 'La barra mostra quante ore di luce ci sono a metà mese.',
    nl: 'De balk laat zien hoeveel uur daglicht er halverwege de maand is.',
    sv: 'Stapeln visar hur många timmar det är ljust i mitten av månaden.',
  },
  daylight: { en: 'Daylight', fi: 'Päivän pituus', de: 'Tageslänge', ja: '昼の長さ', es: 'Duración del día', 'pt-BR': 'Duração do dia', 'zh-CN': '白昼时长', ko: '낮의 길이', fr: 'Durée du jour', it: 'Durata del giorno', nl: 'Daglengte', sv: 'Dagens längd' },
  hoursShort: { en: 'h', fi: 't', de: 'Std.', ja: '時間', es: 'h', 'pt-BR': 'h', 'zh-CN': '小时', ko: '시간', fr: 'h', it: 'h', nl: 'u', sv: 'tim' },
  midnightSun: { en: 'Midnight sun', fi: 'Yötön yö', de: 'Mitternachtssonne', ja: '白夜', es: 'Sol de medianoche', 'pt-BR': 'Sol da meia-noite', 'zh-CN': '白夜', ko: '백야', fr: 'Soleil de minuit', it: 'Sole di mezzanotte', nl: 'Middernachtzon', sv: 'Midnattssol' },
  polarNight: { en: 'Polar night', fi: 'Kaamos', de: 'Polarnacht', ja: '極夜', es: 'Noche polar', 'pt-BR': 'Noite polar', 'zh-CN': '极夜', ko: '극야', fr: 'Nuit polaire', it: 'Notte polare', nl: 'Poolnacht', sv: 'Polarnatt' },
  darkSky: { en: 'Dark enough for the aurora', fi: 'Tarpeeksi pimeää revontulille', de: 'Dunkel genug für Polarlichter', ja: 'オーロラに十分な暗さ', es: 'Bastante oscuro para ver auroras', 'pt-BR': 'Escuro o bastante para a aurora', 'zh-CN': '够黑，看得到极光', ko: '오로라를 보기에 충분한 어둠', fr: 'Assez sombre pour les aurores', it: "Abbastanza buio per l’aurora", nl: 'Donker genoeg voor noorderlicht', sv: 'Tillräckligt mörkt för norrsken' },
  seasonMethod: {
    en: 'Calculated from the latitude of the place ({lat}° N). The night is dark enough when the sun is at least 12 degrees below the horizon. Darkness alone does not guarantee the aurora.',
    fi: 'Laskettu paikan leveysasteesta ({lat}° N). Yö on tarpeeksi pimeä, kun aurinko on vähintään 12 astetta horisontin alapuolella. Pimeys ei vielä takaa revontulia.',
    de: 'Berechnet aus dem Breitengrad des Ortes ({lat}° N). Dunkel genug ist die Nacht, wenn die Sonne mindestens 12 Grad unter dem Horizont steht. Dunkelheit allein garantiert noch keine Polarlichter.',
    ja: 'その場所の緯度（{lat}° N）から計算しています。太陽が地平線より12度以上低いとき、夜は十分に暗くなります。暗いだけでは、オーロラが見えるとは限りません。',
    es: 'Calculado con la latitud del lugar ({lat}° N). La noche es bastante oscura cuando el sol está al menos 12 grados bajo el horizonte. La oscuridad por sí sola no garantiza la aurora.',
    'pt-BR': 'Calculado pela latitude do lugar ({lat}° N). A noite é escura o bastante quando o sol está pelo menos 12 graus abaixo do horizonte. Só a escuridão não garante a aurora.',
    'zh-CN': '根据当地纬度（{lat}° N）计算。太阳低于地平线至少 12 度时，夜晚就够黑了。光有黑暗并不能保证看到极光。',
    ko: '이곳의 위도({lat}° N)로 계산했습니다. 해가 지평선에서 12도 이상 아래에 있으면 밤이 충분히 어둡습니다. 어둡다고 해서 오로라가 반드시 나타나는 것은 아닙니다.',
    fr: "Calculé d’après la latitude du lieu ({lat}° N). La nuit est assez sombre quand le soleil est à au moins 12 degrés sous l’horizon. L’obscurité seule ne garantit pas d’aurore.",
    it: "Calcolato dalla latitudine del luogo ({lat}° N). La notte è abbastanza buia quando il sole è almeno 12 gradi sotto l’orizzonte. Il buio da solo non garantisce l’aurora.",
    nl: 'Berekend op basis van de breedtegraad van de plek ({lat}° N). De nacht is donker genoeg als de zon minstens 12 graden onder de horizon staat. Donker alleen garandeert nog geen noorderlicht.',
    sv: 'Beräknat från platsens latitud ({lat}° N). Natten är tillräckligt mörk när solen står minst 12 grader under horisonten. Mörker är ingen garanti för norrsken.',
  },

  // ── Bookable here ─────────────────────────────────────────────────────────
  expEyebrow: { en: 'Book a trip', fi: 'Varaa retki', de: 'Ausflug buchen', ja: 'ツアーを予約する', es: 'Reserve una excursión', 'pt-BR': 'Reserve um passeio', 'zh-CN': '预订行程', ko: '투어 예약하기', fr: 'Réserver une excursion', it: 'Prenoti un’escursione', nl: 'Boek een excursie', sv: 'Boka en utflykt' },
  expH2: { en: 'Locked H2 (headings file, one per destination)', fi: 'Lukittu H2 (otsikkotiedosto, oma jokaiselle kohteelle)', de: 'Private Erlebnisse von hier aus', ja: 'ここを拠点にしたプライベート体験', es: 'Experiencias privadas desde esta base', 'pt-BR': 'Experiências privadas a partir daqui', 'zh-CN': '以此为起点的私人体验', ko: '이곳을 기점으로 한 프라이빗 체험', fr: 'Expériences privées au départ d’ici', it: 'Esperienze private con partenza da qui', nl: 'Privé-ervaringen vanaf hier', sv: 'Privata upplevelser med start härifrån' },
  expLede: {
    en: 'These trips start here or close by. The booking page shows the price and free dates.',
    fi: 'Nämä retket lähtevät täältä tai läheltä. Varaussivulta näet hinnan ja vapaat päivät.',
    de: 'Diese Ausflüge beginnen hier oder in der Nähe. Auf der Buchungsseite sehen Sie Preis und freie Termine.',
    ja: 'ここ、または近くから出発するツアーです。料金と空いている日は予約ページで確認できます。',
    es: 'Estas excursiones salen de aquí o de cerca. En la página de reserva verá el precio y las fechas libres.',
    'pt-BR': 'Estes passeios saem daqui ou de perto. A página de reserva mostra o preço e as datas livres.',
    'zh-CN': '这些行程从这里或附近出发。价格和可订日期请看预订页面。',
    ko: '이곳이나 근처에서 출발하는 투어입니다. 예약 페이지에서 요금과 가능한 날짜를 볼 수 있습니다.',
    fr: "Ces excursions partent d’ici ou de tout près. La page de réservation affiche le prix et les dates libres.",
    it: 'Queste escursioni partono da qui o da vicino. Sulla pagina di prenotazione vede prezzo e date libere.',
    nl: 'Deze excursies beginnen hier of in de buurt. De boekingspagina toont de prijs en vrije data.',
    sv: 'De här utflykterna startar här eller i närheten. På bokningssidan ser du pris och lediga datum.',
  },
  expFrom: { en: 'from', fi: 'alkaen', de: 'ab', ja: '', es: 'desde', 'pt-BR': 'a partir de', 'zh-CN': '起价', ko: '부터', fr: 'à partir de', it: 'da', nl: 'vanaf', sv: 'från' },
  expCta: { en: 'See free dates', fi: 'Katso vapaat päivät', de: 'Freie Termine ansehen', ja: '空いている日を見る', es: 'Ver fechas libres', 'pt-BR': 'Ver datas livres', 'zh-CN': '查看可订日期', ko: '가능한 날짜 보기', fr: 'Voir les dates libres', it: 'Veda le date libere', nl: 'Bekijk vrije data', sv: 'Se lediga datum' },
  expNoneCta: { en: 'Search for trips in the area', fi: 'Etsi retkiä alueelta', de: 'Ausflüge in der Gegend suchen', ja: 'この地域のツアーを探す', es: 'Buscar excursiones en la zona', 'pt-BR': 'Buscar passeios na região', 'zh-CN': '搜索当地行程', ko: '이 지역 투어 찾기', fr: 'Chercher des excursions dans le secteur', it: 'Cerchi escursioni nella zona', nl: 'Zoek excursies in de buurt', sv: 'Sök utflykter i området' },
  expNoneNote: {
    en: 'We have not found a private trip here that we could recommend. The link opens a search with other trips in the area.',
    fi: 'Emme ole löytäneet täältä yksityistä retkeä, jota voisimme suositella. Linkki vie hakuun, jossa näet alueen muut retket.',
    de: 'Wir haben hier keinen privaten Ausflug gefunden, den wir empfehlen könnten. Der Link öffnet eine Suche mit anderen Ausflügen in der Gegend.',
    ja: 'ここでは、おすすめできるプライベートツアーが見つかりませんでした。リンク先で、この地域のほかのツアーを検索できます。',
    es: 'Aquí no hemos encontrado una excursión privada que podamos recomendar. El enlace abre una búsqueda con otras excursiones de la zona.',
    'pt-BR': 'Não encontramos aqui um passeio privativo que pudéssemos recomendar. O link abre uma busca com outros passeios da região.',
    'zh-CN': '我们在这里没有找到可以推荐的私人行程。点击链接可以搜索当地的其他行程。',
    ko: '이곳에서는 추천할 만한 프라이빗 투어를 찾지 못했습니다. 링크를 열면 이 지역의 다른 투어를 검색할 수 있습니다.',
    fr: "Nous n’avons pas trouvé ici d’excursion privée à vous recommander. Le lien ouvre une recherche avec d’autres excursions du secteur.",
    it: 'Qui non abbiamo trovato un’escursione privata da consigliare. Il link apre una ricerca con altre escursioni della zona.',
    nl: 'We hebben hier geen privé-excursie gevonden die we kunnen aanbevelen. De link opent een zoekopdracht met andere excursies in de buurt.',
    sv: 'Vi har inte hittat någon privat utflykt här som vi kan rekommendera. Länken öppnar en sökning med andra utflykter i området.',
  },
  expPriceNote: {
    en: 'Prices were read on GetYourGuide on {p}. Trip pages were checked on {v}.',
    fi: 'Hinnat on luettu GetYourGuiden sivulta {p}. Retkien sivut on tarkistettu {v}.',
    de: 'Die Preise wurden am {p} bei GetYourGuide abgelesen. Die Seiten der Ausflüge wurden am {v} geprüft.',
    ja: '料金は{p}にGetYourGuideで確認しました。ツアーのページは{v}に確認しました。',
    es: 'Precios leídos en GetYourGuide el {p}. Páginas de las excursiones comprobadas el {v}.',
    'pt-BR': 'Preços lidos no GetYourGuide em {p}. Páginas dos passeios conferidas em {v}.',
    'zh-CN': '价格于 {p} 在 GetYourGuide 上查得。行程页面于 {v} 核对。',
    ko: '요금은 {p}에 GetYourGuide에서 확인했습니다. 투어 페이지는 {v}에 점검했습니다.',
    fr: 'Prix relevés sur GetYourGuide le {p}. Pages des excursions vérifiées le {v}.',
    it: 'Prezzi letti su GetYourGuide il {p}. Pagine delle escursioni controllate il {v}.',
    nl: 'Prijzen gelezen op GetYourGuide op {p}. Pagina’s van de excursies gecontroleerd op {v}.',
    sv: 'Priserna lästes på GetYourGuide {p}. Utflykternas sidor kontrollerades {v}.',
  },
}

/** `s(SECTION_LABELS.seasonMethod, lang, { lat: 68.9 })` */
export function s(label: L, lang: Lang, vars?: Record<string, string | number>): string {
  const raw = label[lang] ?? label.en
  return vars
    ? raw.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m))
    : raw
}
