import type { CSSProperties, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { johdantoPitka } from '../shared/uusiIlme/johdanto'

/** Sivun pohjan sävyt. Osion alaväri on aina seuraavan osion yläväri, joten taustaan ei jää rajaa. */
export const VARIT = { yo: 'var(--lx-yo)', ilta: 'var(--lx-ilta)' } as const
export type Vari = keyof typeof VARIT

export function Osio({ yla = 'yo', ala = yla, id, className = '', children }: {
  yla?: Vari
  ala?: Vari
  id?: string
  className?: string
  children: ReactNode
}) {
  return (
    <section id={id} className={`ev-osio ${className}`.trim()} style={{ '--yla': VARIT[yla], '--ala': VARIT[ala] } as CSSProperties}>
      <div className="ev-sisus">{children}</div>
    </section>
  )
}

const NUOLI = {
  oikea: 'M5 12h14M13 6l6 6-6 6',
  ulos: 'M7 17 17 7M8 7h9v9',
  vasen: 'M19 12H5M11 6l-6 6 6 6',
} as const

export function Nuoli({ suunta = 'oikea' }: { suunta?: keyof typeof NUOLI }) {
  return (
    <svg className="ev-nuoli" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={NUOLI[suunta]} />
    </svg>
  )
}

export function OsionOtsikko({ otsikko, johdanto, id, children }: {
  otsikko: ReactNode
  johdanto?: string
  id?: string
  children?: ReactNode
}) {
  return (
    <header className={johdantoPitka(johdanto) ? 'ev-ots ev-ots--vasen' : 'ev-ots'}>
      <div>
        <h2 id={id}>{otsikko}</h2>
        {johdanto && <p className="ev-ots-johdanto">{johdanto}</p>}
      </div>
      {children && <div className="ev-ots-oikea">{children}</div>}
    </header>
  )
}

/** Tietoruudut: sama tieto samassa kohdassa jokaisessa kortissa. */
export function Ruudut({ tiedot }: { tiedot: readonly { nimi: string; arvo: ReactNode }[] }) {
  return (
    <dl className="lx-ruudut">
      {tiedot.map((t) => (
        <div key={t.nimi}>
          <dt>{t.nimi}</dt>
          <dd>{t.arvo}</dd>
        </div>
      ))}
    </dl>
  )
}

export function Kysymykset({ items }: { items: readonly { q: string; a: ReactNode }[] }) {
  const pariton = items.length % 2 === 1
  return (
    <div className="lx-ukk">
      {items.map((f, i) => (
        <details key={f.q} className={pariton && i === 0 ? 'lx-ukk-leve' : undefined} open={pariton && i === 0 ? true : undefined}>
          <summary>
            <span>{f.q}</span>
            <i aria-hidden="true" />
          </summary>
          <div>{typeof f.a === 'string' ? <p>{f.a}</p> : f.a}</div>
        </details>
      ))}
    </div>
  )
}

/** Murupolku yläosassa. Viimeinen osa on nykyinen sivu, eikä se ole linkki. */
export function Murut({ osat, nimi }: { osat: readonly { nimi: string; to?: string }[]; nimi: string }) {
  return (
    <nav className="lx-murut" aria-label={nimi}>
      <ol>
        {osat.map((o) => (
          <li key={o.nimi}>{o.to ? <Link to={o.to}>{o.nimi}</Link> : <span aria-current="page">{o.nimi}</span>}</li>
        ))}
      </ol>
    </nav>
  )
}
