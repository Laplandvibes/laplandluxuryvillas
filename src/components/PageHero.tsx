import type { ReactNode } from 'react'
import { useSeoTeksti } from '../locales/seo'
import { Murut } from './evOsat'
import { useLang } from '../i18n/useLang'

const MURUPOLKU: Record<string, string> = {
  en: 'Breadcrumb', fi: 'Murupolku', de: 'Brotkrümelnavigation', ja: 'パンくずリスト', es: 'Ruta de navegación', 'pt-BR': 'Trilha de navegação',
  'zh-CN': '面包屑导航', ko: '이동 경로', fr: 'Fil d’Ariane', it: 'Percorso di navigazione', nl: 'Broodkruimelpad', sv: 'Brödsmulor',
}

/**
 * Alasivun yläosa (SAANNOT 101, 113, 117, 121): puhelimella kuva ylhäällä liukuen pohjaan ja teksti alla, tietokoneella teksti vasemmalla ja
 * kuva oikealla samassa kortissa. Kuvan päällä ei ole tekstiä. H1 tulee samasta tiedostosta kuin title ja kuvaus.
 */
export default function PageHero({ kuva, kuvaAlt, kohta, video, murut, title, lead, children }: {
  kuva: string
  kuvaAlt: string
  /** object-position, kun aihe ei ole kuvan keskellä. */
  kohta?: string
  /** Mykistetty silmukka kuvan päällä. Kuva on sen ensimmäinen ruutu ja jää näkyviin niille, jotka haluavat vähemmän liikettä. */
  video?: string
  murut?: readonly { nimi: string; to?: string }[]
  title: ReactNode
  lead?: ReactNode
  children?: ReactNode
}) {
  const seo = useSeoTeksti()
  const lang = useLang()
  const style = kohta ? { objectPosition: kohta } : undefined
  return (
    <section className="lx-hero">
      <div className="ev-sisus">
        <div className="lx-hero-kortti">
          <div className="lx-hero-kuva">
            <img src={kuva} alt={kuvaAlt} loading="eager" decoding="async" fetchPriority="high" style={style} />
            {video && (
              <video className="motion-reduce:hidden" src={video} poster={kuva} style={style} autoPlay muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1} />
            )}
          </div>
          <div className="lx-levy">
            {murut && <Murut osat={murut} nimi={MURUPOLKU[lang] ?? MURUPOLKU.en} />}
            <h1>{seo?.h1 ?? title}</h1>
            {lead && <p className="lx-johdanto">{lead}</p>}
            {children}
          </div>
        </div>
      </div>
    </section>
  )
}
