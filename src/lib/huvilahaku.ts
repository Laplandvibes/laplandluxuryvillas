import { useSearchParams } from 'react-router-dom'
import type { Villa, VillaCategory } from './villas'

/**
 * Huvilan valinta: montako henkilöä, mikä kohde ja millainen majoitus. Valinta on osoitteessa (?guests=4&place=levi&type=glass-roof),
 * joten se säilyy, kun lukija käy huvilan sivulla ja palaa takaisin, ja sen voi lähettää kaverille.
 */
export interface Valinta {
  /** 0 = ei valittu. */
  henkilot: number
  kohde: string
  tyyppi: VillaCategory | ''
}

export const kohdeTunnus = (nimi: string): string => nimi.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

export const SUURIN = 8

export function useValinta(): [Valinta, (v: Partial<Valinta>) => void, string] {
  const [params, setParams] = useSearchParams()
  const luku = Number(params.get('guests'))
  const valinta: Valinta = {
    henkilot: Number.isInteger(luku) && luku > 0 && luku <= SUURIN + 1 ? luku : 0,
    kohde: params.get('place') ?? '',
    tyyppi: (params.get('type') ?? '') as Valinta['tyyppi'],
  }
  const aseta = (v: Partial<Valinta>) => {
    const uusi = { ...valinta, ...v }
    const p = new URLSearchParams(params)
    const vie = (avain: string, arvo: string) => (arvo ? p.set(avain, arvo) : p.delete(avain))
    vie('guests', uusi.henkilot ? String(uusi.henkilot) : '')
    vie('place', uusi.kohde)
    vie('type', uusi.tyyppi)
    setParams(p, { replace: true, preventScrollReset: true })
  }
  const loppu = params.toString()
  return [valinta, aseta, loppu ? `?${loppu}` : '']
}

/**
 * Huvilat, joihin valinta sopii. Jos yksikään ei sovi, palautetaan lähimmät: ensin ne, joihin kaikki mahtuvat, sitten sama kohde ja sama tyyppi.
 * `tarkka` on epätosi silloin, ja sivu kertoo sen lukijalle.
 */
export function haeHuvilat(huvilat: readonly Villa[], v: Valinta): { lista: Villa[]; tarkka: boolean } {
  const mahtuu = (h: Villa) => !v.henkilot || h.sleeps >= v.henkilot
  const paikassa = (h: Villa) => !v.kohde || kohdeTunnus(h.destination) === v.kohde
  const lajia = (h: Villa) => !v.tyyppi || h.category === v.tyyppi
  const lista = huvilat.filter((h) => mahtuu(h) && paikassa(h) && lajia(h))
  if (lista.length) return { lista, tarkka: true }
  const pisteet = (h: Villa) => (mahtuu(h) ? 4 : 0) + (v.kohde && paikassa(h) ? 2 : 0) + (v.tyyppi && lajia(h) ? 1 : 0)
  return { lista: [...huvilat].sort((a, b) => pisteet(b) - pisteet(a) || b.sleeps - a.sleeps).slice(0, 4), tarkka: false }
}
