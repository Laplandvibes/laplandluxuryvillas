import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { Send, CheckCircle, Loader2, Mail } from 'lucide-react'
import { trackNewsletterSignup } from '../lib/analytics'
import { useLang, useLocalePath, type Lang } from '../i18n/useLang'
import { COPY } from '../locales/copy'
import FounderByline from '../shared/FounderByline';

// Uutiskirjeen kieliohje sivun kielestä (ei <html lang>:sta, joka on esirenderöinnissä aina 'en').
// Kirjeitä lähtee vain suomeksi ja englanniksi, joten fi/en-sivulla ohje toistaisi itsestäänselvää
// eikä näy. Vesa 1.11.2026: "kuinka monta kertaa lukee sähköpostiosoite" (sama kuin skiresorts 92e9878).
const NL_LANG_NOTICE: Record<string, string> = {
  de: 'Die Newsletter werden auf Englisch versendet.', ja: 'ニュースレターは英語でお届けします。',
  es: 'Los boletines se envían en inglés.', pt: 'As newsletters são enviadas em inglês.', zh: '订阅邮件以英语发送。',
  ko: '뉴스레터는 영어로 발송됩니다.', fr: 'Les newsletters sont envoyées en anglais.', it: 'Le newsletter sono inviate in inglese.',
  nl: 'De nieuwsbrieven zijn in het Engels.', sv: 'Nyhetsbreven skickas på engelska.',
};
const NL_EMAIL_LABEL: Record<string, string> = {
  en: 'Email address', fi: 'Sähköpostiosoite', de: 'E-Mail-Adresse', ja: 'メールアドレス',
  es: 'Correo electrónico', pt: 'E-mail', zh: '电子邮箱', ko: '이메일 주소',
  fr: 'Adresse e-mail', it: 'Indirizzo e-mail', nl: 'E-mailadres', sv: 'E-postadress',
};
// Esimerkkiosoite kentän taustalle (4.11.2026): näyttää muodon, ei toista otsikkoa.
const NL_EMAIL_EXAMPLE: Record<string, string> = {
  en: 'name@example.com', fi: 'nimi@esimerkki.fi', de: 'name@beispiel.de', ja: 'name@example.com',
  es: 'nombre@ejemplo.es', pt: 'nome@exemplo.com.br', zh: 'name@example.com', ko: 'name@example.com',
  fr: 'nom@exemple.fr', it: 'nome@esempio.it', nl: 'naam@voorbeeld.nl', sv: 'namn@exempel.se',
};
const nlLang = (l?: string): string => {
  const x = (l || 'en').toLowerCase();
  return x === 'br' ? 'pt' : x === 'cn' ? 'zh' : x === 'kr' ? 'ko' : x === 'jp' ? 'ja' : x.split('-')[0];
};

/**
 * [LV-FUNNEL 2026-08-21] Lomakesuppilon eventit Umamiin — paikallinen apuri,
 * ei jaettua importtia (vendoroitu sync on refresh-only). Ei saa koskaan
 * rikkoa lomaketta. Standardi: memory _procedural/lv_form_funnel_events.md.
 */
function track(event: string, data?: Record<string, unknown>) {
  try {
    (window as unknown as { umami?: { track: (e: string, d?: unknown) => void } }).umami?.track(event, data);
  } catch { /* ignore */ }
}

type Status = 'idle' | 'loading' | 'success' | 'already' | 'error'

interface ConsentCopy {
  /** The consent statement itself — this exact string is stored with the record. */
  label: string
  /** Link label for the privacy policy shown next to the statement. */
  privacy: string
}

/**
 * Marketing-consent wording, kept local to this component on purpose: the
 * shared `locales/copy.*.ts` files are network-wide and are not touched here.
 * Read with the same `useLang()` mechanism as `COPY`.
 */
const CONSENT_COPY: Record<Lang, ConsentCopy> = {
  en: {
    label: 'Yes, send the LaplandVibes newsletter (travel tips, seasonal updates and offers) to this email address. I confirm I am 18 or over.',
    privacy: 'Privacy Policy',
  },
  fi: {
    label: 'LaplandVibes saa lähettää minulle uutiskirjettä (matkailuvinkkejä, sesonkitietoa ja tarjouksia) antamaani sähköpostiosoitteeseen. Olen täyttänyt 18 vuotta.',
    privacy: 'Tietosuojaseloste',
  },
  de: {
    label: 'Ja, LaplandVibes darf mir den Newsletter mit Reisetipps, Saisoninfos und Angeboten an diese E-Mail-Adresse senden. Ich bin mindestens 18 Jahre alt.',
    privacy: 'Datenschutzerklärung',
  },
  ja: {
    label: '入力したメールアドレス宛に、LaplandVibesがニュースレター（旅のヒント、シーズン情報、キャンペーン情報）を送ることに同意します。私は18歳以上です。',
    privacy: 'プライバシーポリシー',
  },
  es: {
    label: 'Acepto recibir en mi correo el boletín de LaplandVibes (consejos de viaje, información de temporada y ofertas) y confirmo que tengo al menos 18 años.',
    privacy: 'Política de privacidad',
  },
  'pt-BR': {
    label: 'Aceito receber a newsletter do LaplandVibes no e-mail informado, com dicas de viagem, informações de temporada e ofertas. Tenho 18 anos ou mais.',
    privacy: 'Política de Privacidade',
  },
  'zh-CN': {
    label: '我同意 LaplandVibes 向我填写的邮箱发送订阅邮件，内容包括拉普兰旅行建议、季节资讯和优惠信息，并确认本人已年满18周岁。',
    privacy: '隐私政策',
  },
  ko: {
    label: '입력한 이메일 주소로 LaplandVibes가 보내는 여행 팁·시즌 정보·프로모션 소식 뉴스레터 수신에 동의하며, 만 18세 이상임을 확인합니다.',
    privacy: '개인정보처리방침',
  },
  fr: {
    label: "J'accepte de recevoir la newsletter LaplandVibes (conseils voyage, infos saisonnières, offres) à cette adresse e-mail et je confirme avoir 18 ans ou plus.",
    privacy: 'Politique de confidentialité',
  },
  it: {
    label: "Sì, desidero ricevere la newsletter di LaplandVibes (consigli di viaggio, novità stagionali e offerte) all'indirizzo indicato. Ho almeno 18 anni.",
    privacy: 'Informativa sulla privacy',
  },
  nl: {
    label: 'Ja, LaplandVibes mag de nieuwsbrief met reistips, seizoensinfo en aanbiedingen naar dit e-mailadres sturen. Ik ben 18 jaar of ouder.',
    privacy: 'Privacyverklaring',
  },
  sv: {
    label: 'Ja, jag vill ha nyhetsbrevet från LaplandVibes med restips, säsongsinfo och erbjudanden till min e-postadress. Jag är minst 18 år.',
    privacy: 'Integritetspolicy',
  },
}

export default function NewsletterSection() {
  const lang = useLang()
  const to = useLocalePath()
  const c = COPY[lang].newsletter
  const ct = COPY[lang].cta
  const cc = CONSENT_COPY[lang]

  const [email, setEmail] = useState('')
  const [consented, setConsented] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')

  // [LV-FUNNEL] view = osio vieritetty näkyviin (kerran), start = 1. fokus,
  // blocked kerran per submit-yritys (natiivi invalid laukeaa per kenttä).
  const funnelData = { surface: 'inline', lang }
  const sectionRef = useRef<HTMLElement | null>(null)
  const startTracked = useRef(false)
  const blockedTracked = useRef(false)
  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const io = new IntersectionObserver((entries) => {
      if (entries.some((en) => en.isIntersecting)) {
        track('nl_view', funnelData)
        io.disconnect()
      }
    }, { threshold: 0.4 })
    io.observe(el)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const trackStart = () => {
    if (startTracked.current) return
    startTracked.current = true
    track('nl_start', funnelData)
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (status === 'loading' || status === 'success' || status === 'already') return
    if (!consented) {
      track('nl_blocked', { ...funnelData, reason: 'consent' })
      return
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
      setStatus('error')
      setMessage(c.invalidEmail)
      track('nl_blocked', { ...funnelData, reason: 'email' })
      return
    }
    setStatus('loading')
    setMessage('')
    track('nl_submit', funnelData)
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          source: 'laplandluxuryvillas-inline',
          consent: true,
          ageConfirmed: true,
          consentText: cc.label,
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok) {
        setStatus('error')
        // Lukija saa virheen omalla kielellään. Palvelimen englanninkielinen lause menee vain mittaukseen (25.12.2026).
        setMessage(c.genericError)
        track('nl_error', { ...funnelData, reason: String(data?.error ?? res.status).slice(0, 60) })
        return
      }
      if (data?.alreadySubscribed) {
        setStatus('already')
        setMessage(c.already)
        track('nl_success', { ...funnelData, already: true })
      } else {
        setStatus('success')
        setMessage(c.welcome)
        track('nl_success', funnelData)
      }
      trackNewsletterSignup('laplandluxuryvillas-inline')
    } catch {
      setStatus('error')
      setMessage(c.networkError)
      track('nl_error', funnelData)
    }
  }

  return (
    <section ref={sectionRef} className="relative bg-gradient-to-br from-[#DB2777] to-[#BE2470] py-20 md:py-28 overflow-hidden">
      <div
        className="absolute inset-0 opacity-30 mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 30% 30%, rgba(255,255,255,0.18) 0%, transparent 50%), radial-gradient(circle at 75% 60%, rgba(255,255,255,0.10) 0%, transparent 50%)',
        }}
      />
      <div className="relative mx-auto max-w-3xl px-5 sm:px-7 text-center">
        <span className="eyebrow text-white/85">{c.eyebrow}</span>
        {/* lg:keep-all for ko (3.10.2026): the ko heading broke inside words on a computer ("열거 / 나", "듣 / 게").
            Its length (and fr/it) is a translation question: these three still carry the long July sentence, while
            the other nine say "Open villa dates and the quiet weeks." */}
        <h2 className="mt-5 font-heading text-3xl sm:text-4xl md:text-5xl text-white leading-[1.1] lg:[&:lang(ko)]:[word-break:keep-all]">
          {c.h2}
        </h2>
        <p className="mt-5 text-white/85 text-base sm:text-lg font-body leading-relaxed max-w-xl mx-auto max-lg:w-fit max-lg:text-left">
          {c.lede}
        </p>

        <><FounderByline tone="pink" />
        {/* 4.11.2026 (Vesa: kenttä "leijuu" eikä "anna esimerkkiä taustalle"): Codexin 28.10. tumma laatikko pois, otsikko kentän yllä, kenttä ja nappi samalla rivillä, esimerkkiosoite kentässä. */}
        <form onSubmit={onSubmit}
          onInvalidCapture={(e) => {
            if (blockedTracked.current) return
            blockedTracked.current = true
            window.setTimeout(() => { blockedTracked.current = false }, 400)
            const t = e.target as HTMLInputElement
            track('nl_blocked', { ...funnelData, reason: t.type === 'checkbox' ? 'consent' : 'email' })
          }}
          className="mt-10 max-w-xl mx-auto text-left"
        >
          <label htmlFor="nl-inline-email" className="block text-white font-semibold text-sm mb-2 font-body">
            {NL_EMAIL_LABEL[nlLang(lang)] ?? NL_EMAIL_LABEL.en}
          </label>
          {NL_LANG_NOTICE[nlLang(lang)] && (
            <p id="nl-inline-email-lang" className="text-white text-[13px] leading-relaxed -mt-1 mb-2 font-body">
              {NL_LANG_NOTICE[nlLang(lang)]}
            </p>
          )}
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 min-w-0">
              <Mail aria-hidden className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
              <input
                id="nl-inline-email"
                aria-describedby={NL_LANG_NOTICE[nlLang(lang)] ? 'nl-inline-email-lang' : undefined}
                type="email"
                inputMode="email"
                autoComplete="email"
                required
                value={email}
                placeholder={NL_EMAIL_EXAMPLE[nlLang(lang)] ?? NL_EMAIL_EXAMPLE.en}
                onFocus={trackStart}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === 'loading' || status === 'success' || status === 'already'}
                className="w-full h-14 bg-white text-slate-900 border border-white rounded-full pl-11 pr-4 text-base font-body placeholder:text-slate-500 focus:outline-none focus:ring-4 focus:ring-white/40 disabled:opacity-60"
              />
            </div>
            <button
              type="submit"
              disabled={status === 'loading' || status === 'success' || status === 'already'}
              className="h-14 shrink-0 bg-deep-night hover:bg-[#1E293B] text-white rounded-full px-7 whitespace-nowrap inline-flex items-center justify-center gap-2 text-[12px] tracking-[0.22em] uppercase font-body font-bold shadow-lg transition-colors disabled:opacity-60"
            >
              {status === 'loading' && <Loader2 size={16} className="animate-spin" />}
              {(status === 'success' || status === 'already') && <CheckCircle size={16} />}
              {status === 'idle' || status === 'error' ? <Send size={16} /> : null}
              {status === 'success' || status === 'already' ? ct.subscribed : ct.subscribe}
            </button>
          </div>

          <label className="mt-4 flex items-start gap-3 text-left font-body text-xs sm:text-[13px] leading-relaxed text-white">
            <input
              type="checkbox"
              checked={consented}
              onChange={(e) => setConsented(e.target.checked)}
              required
              disabled={status === 'loading' || status === 'success' || status === 'already'}
              className="mt-[3px] h-4 w-4 shrink-0 accent-[color:var(--color-deep-night)] focus:outline-none focus:ring-2 focus:ring-white"
            />
            <span className="text-white">
              {cc.label}{' '}
              <Link
                to={to('/privacy')}
                className="font-semibold text-white underline underline-offset-2"
              >
                {cc.privacy}
              </Link>
            </span>
          </label>
        </form></>

        {message && (
          <p
            className={`mt-5 text-sm font-body ${
              status === 'error' ? 'text-white' : 'text-white/85'
            }`}
            role={status === 'error' ? 'alert' : 'status'}
          >
            {message}
          </p>
        )}

        <p className="mt-6 text-xs text-white/65 font-body">{c.footnote}</p>
      </div>
    </section>
  )
}
