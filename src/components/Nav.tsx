import { useEffect, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import EcosystemMenu from '../shared/EcosystemMenu'
import LanguageSwitcher from '../i18n/LanguageSwitcher'
import { useLang, useLocalePath } from '../i18n/useLang'
import { COPY } from '../locales/copy'
import '../shared/uusiIlme/ylapalkki.css'
import './ylaosa.css'

/* Valkoinen yläpalkki ja sininen vasen pää kuten koko verkostossa. Sanamerkki on virallinen tiedosto (Shared/brandi/sivustot/tummalle).
   Leveys em-yksikköinä on laskettu niin, että kirjaimet ovat yhtä korkeita kuin muiden sivustojen merkeissä. Puhelimella ja tabletilla
   koko tulee vapaasta tilasta (index.css LV-NAV-SANAMERKKI). */
const SANAMERKKI_SUHDE = 6.9
const WM_STYLE = { '--lv-wm-k': SANAMERKKI_SUHDE } as CSSProperties

/** Uutisosion nimi. Osion omat tekstit (src/news/i18n) ladataan vasta osiossa. */
export const NEWS_LABEL: Record<string, string> = {
  en: 'News', fi: 'Uutiset', de: 'Nachrichten', ja: 'ニュース', es: 'Noticias', 'pt-BR': 'Notícias',
  'zh-CN': '新闻', ko: '뉴스', fr: 'Actualités', it: 'Notizie', nl: 'Nieuws', sv: 'Nyheter',
}

/** Sama sivu loppukauttaviivasta riippumatta. */
const sama = (a: string, b: string) => a.replace(/\/+$/, '') === b.replace(/\/+$/, '')

export default function Nav() {
  const [vieritetty, setVieritetty] = useState(false)
  const [auki, setAuki] = useState(false)
  const { pathname } = useLocation()
  const lang = useLang()
  const to = useLocalePath()
  const c = COPY[lang]

  const linkit = [
    { to: to('/villas'), nimi: c.nav.villas },
    { to: to('/suites'), nimi: c.nav.suites },
    { to: to('/destinations'), nimi: c.nav.destinations },
    { to: to('/experiences'), nimi: c.nav.experiences },
    { to: to('/midnight-sun'), nimi: c.nav.midnightSun },
    { to: to('/news'), nimi: NEWS_LABEL[lang] },
  ]
  const muut = [
    { to: to('/about'), nimi: c.nav.about },
    { to: to('/contact'), nimi: c.contactPage.eyebrow },
  ]
  /** Kohteen, huvilan ja uutisen sivulla korostuu niiden oma luettelo. */
  const nyt = (osoite: string) => sama(pathname, osoite) || pathname.startsWith(osoite)

  useEffect(() => {
    const onScroll = () => setVieritetty(window.scrollY > 50)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setAuki(false) }, [pathname])

  // Avoin valikko: sivu ei vieri sen alla, ja Escape sulkee sen.
  useEffect(() => {
    if (!auki) return
    const ennen = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setAuki(false) }
    document.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ennen; document.removeEventListener('keydown', onKey) }
  }, [auki])

  const rivi = (l: { to: string; nimi: string }) => (
    <Link
      key={l.to}
      to={l.to}
      aria-current={sama(pathname, l.to) ? 'page' : undefined}
      className={`flex min-h-[52px] items-center border-l-[3px] py-2.5 pl-[13px] pr-4 font-body text-[17px] font-semibold text-[#0F172A] no-underline ${nyt(l.to) ? 'border-[#DB2777] bg-[#EAF2FB]' : 'border-transparent'}`}
    >
      {l.nimi}
    </Link>
  )

  return (
    <header className={`yp${vieritetty ? ' yp--vieritetty' : ''} fixed inset-x-0 top-0 z-50`}>
      <div className="lv-navrivi mx-auto flex h-16 max-w-screen-2xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <div className="lv-navvasen flex min-w-0 items-center gap-2 sm:gap-5">
          <EcosystemMenu lang={lang} currentDomain="laplandluxuryvillas.com" variant="light" />
          <div className="lv-wm-paikka">
            {/* Logo vie aina etusivun alkuun, myös etusivulta (Vesa 20.9.2026). */}
            <Link
              to={to('/')}
              onClick={() => { if (sama(pathname, to('/'))) window.scrollTo({ top: 0, behavior: 'smooth' }) }}
              className="flex min-h-11 shrink-0 items-center xl:mr-2"
            >
              <span translate="no" className="notranslate lv-wm inline-block text-3xl leading-none" data-lv-sanamerkki="" style={WM_STYLE}>
                <img src="/brand/laplandluxuryvillas-tummalle.svg" alt="" width={1710} height={143} draggable={false} style={{ width: `${SANAMERKKI_SUHDE}em`, maxWidth: 'none', height: 'auto', display: 'inline-block', verticalAlign: 'middle' }} />
                <span className="sr-only">#LAPLANDLUXURYVILLAS</span>
              </span>
            </Link>
          </div>
        </div>

        <nav className="hidden items-center gap-0.5 xl:flex">
          {linkit.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              aria-current={sama(pathname, l.to) ? 'page' : undefined}
              className={`inline-flex min-h-9 items-center whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium no-underline transition-colors yp-linkki${nyt(l.to) ? ' yp-nyt' : ''}`}
            >
              {l.nimi}
            </Link>
          ))}
          <div className="ml-1.5 mr-2"><LanguageSwitcher tone="light" /></div>
          <Link to={to('/private-inquiry')} className="shrink-0 whitespace-nowrap rounded-full bg-[#DB2777] px-5 py-2 text-sm font-semibold text-white no-underline transition-all duration-200 hover:bg-[#BE185D]">
            {c.nav.privateInquiry}
          </Link>
        </nav>

        <div className="flex shrink-0 items-center gap-2 xl:hidden">
          <LanguageSwitcher tone="light" />
          <button
            type="button"
            className="yp-nappi flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition-colors"
            onClick={() => setAuki((v) => !v)}
            aria-label={auki ? c.nav.closeMenu : c.nav.openMenu}
            aria-expanded={auki}
          >
            {auki ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {auki && createPortal(
        <>
          <button type="button" aria-label={c.nav.closeMenu} onClick={() => setAuki(false)} className="fixed inset-x-0 bottom-0 top-[67px] z-[45] hidden bg-[#002F6C]/40 md:block xl:hidden" />
          <nav className="yp-peite fixed inset-x-0 bottom-0 top-[67px] z-[45] overflow-y-auto overscroll-contain pb-10 md:left-auto md:w-[400px] md:border-l md:border-[#B4C7DD] xl:hidden">
            <div className="p-4">
              <Link to={to('/private-inquiry')} className="flex min-h-14 items-center justify-center rounded-full bg-[#DB2777] px-4 text-center font-body text-[17px] font-bold text-white no-underline">
                {c.nav.privateInquiry}
              </Link>
            </div>
            {linkit.map(rivi)}
            <div className="mx-4 my-3 h-px bg-[#D5E2F0]" />
            {muut.map(rivi)}
          </nav>
        </>,
        document.body,
      )}
    </header>
  )
}
