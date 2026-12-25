import { BrowserRouter, Routes, Route, Navigate, useLocation, useNavigationType } from 'react-router-dom'
import { AppPromoNudge } from './components/AppPromo'
import React, { useEffect, useLayoutEffect, useReducer, lazy, Suspense } from 'react'
import OsioonVieritys from './shared/OsioonVieritys'
import { COPY, loadCopy } from './locales/copy'
import { isOverlayLoaded, loadOverlays } from './lib/villaI18n'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Evastelippu from './shared/evasteet/Evastelippu'
import { EVASTEET } from './evasteasetukset'
import NewsletterPopup from './components/NewsletterPopup'
import { trackPageView, initScrollDepth, initOutboundTracking } from './lib/analytics'
import LocaleAutoRedirect from './i18n/LocaleAutoRedirect'
import { useHtmlLang, useLang } from './i18n/useLang'

const Home = lazy(() => import('./pages/Home'))
const Villas = lazy(() => import('./pages/Villas'))
const VillaDetail = lazy(() => import('./pages/VillaDetail'))
const Suites = lazy(() => import('./pages/Suites'))
const Destinations = lazy(() => import('./pages/Destinations'))
const DestinationPage = lazy(() => import('./pages/DestinationPage'))
const Experiences = lazy(() => import('./pages/Experiences'))
const MidnightSun = lazy(() => import('./pages/MidnightSun'))
const PrivateInquiry = lazy(() => import('./pages/PrivateInquiry'))
const NewsIndex = lazy(() => import('./news/NewsIndex'))
const NewsArticle = lazy(() => import('./news/NewsArticle'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
const Terms = lazy(() => import('./pages/Terms'))
const CookiePolicy = lazy(() => import('./pages/CookiePolicy'))
const NotFound = lazy(() => import('./pages/NotFound'))
/** Vierityskohta historian kohdan mukaan: takaisin-nappi vie samaan huvilaan, josta lukija lähti. */
const KOHDAT = new Map<string, number>()

/** Uusi sivu alkaa alusta. Osoitteen #osioon vie OsioonVieritys. Huvilan valinta muuttaa vain osoitteen loppua, eikä se vieritä sivua. */
function ScrollToTop() {
  const { pathname, hash, key } = useLocation()
  const tyyppi = useNavigationType()

  useLayoutEffect(() => {
    const talleta = () => { KOHDAT.set(key, window.scrollY) }
    if (tyyppi === 'REPLACE') talleta() // huvilan valinta vaihtaa osoitteen, mutta kohta sivulla on sama
    window.addEventListener('scroll', talleta, { passive: true })
    return () => window.removeEventListener('scroll', talleta)
  }, [key, tyyppi])

  useEffect(() => {
    trackPageView(pathname)
    if (hash) return
    const kohta = tyyppi === 'POP' ? KOHDAT.get(key) : 0
    if (kohta === undefined) return // sivun ensimmäinen lataus, jonka kohdan selain palauttaa itse
    let ajastin = 0
    let kerta = 0
    const vie = () => {
      window.scrollTo(0, kohta)
      // Kortit piirtyvät vasta latauksen jälkeen, joten kohtaan yritetään hetki uudelleen.
      if (kohta > 0 && Math.abs(window.scrollY - kohta) > 2 && kerta++ < 20) ajastin = window.setTimeout(vie, 60)
    }
    vie()
    return () => window.clearTimeout(ajastin)
    // Vain sivun vaihto vierittää: `key` ja `tyyppi` luetaan sen hetken arvoina.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, hash])
  return null
}

function AnalyticsBootstrap() {
  useEffect(() => {
    initScrollDepth()
    initOutboundTracking()
  }, [])
  return null
}

function LocaleSync() {
  const lang = useHtmlLang()
  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])
  return null
}

/** Re-arm preconnect to go.lv on hover so the click eats no handshake. */
function AffiliateLinkWarmup() {
  useEffect(() => {
    let last = 0
    const onHover = (e: Event) => {
      const a = (e.target as HTMLElement).closest?.('a[href*="go.laplandvibes.com"]')
      if (!a) return
      const now = Date.now()
      if (now - last < 5000) return
      last = now
      const link = document.createElement('link')
      link.rel = 'preconnect'
      link.href = 'https://go.laplandvibes.com'
      link.crossOrigin = 'anonymous'
      document.head.appendChild(link)
      setTimeout(() => link.remove(), 12000)
    }
    document.addEventListener('mouseover', onHover, { passive: true })
    document.addEventListener('touchstart', onHover, { passive: true })
    return () => {
      document.removeEventListener('mouseover', onHover)
      document.removeEventListener('touchstart', onHover)
    }
  }, [])
  return null
}

const LOCALE_PREFIXES = ['', '/fi', '/de', '/ja', '/es', '/br', '/cn', '/kr', '/fr', '/it', '/nl', '/sv'] as const

function localized(path: string, element: React.JSX.Element) {
  return LOCALE_PREFIXES.map((prefix) => {
    const full = prefix + path
    return <Route key={full || '/'} path={full || '/'} element={element} />
  })
}

function LocalizedRoutes() {
  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <Routes>
      {localized('/', <Home />)}
      {localized('/villas', <Villas />)}
      {localized('/villas/:slug', <VillaDetail />)}
      {localized('/suites', <Suites />)}
      {localized('/destinations', <Destinations />)}
      {localized('/destinations/:slug', <DestinationPage />)}
      {localized('/experiences', <Experiences />)}
      {localized('/midnight-sun', <MidnightSun />)}
      {localized('/private-inquiry', <PrivateInquiry />)}
      {/* /concierge was the path until 2026-08-02. `public/_redirects` sends
          it on with a real 301 at the edge; this client route only catches a
          stale in-app link that never hits the network. */}
      {localized('/concierge', <LegacyConciergeRedirect />)}
      {localized('/news', <NewsIndex />)}
      {localized('/news/:slug', <NewsArticle />)}
      {localized('/about', <About />)}
      {localized('/contact', <Contact />)}
      {localized('/privacy', <PrivacyPolicy />)}
      {localized('/terms', <Terms />)}
      {localized('/cookie-policy', <CookiePolicy />)}
      <Route path="*" element={<NotFound />} />
    </Routes>
    </Suspense>
  )
}

/**
 * Preserves the visitor's locale prefix: /fi/concierge -> /fi/private-inquiry.
 * Prefix-aware rather than a flat redirect to the EN path, so a Finnish
 * bookmark does not land the reader in English.
 */
function LegacyConciergeRedirect() {
  const { pathname } = useLocation()
  return <Navigate to={pathname.replace(/\/concierge\/?$/, '/private-inquiry/')} replace />
}

/**
 * Non-EN copy lives in per-language lazy chunks (see locales/copy.ts).
 * Gate the UI until the active language's chunk is registered in COPY, so
 * every consumer keeps reading COPY[lang] synchronously. EN never waits.
 */
function CopyGate({ children }: { children: React.ReactNode }) {
  const lang = useLang()
  const [, bump] = useReducer((x: number) => x + 1, 0)
  const ready = !!COPY[lang] && isOverlayLoaded(lang)
  useEffect(() => {
    let alive = true
    if (!ready) Promise.all([loadCopy(lang), loadOverlays(lang)]).then(() => { if (alive) bump() })
    return () => { alive = false }
  }, [lang, ready])
  if (!ready) return <div className="min-h-screen" />
  return <>{children}</>
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <OsioonVieritys />
      <AnalyticsBootstrap />
      <AffiliateLinkWarmup />
      <LocaleAutoRedirect />
      <LocaleSync />
      <CopyGate>
      <Nav />
      <LocalizedRoutes />
      <Footer />
      </CopyGate>
      <Evastelippu asetukset={EVASTEET} />
      <NewsletterPopup />
      <AppPromoNudge />
    </BrowserRouter>
  )
}
