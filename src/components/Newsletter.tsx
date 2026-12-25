import UutiskirjeKortti from '../shared/uutiskirje/UutiskirjeKortti'
import { useLang } from '../i18n/useLang'
import { trackNewsletterSignup } from '../lib/analytics'
import { SITE_ID, SUPABASE_PUBLISHABLE_KEY, SUPABASE_URL } from '../lib/newsletter'
import { VARIT, type Vari } from './evOsat'

/**
 * Verkoston yhteinen uutiskirjekortti (SAANNOT 118). Sivusto valitsee vain johdannon aiheen. Otsikko, nappi, suostumus ja mitat tulevat
 * yhteisestä osasta (src/shared/uutiskirje), tummat värit tiedostosta villat.css. Lähdetunnus `laplandluxuryvillas-inline` pysyy samana,
 * jotta tilausluvut jatkuvat. Kortti on sivun viimeinen osio. Ei lupauksia hälytyksistä eikä lähetystahdista.
 */
const JOHDANTO = {
  en: 'I tell you what Lapland’s villas have inside and what to book early.',
  fi: 'Kerron, mitä Lapin huviloissa on sisällä ja mitä kannattaa varata ajoissa.',
  de: 'Ich erzähle, was es in den Villen in Lappland gibt und was Sie rechtzeitig buchen sollten.',
  ja: 'ラップランドのヴィラの中に何があるのか、早めに予約したいものは何かをお伝えします。',
  es: 'Le cuento qué hay dentro de las villas de Laponia y qué conviene reservar con tiempo.',
  'pt-BR': 'Conto o que há dentro das villas da Lapônia e o que vale reservar com antecedência.',
  'zh-CN': '我会告诉您拉普兰的别墅里有什么，哪些需要提早预订。',
  ko: '라플란드 빌라 안에 무엇이 있는지, 무엇을 일찍 예약해야 하는지 알려 드립니다.',
  fr: 'Je vous dis ce qu’il y a dans les villas de Laponie et ce qu’il vaut mieux réserver tôt.',
  it: 'Le racconto che cosa c’è nelle ville della Lapponia e che cosa conviene prenotare per tempo.',
  nl: 'Ik vertel u wat er in de villa’s van Lapland is en wat u op tijd moet boeken.',
  sv: 'Jag berättar vad som finns i Lapplands villor och vad som är bra att boka i god tid.',
}

/** `yla` on yllä olevan osion alaväri, jotta tausta liukuu ilman rajaa alaosan siniseen. */
export default function Newsletter({ yla = 'yo' }: { yla?: Vari }) {
  return (
    <UutiskirjeKortti
      siteId={SITE_ID}
      source={`${SITE_ID}-inline`}
      lang={useLang()}
      intro={JOHDANTO}
      topColor={VARIT[yla]}
      supabaseUrl={SUPABASE_URL}
      supabaseAnonKey={SUPABASE_PUBLISHABLE_KEY}
      onSubscribed={trackNewsletterSignup}
    />
  )
}
