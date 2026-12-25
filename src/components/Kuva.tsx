import { LEVEYDET } from '../data/kuvakoot'

/** Kuinka leveänä kuva näkyy: selain valitsee koon tämän ja näytön tarkkuuden mukaan. */
export const KOKO = {
  kortti: '(min-width: 1280px) 352px, (min-width: 640px) 48vw, 92vw',
  /** Rivikortti: puhelimella pieni kuva vasemmalla. */
  rivi: '(min-width: 1280px) 352px, (min-width: 640px) 48vw, 122px',
  /** Kolme rinnakkain. */
  kolmannes: '(min-width: 1024px) 480px, (min-width: 640px) 48vw, 92vw',
  rivikolmannes: '(min-width: 1024px) 480px, (min-width: 640px) 48vw, 122px',
  puolikas: '(min-width: 1024px) 780px, 96vw',
  /** Yksi tai kaksi riviä: tietokoneella puoli riviä, puhelimella pieni kuva vasemmalla. */
  rivipuolikas: '(min-width: 1024px) 780px, (min-width: 640px) 48vw, 122px',
  /** Neljä kuvaa rinnakkain, puhelimella kaksi. */
  neljannes: '(min-width: 1024px) 390px, 48vw',
  laatta: '(min-width: 1024px) 352px, 48vw',
  /** Etusivun yläkuva: tietokoneella kolme neljäsosaa ruudusta. Sama arvo on index.html:n ennakkolatauksessa. */
  yla: '(min-width: 1680px) 80vw, (min-width: 1024px) 78vw, 100vw',
} as const

/**
 * Kuva usealla leveydellä: 480, 960 ja 1600 px sekä alkuperäinen. Puhelin lataa pienen version eikä koko kuvaa. Koot ja luettelon tekee
 * scripts/kuvakoot.py. Kuva, jota ei ole luettelossa, näkyy sellaisenaan.
 */
export default function Kuva({ src, alt = '', koko = 'kortti', kohta, heti = false }: {
  src: string
  alt?: string
  koko?: keyof typeof KOKO
  /** object-position, kun aihe ei ole kuvan keskellä. */
  kohta?: string
  /** Sivun pääkuva ladataan heti. */
  heti?: boolean
}) {
  // Rakennus lisää osoitteen loppuun version (?v=…). Sama loppu käy pieniin kokoihin.
  const [polku, versio] = src.split('?')
  const leveys = LEVEYDET[polku.replace(/^\/images\//, '').replace(/\.webp$/, '')]
  const sarja = leveys && [480, 960, 1600].filter((w) => w < leveys)
    .map((w) => `${polku.replace(/\.webp$/, `-${w}.webp`)}${versio ? `?${versio}` : ''} ${w}w`)
    .concat(`${src} ${leveys}w`).join(', ')
  return (
    <img
      src={src}
      srcSet={sarja || undefined}
      sizes={sarja ? KOKO[koko] : undefined}
      alt={alt}
      loading={heti ? 'eager' : 'lazy'}
      fetchPriority={heti ? 'high' : undefined}
      decoding="async"
      style={kohta ? { objectPosition: kohta } : undefined}
    />
  )
}
