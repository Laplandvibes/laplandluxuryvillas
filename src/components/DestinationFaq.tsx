import { destinationFacts, AURORA_BANDS, type DestinationFacts } from '../shared/destinations/facts'
import { factText } from '../shared/destinations/factsI18n'
import { useLang, type Lang } from '../i18n/useLang'

// ─────────────────────────────────────────────────────────────────────────────
// DestinationFaq — the questions a reader actually arrives with, answered from
// the verified facts registry rather than from new prose.
//
// Why generated and not written: every answer here is a restatement of a number
// in `shared/destinations/facts.ts`, which carries its own source URL and read
// date. Hand-writing five answers per destination in twelve languages would
// have produced sixty places for a number to drift out of step with the
// registry — which is the exact failure this whole 2026-08-01 pass was cleaning
// up ("43 lifts", "250 km", "~220 aurora nights"). Generated answers cannot
// drift: change the registry and every locale follows.
//
// 🔴 THE PLACE NAME NEVER SITS INSIDE A SENTENCE. Every question is
// "<Place>: <question>". Finnish would need Inarissa / Levillä / Ylläksellä and
// German in Inari / auf Levi; a template with the name mid-sentence produces
// broken grammar in half the locales, and that is precisely the appositive bug
// Vesa flagged in the destination copy earlier the same day. The colon form is
// correct in all twelve and reads as a heading, not as a mistake.
//
// The same array feeds the visible list and the FAQPage JSON-LD, so the two can
// never disagree.
// ─────────────────────────────────────────────────────────────────────────────

interface T {
  heading: string
  qArrive: string
  aArrive: (airport: string, iata: string, km: number, note: string) => string
  qAurora: string
  aAurora: (a: number, b: number, ref: string) => string
  qWhen: string
  aWhenAurora: string
  aWhenSki: string
  aWhenSummer: string
  qSki: string
  aSki: (slopes: number, lifts: number) => string
  qPark: string
  aPark: (name: string) => string
}

const L: Record<Lang, T> = {
  fi: {
    heading: 'Usein kysyttyä',
    qArrive: 'Miten sinne pääsee?',
    aArrive: (ap, ia, km, n) => `Lähin lentoasema on ${ap} (${ia}). Sinne on ${km} kilometriä. ${n}`,
    qAurora: 'Kuinka usein revontulia näkyy?',
    aAurora: (a, b, ref) => `Ilmatieteen laitoksen mukaan revontulia näkyy paikassa ${ref} keskimäärin ${a} yönä ${b}:sta, kun taivas on pimeä ja selkeä. Pilvisenä yönä niitä ei näe.`,
    qWhen: 'Milloin kannattaa tulla?',
    aWhenAurora: 'Revontulia voi nähdä elokuun lopusta huhtikuun alkuun. Pisimmät yöt ovat joulukuussa ja tammikuussa. Vältä koulujen talvilomia, jos haluat rauhallisemman viikon.',
    aWhenSki: 'Laskettelemaan kannattaa tulla maaliskuussa tai huhtikuussa. Silloin päivät ovat pitkiä ja lunta on yleensä paljon.',
    aWhenSummer: 'Kesällä yöt ovat valoisia, joten voit vaeltaa vaikka yöllä. Revontulia ei silloin näe.',
    qSki: 'Voiko siellä lasketella?',
    aSki: (s, l) => `Voi. Rinteitä on ${s} ja hissejä ${l}.`,
    qPark: 'Onko lähellä kansallispuistoa?',
    aPark: (n) => `On. Lähin on ${n}.`,
  },
  en: {
    heading: 'Common questions',
    qArrive: 'How do you get there?',
    aArrive: (ap, ia, km, n) => `The nearest airport is ${ap} (${ia}), ${km} kilometres away. ${n}`,
    qAurora: 'How often can you see the aurora?',
    aAurora: (a, b, ref) => `At ${ref} the aurora shows on average ${a} nights out of ${b} when the sky is dark and clear. The figure is from the Finnish Meteorological Institute. On a cloudy night you will not see it.`,
    qWhen: 'When should you come?',
    aWhenAurora: 'You can see the aurora from late August to early April. The nights are longest in December and January. Avoid the school winter holidays if you want a quieter week.',
    aWhenSki: 'For downhill skiing, come in March or April. The days are long and there is usually plenty of snow.',
    aWhenSummer: 'In summer the nights are light, so you can hike even at night. You cannot see the aurora then.',
    qSki: 'Can you ski downhill there?',
    aSki: (s, l) => `Yes. There are ${s} slopes and ${l} lifts.`,
    qPark: 'Is there a national park nearby?',
    aPark: (n) => `Yes. The nearest is ${n}.`,
  },
  de: {
    heading: 'Häufige Fragen',
    qArrive: 'Wie kommt man hin?',
    aArrive: (ap, ia, km, n) => `Der nächste Flughafen ist ${ap} (${ia}), ${km} Kilometer entfernt. ${n}`,
    qAurora: 'Wie oft sieht man Polarlichter?',
    aAurora: (a, b, ref) => `In ${ref} sieht man Polarlichter laut dem Finnischen Meteorologischen Institut im Schnitt in ${a} von ${b} Nächten, wenn der Himmel dunkel und klar ist. In einer bewölkten Nacht sehen Sie sie nicht.`,
    qWhen: 'Wann sollte man kommen?',
    aWhenAurora: 'Polarlichter können Sie von Ende August bis Anfang April sehen. Am längsten sind die Nächte im Dezember und Januar. Meiden Sie die Winterferien, wenn Sie eine ruhigere Woche möchten.',
    aWhenSki: 'Zum Skifahren kommen Sie am besten im März oder April. Dann sind die Tage lang, und meist liegt viel Schnee.',
    aWhenSummer: 'Im Sommer sind die Nächte hell, Sie können also sogar nachts wandern. Polarlichter sieht man dann nicht.',
    qSki: 'Kann man dort Ski fahren?',
    aSki: (s, l) => `Ja. Es gibt ${s} Pisten und ${l} Lifte.`,
    qPark: 'Gibt es einen Nationalpark in der Nähe?',
    aPark: (n) => `Ja. Der nächste ist ${n}.`,
  },
  ja: {
    heading: 'よくある質問',
    qArrive: 'どうやって行きますか？',
    aArrive: (ap, ia, km, n) => `最寄りの空港は${ap}（${ia}）で、${km}キロ離れています。${n}`,
    qAurora: 'オーロラはどのくらい見えますか？',
    aAurora: (a, b, ref) => `フィンランド気象研究所によると、${ref}では空が暗く晴れていれば、平均して${b}晩のうち${a}晩オーロラが見えます。曇りの夜は見えません。`,
    qWhen: 'いつ行くのがいいですか？',
    aWhenAurora: 'オーロラは8月下旬から4月上旬まで見られます。夜が最も長いのは12月と1月です。静かな週がよければ、学校の冬休みの時期を避けましょう。',
    aWhenSki: 'スキーなら3月か4月がおすすめです。日が長く、たいてい雪もたっぷりあります。',
    aWhenSummer: '夏は夜も明るいので、夜でもハイキングができます。この時期、オーロラは見えません。',
    qSki: 'ダウンヒルスキーはできますか？',
    aSki: (s, l) => `はい。コースは${s}本、リフトは${l}基あります。`,
    qPark: '近くに国立公園はありますか？',
    aPark: (n) => `はい。最寄りは${n}です。`,
  },
  es: {
    heading: 'Preguntas frecuentes',
    qArrive: '¿Cómo se llega?',
    aArrive: (ap, ia, km, n) => `El aeropuerto más cercano es ${ap} (${ia}), a ${km} kilómetros. ${n}`,
    qAurora: '¿Con qué frecuencia se ven auroras?',
    aAurora: (a, b, ref) => `En ${ref} la aurora se ve de media ${a} de cada ${b} noches cuando el cielo está oscuro y despejado, según el Instituto Meteorológico de Finlandia. En una noche nublada no la verá.`,
    qWhen: '¿Cuándo conviene venir?',
    aWhenAurora: 'Se pueden ver auroras de finales de agosto a principios de abril. Las noches son más largas en diciembre y enero. Evite las vacaciones escolares de invierno si quiere una semana más tranquila.',
    aWhenSki: 'Para esquiar conviene venir en marzo o abril. Los días son largos y suele haber mucha nieve.',
    aWhenSummer: 'En verano las noches son claras, así que puede hacer senderismo incluso de noche. En esa época no se ven auroras.',
    qSki: '¿Se puede hacer esquí alpino?',
    aSki: (s, l) => `Sí. Hay ${s} pistas y ${l} remontes.`,
    qPark: '¿Hay un parque nacional cerca?',
    aPark: (n) => `Sí. El más cercano es ${n}.`,
  },
  'pt-BR': {
    heading: 'Perguntas frequentes',
    qArrive: 'Como chegar lá?',
    aArrive: (ap, ia, km, n) => `O aeroporto mais próximo é ${ap} (${ia}), a ${km} quilômetros. ${n}`,
    qAurora: 'Com que frequência se vê a aurora?',
    aAurora: (a, b, ref) => `Em ${ref}, a aurora aparece em média em ${a} de cada ${b} noites quando o céu está escuro e limpo, segundo o Instituto Meteorológico Finlandês. Em noite nublada você não a verá.`,
    qWhen: 'Quando vale a pena vir?',
    aWhenAurora: 'Dá para ver a aurora do fim de agosto ao início de abril. As noites são mais longas em dezembro e janeiro. Evite as férias escolares de inverno se quiser uma semana mais tranquila.',
    aWhenSki: 'Para esquiar, venha em março ou abril. Os dias são longos e costuma haver bastante neve.',
    aWhenSummer: 'No verão as noites são claras, então dá para fazer trilhas até de noite. A aurora não aparece nessa época.',
    qSki: 'Dá para esquiar lá?',
    aSki: (s, l) => `Sim. São ${s} pistas e ${l} teleféricos.`,
    qPark: 'Há um parque nacional por perto?',
    aPark: (n) => `Sim. O mais próximo é ${n}.`,
  },
  'zh-CN': {
    heading: '常见问题',
    qArrive: '怎么去？',
    aArrive: (ap, ia, km, n) => `最近的机场是${ap}（${ia}），距离 ${km} 公里。${n}`,
    qAurora: '多久能看到一次极光？',
    aAurora: (a, b, ref) => `据芬兰气象研究所的数据，在${ref}，天黑又晴朗时平均每 ${b} 晚有 ${a} 晚能看到极光。多云的夜晚看不到。`,
    qWhen: '什么时候来最好？',
    aWhenAurora: '8月下旬至次年4月上旬可以看到极光。12月和1月的夜晚最长。如果想要安静一些的一周，请避开学校的寒假。',
    aWhenSki: '滑雪最好在3月或4月来。那时白天长，积雪通常也很充足。',
    aWhenSummer: '夏天夜晚明亮，夜里也能徒步。这时看不到极光。',
    qSki: '那里可以高山滑雪吗？',
    aSki: (s, l) => `可以。有 ${s} 条雪道和 ${l} 部缆车。`,
    qPark: '附近有国家公园吗？',
    aPark: (n) => `有。最近的是${n}。`,
  },
  ko: {
    heading: '자주 묻는 질문',
    qArrive: '어떻게 가나요?',
    aArrive: (ap, ia, km, n) => `가장 가까운 공항은 ${ap}(${ia})이며 ${km}킬로미터 떨어져 있습니다. ${n}`,
    qAurora: '오로라는 얼마나 자주 보이나요?',
    aAurora: (a, b, ref) => `핀란드 기상연구소에 따르면 ${ref}에서는 하늘이 어둡고 맑을 때 평균 ${b}일 밤 중 ${a}일 밤 오로라가 나타납니다. 흐린 밤에는 보이지 않습니다.`,
    qWhen: '언제 가면 좋을까요?',
    aWhenAurora: '오로라는 8월 말부터 4월 초까지 볼 수 있습니다. 밤이 가장 긴 때는 12월과 1월입니다. 조용한 한 주를 원하면 학교 겨울 방학은 피하세요.',
    aWhenSki: '스키를 타려면 3월이나 4월이 좋습니다. 낮이 길고 보통 눈도 넉넉합니다.',
    aWhenSummer: '여름에는 밤이 환해서 밤에도 하이킹할 수 있습니다. 이 시기에는 오로라가 보이지 않습니다.',
    qSki: '그곳에서 활강 스키를 탈 수 있나요?',
    aSki: (s, l) => `네. 슬로프는 ${s}개, 리프트는 ${l}기입니다.`,
    qPark: '근처에 국립공원이 있나요?',
    aPark: (n) => `네. 가장 가까운 곳은 ${n}입니다.`,
  },
  fr: {
    heading: 'Questions fréquentes',
    qArrive: 'Comment s’y rendre ?',
    aArrive: (ap, ia, km, n) => `L’aéroport le plus proche est ${ap} (${ia}), à ${km} kilomètres. ${n}`,
    qAurora: 'À quelle fréquence voit-on des aurores ?',
    aAurora: (a, b, ref) => `À ${ref}, l’aurore se montre en moyenne ${a} nuits sur ${b} quand le ciel est sombre et dégagé, selon l’Institut météorologique finlandais. Par nuit nuageuse, vous ne la verrez pas.`,
    qWhen: 'Quand faut-il venir ?',
    aWhenAurora: 'On peut voir des aurores de fin août à début avril. Les nuits sont les plus longues en décembre et en janvier. Évitez les vacances scolaires d’hiver si vous voulez une semaine plus calme.',
    aWhenSki: 'Pour le ski alpin, venez en mars ou en avril. Les journées sont longues et il y a en général beaucoup de neige.',
    aWhenSummer: 'En été, les nuits sont claires, on peut donc randonner même la nuit. On ne voit pas d’aurores à cette période.',
    qSki: 'Peut-on y faire du ski alpin ?',
    aSki: (s, l) => `Oui. Il y a ${s} pistes et ${l} remontées.`,
    qPark: 'Y a-t-il un parc national à proximité ?',
    aPark: (n) => `Oui. Le plus proche est ${n}.`,
  },
  it: {
    heading: 'Domande frequenti',
    qArrive: 'Come ci si arriva?',
    aArrive: (ap, ia, km, n) => `L’aeroporto più vicino è ${ap} (${ia}), a ${km} chilometri. ${n}`,
    qAurora: 'Quanto spesso si vede l’aurora?',
    aAurora: (a, b, ref) => `A ${ref} l’aurora si vede in media ${a} notti su ${b} quando il cielo è buio e sereno, secondo l’Istituto meteorologico finlandese. In una notte nuvolosa non si vede.`,
    qWhen: 'Quando conviene venire?',
    aWhenAurora: 'L’aurora si può vedere da fine agosto a inizio aprile. Le notti sono più lunghe a dicembre e gennaio. Eviti le vacanze scolastiche invernali se vuole una settimana più tranquilla.',
    aWhenSki: 'Per lo sci alpino conviene venire a marzo o aprile. Le giornate sono lunghe e di solito c’è molta neve.',
    aWhenSummer: 'D’estate le notti sono luminose, quindi si può camminare anche di notte. L’aurora in quel periodo non si vede.',
    qSki: 'Si può fare sci alpino?',
    aSki: (s, l) => `Sì. Ci sono ${s} piste e ${l} impianti.`,
    qPark: 'C’è un parco nazionale nelle vicinanze?',
    aPark: (n) => `Sì. Il più vicino è ${n}.`,
  },
  nl: {
    heading: 'Veelgestelde vragen',
    qArrive: 'Hoe komt u er?',
    aArrive: (ap, ia, km, n) => `De dichtstbijzijnde luchthaven is ${ap} (${ia}), op ${km} kilometer. ${n}`,
    qAurora: 'Hoe vaak is het noorderlicht te zien?',
    aAurora: (a, b, ref) => `In ${ref} is het noorderlicht volgens het Finse Meteorologisch Instituut gemiddeld ${a} van de ${b} nachten te zien als de hemel donker en helder is. In een bewolkte nacht ziet u het niet.`,
    qWhen: 'Wanneer kunt u het best komen?',
    aWhenAurora: 'U kunt het noorderlicht zien van eind augustus tot begin april. De nachten zijn het langst in december en januari. Mijd de wintervakanties van de scholen als u een rustigere week wilt.',
    aWhenSki: 'Om te skiën komt u het best in maart of april. De dagen zijn lang en er ligt meestal veel sneeuw.',
    aWhenSummer: 'In de zomer zijn de nachten licht, dus u kunt zelfs ’s nachts wandelen. Het noorderlicht ziet u dan niet.',
    qSki: 'Kunt u er alpineskiën?',
    aSki: (s, l) => `Ja. Er zijn ${s} pistes en ${l} liften.`,
    qPark: 'Is er een nationaal park in de buurt?',
    aPark: (n) => `Ja. Het dichtstbijzijnde is ${n}.`,
  },
  sv: {
    heading: 'Vanliga frågor',
    qArrive: 'Hur tar man sig dit?',
    aArrive: (ap, ia, km, n) => `Närmaste flygplats är ${ap} (${ia}), ${km} kilometer bort. ${n}`,
    qAurora: 'Hur ofta syns norrskenet?',
    aAurora: (a, b, ref) => `I ${ref} syns norrskenet i genomsnitt ${a} nätter av ${b} när himlen är mörk och klar, enligt Finlands meteorologiska institut. En molnig natt ser du det inte.`,
    qWhen: 'När är det bäst att komma?',
    aWhenAurora: 'Norrsken kan du se från slutet av augusti till början av april. Nätterna är längst i december och januari. Undvik skolornas sportlov om du vill ha en lugnare vecka.',
    aWhenSki: 'Kom i mars eller april om du vill åka utför. Då är dagarna långa och det brukar finnas gott om snö.',
    aWhenSummer: 'På sommaren är nätterna ljusa, så du kan vandra till och med på natten. Norrsken syns inte då.',
    qSki: 'Kan man åka utför där?',
    aSki: (s, l) => `Ja. Det finns ${s} backar och ${l} liftar.`,
    qPark: 'Finns det en nationalpark i närheten?',
    aPark: (n) => `Ja. Den närmaste är ${n}.`,
  },
}

export interface FaqItem { q: string; a: string }

/** The Q&A for one destination, built from the registry. Exported so the page
 *  can put the identical text into FAQPage JSON-LD. */
export function destinationFaqItems(slug: string, lang: Lang): FaqItem[] {
  const f: DestinationFacts | undefined = destinationFacts(slug)
  if (!f) return []
  const t = L[lang] ?? L.en
  // Inarille Ilmatieteen laitos ei anna omaa lukua, joten kysymys jää silloin pois.
  const band = f.auroraBand ? AURORA_BANDS[f.auroraBand] : undefined
  const p = f.name
  const items: FaqItem[] = [
    { q: `${p}: ${t.qArrive}`, a: t.aArrive(f.airport.name, f.airport.iata, f.airport.distanceKm.value, factText(f.airport.distanceKm.note, lang) ?? '') },
    ...(band ? [{ q: `${p}: ${t.qAurora}`, a: t.aAurora(band.nightsIn[0], band.nightsIn[1], band.reference) }] : []),
    {
      q: `${p}: ${t.qWhen}`,
      a: [t.aWhenAurora, f.ski ? t.aWhenSki : '', t.aWhenSummer].filter(Boolean).join(' '),
    },
  ]
  if (f.ski) items.push({ q: `${p}: ${t.qSki}`, a: t.aSki(f.ski.slopes.value, f.ski.lifts.value) })
  if (f.nationalPark) items.push({ q: `${p}: ${t.qPark}`, a: t.aPark(factText(f.nationalPark.name, lang) ?? f.nationalPark.name) })
  return items
}

export default function DestinationFaq({ slug }: { slug: string }) {
  const lang = useLang()
  const items = destinationFaqItems(slug, lang)
  if (!items.length) return null
  const t = L[lang] ?? L.en

  return (
    <section className="bg-[color:var(--color-deep-night)] py-16 md:py-24">
      <div className="mx-auto max-w-3xl px-5 sm:px-7">
        <h2 className="font-heading text-3xl md:text-4xl text-[color:var(--color-snow)] leading-[1.1] mb-10 text-center lg:text-left">
          {t.heading}
        </h2>
        <dl className="space-y-7">
          {items.map((it) => (
            <div key={it.q} className="border-b border-[color:var(--color-mist)]/40 pb-7 last:border-0">
              <dt className="font-heading text-xl text-[color:var(--color-brass)] leading-tight mb-2.5">{it.q}</dt>
              <dd className="text-[color:var(--color-bone)]/85 font-body text-sm sm:text-base leading-relaxed">{it.a}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
