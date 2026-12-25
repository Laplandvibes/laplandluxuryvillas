import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { useLang, useLocalePath } from '../i18n/useLang'
import { COPY } from '../locales/copy'
import { getDestinations } from '../lib/destinations'
import { SUURIN, type Valinta } from '../lib/huvilahaku'

/** "4", "8" ja "Suurempi ryhmä". Luvut eivät tarvitse käännöstä, ja viimeinen nimi on kyselylomakkeen oma vaihtoehto. */
const LUVUT = Array.from({ length: SUURIN - 1 }, (_, i) => i + 2)

/** Montako teitä on ja minne. Tulos on aina heti valinnan alla samassa näkymässä (SAANNOT 48). */
export default function HuvilaHaku({ valinta, aseta, lyhyt = false, children }: {
  valinta: Valinta
  aseta: (v: Partial<Valinta>) => void
  /** Etusivulla ei valita majoituksen tyyppiä. */
  lyhyt?: boolean
  children?: ReactNode
}) {
  const lang = useLang()
  const c = COPY[lang]
  const kaikki = c.villasPage.filters.all
  const isoRyhma = c.inquiryPage.options.headcount[c.inquiryPage.options.headcount.length - 1]
  return (
    <div className={lyhyt ? 'lx-haku lx-haku--lyhyt' : 'lx-haku'} role="search" aria-label={c.nav.villas}>
      <div className="lx-haku-kentat">
        <label className="lx-kentta">
          <span>{c.inquiryPage.fields.headcount}</span>
          <span className="lx-valikko">
            <select value={valinta.henkilot || ''} onChange={(e) => aseta({ henkilot: Number(e.target.value) })}>
              <option value="">{kaikki}</option>
              {LUVUT.map((n) => <option key={n} value={n}>{n}</option>)}
              <option value={SUURIN + 1}>{isoRyhma}</option>
            </select>
          </span>
        </label>
        <label className="lx-kentta">
          <span>{c.destinationsPage.destinationLabel}</span>
          <span className="lx-valikko">
            <select value={valinta.kohde} onChange={(e) => aseta({ kohde: e.target.value })}>
              <option value="">{kaikki}</option>
              {getDestinations(lang).map((d) => <option key={d.slug} value={d.slug}>{d.name}</option>)}
            </select>
          </span>
        </label>
      </div>
      {children}
    </div>
  )
}

/** Kerrotaan suoraan, kun mikään huvila ei sovi valintaan, ja näytetään lähimmät sen alla. */
export function EiSopivia() {
  const lang = useLang()
  const to = useLocalePath()
  const c = COPY[lang]
  return (
    <div className="lx-haku-viesti" role="status">
      <p>{c.villasPage.noVillas}</p>
      <Link className="ev-nappi ev-nappi--teko lx-nappi-pieni" to={to('/private-inquiry')}>{c.cta.beginPrivateInquiry}</Link>
    </div>
  )
}
