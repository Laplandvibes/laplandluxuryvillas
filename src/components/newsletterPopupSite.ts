import type { NewsletterPopupCopy, NewsletterPopupTheme } from '../shared/NewsletterPopup';

/**
 * laplandluxuryvillas.com: uutiskirjepopupin oma väri ja teksti.
 *
 * Vesa 23.9.2026: "tekstit ja värimaailma sivustokohtaisiksi" → "kyllä, vie
 * kaikille". Kuva, lomake, nappi ja #LAPLAND-merkki pysyvät verkoston yhteisinä.
 * Väri = tämän sivuston oma pääväri, mitattu elävältä etusivulta 23.9.2026
 * (messinki #C9A46B onyksinmustalla). Kontrasti tarkistettu: napin teksti ≥ 4,5:1,
 * kuvan rengas ≥ 3:1 korttia vasten.
 * Teksti = sivun oma aihe lukijan näkökulmasta, 12 kielellä natiivina.
 * 🔴 Ei hälytyksiä, ei lähetystahtia, ei "ensimmäisenä" (9.8.2026 lupauspurku):
 * uutiskirje lähtee vain kun on kerrottavaa. Otsikko tulee jaetusta komponentista.
 */
export const POPUP_THEME: NewsletterPopupTheme = {
  surface: '#0A0F1C',
  accent: '#C9A46B',
  cta: '#C9A46B',
  onCta: '#0A0F1C',
};

export const POPUP_COPY: NewsletterPopupCopy = {
  en: {
    description: "Founder of LaplandVibes. I tell you what Lapland's villas really have inside and what to book early.",
  },
  fi: {
    description: 'LaplandVibesin perustaja. Kerron, mitä Lapin huviloissa on oikeasti sisällä ja mitä kannattaa varata ajoissa.',
  },
  de: {
    description: 'Gründer von LaplandVibes. Ich erzähle Ihnen, was in Lapplands Villen wirklich drin ist und was Sie rechtzeitig buchen sollten.',
  },
  ja: {
    description: 'LaplandVibesの創業者です。ラップランドのヴィラの中に本当は何があるのか、早めに予約したいものは何かをお伝えします。',
  },
  es: {
    description: 'Fundador de LaplandVibes. Le cuento qué hay de verdad dentro de las villas de Laponia y qué conviene reservar con tiempo.',
  },
  'pt-BR': {
    description: 'Fundador do LaplandVibes. Conto o que há de verdade dentro das villas da Lapônia e o que vale reservar com antecedência.',
  },
  'zh-CN': {
    description: 'LaplandVibes 创始人。我来告诉您拉普兰的别墅里到底有什么，哪些需要提早预订。',
  },
  ko: {
    description: 'LaplandVibes의 창립자입니다. 라플란드 빌라 안에 실제로 무엇이 있는지, 무엇을 일찍 예약해야 하는지 알려 드립니다.',
  },
  fr: {
    description: 'Fondateur de LaplandVibes. Je vous dis ce qu’il y a vraiment dans les villas de Laponie et ce qu’il vaut mieux réserver tôt.',
  },
  it: {
    description: 'Fondatore di LaplandVibes. Racconto che cosa c’è davvero nelle ville della Lapponia e che cosa conviene prenotare per tempo.',
  },
  nl: {
    description: 'Oprichter van LaplandVibes. Ik vertel wat er echt in de villa’s van Lapland is en wat u op tijd moet boeken.',
  },
  sv: {
    description: 'Grundare av LaplandVibes. Jag berättar vad som verkligen finns i Lapplands villor och vad som är bra att boka i god tid.',
  },
};
