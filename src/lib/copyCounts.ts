/**
 * Huviloiden ja kohteiden määrä lasketaan aineistosta, joten tekstissä on paikanpitäjä eikä käsin kirjoitettu luku.
 * Juoksevassa tekstissä pieni luku on sana (Vesa 20.9.2026), japanissa, koreassa ja kiinassa numero.
 *
 *   {n} huvilat, {m} kohteet, {mIness} kohteet suomen inessiivissä ("viidessä"), {nFig} {mFig} samat numeroina
 */
import { VILLAS } from './villas'
import type { Lang } from './affiliate'

const N_VILLAS = VILLAS.length
const N_DESTINATIONS = new Set(VILLAS.map((v) => v.destination)).size
/** 1–12 sanoina. Suuremmat luvut renderöidään numerona kaikissa kielissä. */
const WORDS: Record<string, readonly string[]> = {
  fi: ['nolla', 'yksi', 'kaksi', 'kolme', 'neljä', 'viisi', 'kuusi', 'seitsemän', 'kahdeksan', 'yhdeksän', 'kymmenen', 'yksitoista', 'kaksitoista'],
  en: ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'],
  de: ['null', 'ein', 'zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn', 'elf', 'zwölf'],
  sv: ['noll', 'ett', 'två', 'tre', 'fyra', 'fem', 'sex', 'sju', 'åtta', 'nio', 'tio', 'elva', 'tolv'],
  fr: ['zéro', 'un', 'deux', 'trois', 'quatre', 'cinq', 'six', 'sept', 'huit', 'neuf', 'dix', 'onze', 'douze'],
  it: ['zero', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove', 'dieci', 'undici', 'dodici'],
  nl: ['nul', 'een', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen', 'tien', 'elf', 'twaalf'],
  es: ['cero', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce'],
  'pt-BR': ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze'],
}

/** Suomen inessiivi ("viidessä kohteessa"). Vain suomi taivuttaa lukusanan täällä. */
const FI_INESSIVE: Record<number, string> = {
  1: 'yhdessä', 2: 'kahdessa', 3: 'kolmessa', 4: 'neljässä', 5: 'viidessä',
  6: 'kuudessa', 7: 'seitsemässä', 8: 'kahdeksassa', 9: 'yhdeksässä', 10: 'kymmenessä',
}

const word = (n: number, lang: Lang): string => {
  const table = WORDS[lang]
  return table && n >= 0 && n < table.length ? table[n] : String(n)
}

/** Iso alkukirjain virkkeen alussa ja pisteen jälkeen. */
const capitalise = (s: string): string =>
  s.replace(/(^|[.!?]\s+)(\p{Ll})/gu, (_, lead: string, ch: string) => lead + ch.toUpperCase())

export const withCounts = (s: string, lang: Lang = 'en'): string =>
  capitalise(
    s
      .replaceAll('{nFig}', String(N_VILLAS))
      .replaceAll('{mFig}', String(N_DESTINATIONS))
      .replaceAll('{mIness}', lang === 'fi' ? (FI_INESSIVE[N_DESTINATIONS] ?? word(N_DESTINATIONS, lang)) : word(N_DESTINATIONS, lang))
      .replaceAll('{n}', word(N_VILLAS, lang))
      .replaceAll('{m}', word(N_DESTINATIONS, lang)),
  )
