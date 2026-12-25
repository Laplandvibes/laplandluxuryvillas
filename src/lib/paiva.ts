import type { Lang } from '../i18n/useLang'

/** Päivä lukijan kielellä: suomeksi ja saksaksi numeroina (5.9.2026), muilla kielillä kuukauden nimellä. */
export function paiva(iso: string, lang: Lang): string {
  const d = new Date(`${iso.slice(0, 10)}T00:00:00Z`)
  if (Number.isNaN(d.getTime())) return iso
  if (lang === 'fi' || lang === 'de') return `${d.getUTCDate()}.${d.getUTCMonth() + 1}.${d.getUTCFullYear()}`
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d)
}
