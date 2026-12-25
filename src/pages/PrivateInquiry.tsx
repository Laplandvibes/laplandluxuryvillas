import { useRef, useState, type FormEvent } from 'react'
import SEO from '../components/SEO'
import Page from '../components/Page'
import PageHero from '../components/PageHero'
import KuvienTekijat from '../components/KuvienTekijat'
import Newsletter from '../components/Newsletter'
import { Nuoli, Osio } from '../components/evOsat'
import { seasonal } from '../lib/season'
import { trackPrivateInquiry } from '../lib/analytics'
import { useLang, useLocalePath, type Lang } from '../i18n/useLang'
import { COPY } from '../locales/copy'

/** Jäätynyt Jerisjärvi maaliskuussa ja Tenojoen ranta yöttömän yön aikaan. Kausi vaihtuu samana päivänä kuin jakokuvassa. */
const KUVA = seasonal('/images/commons/hero-inquiry-winter.webp', '/images/commons/hero-inquiry-summer.webp')
const POSTI = 'private@laplandvibes.com'

/** Lomakkeen vaiheet Umamiin samoilla nimillä kuin ennen. Mittaus ei saa koskaan rikkoa lomaketta. */
function mittaa(tapahtuma: string, tiedot?: Record<string, unknown>) {
  try {
    (window as unknown as { umami?: { track: (e: string, d?: unknown) => void } }).umami?.track(tapahtuma, tiedot)
  } catch { /* mittaus puuttuu */ }
}

/** `posti` = lomake ei saanut yhteyttä palvelimeen, joten viesti avataan kävijän omassa sähköpostissa. */
type Tila = 'tyhja' | 'lahtee' | 'perilla' | 'virhe' | 'posti'

const Osoite = () => <a className="lx-tekstilinkki" href={`mailto:${POSTI}`} translate="no">{POSTI}</a>

function Lomake({ lang }: { lang: Lang }) {
  const c = COPY[lang]
  const p = c.inquiryPage
  const { headcount, intent, budget } = p.options
  // Oletusbudjetti on "En halua kertoa", jotta viestissä ei ole summaa, jota kävijä ei ole valinnut.
  const [tiedot, setTiedot] = useState({ headcount: headcount[0], intent: intent[0], budget: budget[budget.length - 1], dates: '', message: '', name: '', email: '' })
  const [tila, setTila] = useState<Tila>('tyhja')
  const aloitettu = useRef(false)
  const muuta = (muutos: Partial<typeof tiedot>) => setTiedot((t) => ({ ...t, ...muutos }))

  const aloita = () => {
    if (aloitettu.current) return
    aloitettu.current = true
    mittaa('inquiry_start', { lang })
  }

  /** Sama viesti kävijän omaan sähköpostiin lukijan kielellä, jos lomake ei toimi. */
  const viestiPostiin = () => {
    const rivit: [string, string][] = [
      [p.fields.headcount, tiedot.headcount],
      [p.fields.tripIntent, tiedot.intent],
      [p.fields.budget, tiedot.budget],
      [p.fields.datesLabel, tiedot.dates],
      [p.fields.messageLabel, tiedot.message],
      [p.fields.nameLabel, tiedot.name],
      [p.fields.emailLabel, tiedot.email],
    ]
    const teksti = rivit.filter(([, arvo]) => arvo).map(([nimi, arvo]) => `${nimi}: ${arvo}`).join('\n')
    return `mailto:${POSTI}?subject=${encodeURIComponent(`Private villa inquiry: ${tiedot.intent}`)}&body=${encodeURIComponent(teksti)}`
  }

  async function laheta(e: FormEvent) {
    e.preventDefault()
    if (tila === 'lahtee' || tila === 'perilla') return
    setTila('lahtee')
    trackPrivateInquiry(tiedot.intent)
    mittaa('inquiry_submit', { lang })
    try {
      const vastaus = await fetch('/api/inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...tiedot, lang }),
      })
      setTila(vastaus.ok ? 'perilla' : 'virhe')
      mittaa(vastaus.ok ? 'inquiry_success' : 'inquiry_error', { lang })
    } catch {
      setTila('posti')
      mittaa('inquiry_error', { lang })
      window.location.href = viestiPostiin()
    }
  }

  if (tila === 'perilla') {
    return (
      <div className="lx-kiitos" role="status">
        <h2>{p.successH2}</h2>
        <p>{p.successBody} <Osoite />{p.successFollowUp}</p>
        <button type="button" className="ev-nappi ev-nappi--toinen" onClick={() => { setTila('tyhja'); muuta({ message: '', dates: '' }) }}>{c.cta.sendAnother}</button>
      </div>
    )
  }

  const valikot = [
    { nimi: p.fields.headcount, kentta: 'headcount', vaihdot: headcount },
    { nimi: p.fields.budget, kentta: 'budget', vaihdot: budget },
    { nimi: p.fields.tripIntent, kentta: 'intent', vaihdot: intent },
  ] as const

  return (
    <>
      <h2>{p.h2}</h2>
      <p>{p.intro}</p>
      <form className="lx-lomake mt-6" onSubmit={laheta} onFocusCapture={aloita}>
        <div className="lx-lomake-pari">
          {valikot.map((v) => (
            <label key={v.kentta} className={v.kentta === 'intent' ? 'lx-lomake-leve' : undefined}>
              <span>{v.nimi}</span>
              <span className="lx-valikko">
                <select value={tiedot[v.kentta]} onChange={(e) => muuta({ [v.kentta]: e.target.value })}>
                  {v.vaihdot.map((x) => <option key={x}>{x}</option>)}
                </select>
              </span>
            </label>
          ))}
        </div>
        <label>
          <span>{p.fields.datesLabel}</span>
          <input type="text" maxLength={200} value={tiedot.dates} placeholder={p.fields.datesPlaceholder} onChange={(e) => muuta({ dates: e.target.value })} />
          <small>{p.fields.datesHint}</small>
        </label>
        <label>
          <span>{p.fields.messageLabel}</span>
          <textarea rows={5} maxLength={5000} value={tiedot.message} onChange={(e) => muuta({ message: e.target.value })} />
          <small>{p.fields.messageHint}</small>
        </label>
        <div className="lx-lomake-pari">
          <label>
            <span>{p.fields.nameLabel}</span>
            <input type="text" autoComplete="name" maxLength={120} value={tiedot.name} placeholder={p.fields.namePlaceholder} onChange={(e) => muuta({ name: e.target.value })} />
          </label>
          <label>
            <span>{p.fields.emailLabel}</span>
            {/* Pakollinen: ilman osoitetta emme voi vastata (tekstit 26.12.2026). */}
            <input type="email" inputMode="email" autoComplete="email" required maxLength={255} value={tiedot.email} placeholder={p.fields.emailPlaceholder} onChange={(e) => muuta({ email: e.target.value })} onInvalid={() => mittaa('inquiry_blocked', { lang, reason: 'email' })} />
            <small>{p.fields.emailHint}</small>
          </label>
        </div>
        <button type="submit" className="ev-nappi ev-nappi--teko" disabled={tila === 'lahtee'}>
          {tila === 'lahtee' ? p.sending : p.submit}<Nuoli />
        </button>
        {tila === 'virhe' && <p className="lx-ilmoitus" role="alert">{p.errorFallback} <Osoite />{lang === 'ja' || lang === 'zh-CN' ? '' : '.'}</p>}
        {tila === 'posti' && <p className="lx-ilmoitus" role="alert">{p.fallbackNotice} <Osoite /></p>}
        <small className="lx-lomake-loppu">{p.fineprint}</small>
      </form>
    </>
  )
}

export default function PrivateInquiry() {
  const lang = useLang()
  const to = useLocalePath()
  const c = COPY[lang]
  return (
    <Page>
      <SEO canonicalPath="/private-inquiry" keywords={['private villa inquiry lapland', 'lapland luxury villa enquiry', 'anonymous villa enquiry lapland']} />

      <PageHero
        kuva={KUVA}
        kuvaAlt={seasonal(c.photo.heroAlt.inquiryWinter, c.photo.heroAlt.inquirySummer)}
        murut={[{ nimi: c.cta.home, to: to('/') }, { nimi: c.nav.privateInquiry }]}
        title={c.pageHero.inquiry.title}
        lead={c.pageHero.inquiry.lede}
      />

      <Osio yla="yo" ala="yo" id="lomake">
        <div className="lx-palstat lx-palstat--leveavasen">
          <div className="lx-paneeli"><Lomake key={lang} lang={lang} /></div>
          <div className="lx-paneeli lx-paneeli--seuraa">
            <dl className="lx-rivit lx-rivit--isot">
              {c.inquiryPage.trustStrip.map((t) => (
                <div key={t.title}>
                  <dt>{t.title === POSTI ? <Osoite /> : t.title}</dt>
                  <dd>{t.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Osio>

      <KuvienTekijat kuvat={[KUVA]} />
      <Newsletter yla="yo" />
    </Page>
  )
}
