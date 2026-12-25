/**
 * Valmiiden sivujen viimeistely esirenderöinnin jälkeen (package.json, build).
 *   1. Etusivun yläkuvan ennakkolataus jää vain etusivuille. index.html on kaikkien sivujen kuori, joten muuten jokainen sivu lataisi sen turhaan.
 *   2. Esirenderöity H1 on sama kuin selaimessa (src/locales/seo/<kieli>.json). Esirenderöijä kirjoittaa siihen title-tekstin.
 *   3. Huvilasivun tiedot ja kohde, huvilalistat ja yhteystietosivu ovat myös valmiissa HTML:ssä samoilla sanoilla kuin selaimessa.
 *      Esirenderöijä lukee vain yhden tekstilohkon sivua kohti, joten hakukone näki näistä sivuista alle puolet.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { createServer } from 'vite'

const DIST = join(process.cwd(), 'dist')
const KIELI = { fi: 'fi', de: 'de', ja: 'ja', es: 'es', br: 'pt-BR', cn: 'zh-CN', kr: 'ko', fr: 'fr', it: 'it', nl: 'nl', sv: 'sv' }
const seo = {}
const seoTeksti = (kieli) => (seo[kieli] ??= JSON.parse(readFileSync(`src/locales/seo/${kieli}.json`, 'utf8')))
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const KUVA = /[ \t]*<!-- LV-ETUSIVUN-KUVA -->[\s\S]*?<!-- \/LV-ETUSIVUN-KUVA -->\s*/

const ETU = Object.fromEntries(Object.entries(KIELI).map(([etu, k]) => [k, `/${etu}`]))
const vite = await createServer({ configFile: false, appType: 'custom', logLevel: 'error', server: { middlewareMode: true, hmr: false, watch: null }, optimizeDeps: { noDiscovery: true, include: [] } })
const [{ getVillas }, { getDestinations }, { loadOverlays }, { COPY, loadCopy }] = await Promise.all(
  ['/src/lib/villas.ts', '/src/lib/destinations.ts', '/src/lib/villaI18n.ts', '/src/locales/copy.ts'].map((m) => vite.ssrLoadModule(m)),
)
await Promise.all(['en', ...Object.values(KIELI)].flatMap((k) => [loadCopy(k), loadOverlays(k)]))

const H2 = (s) => `<h2>${esc(s)}</h2>`
const P = (...s) => s.filter(Boolean).map((x) => `<p>${esc(x)}</p>`).join('')
/** Sivun oma teksti samassa järjestyksessä kuin selaimessa. */
function omaTeksti(kieli, polku) {
  const c = COPY[kieli]; const h2 = seoTeksti(kieli)[polku]?.h2 ?? {}
  const huvilat = getVillas(kieli)
  const luettelo = (l) => `<ul>${l.map((v) => `<li><a href="${ETU[kieli] ?? ''}/villas/${v.slug}/">${esc(v.name)}</a>, ${esc(v.destination)}. ${esc(v.tagline)}</li>`).join('')}</ul>`
  if (polku === '/villas') return luettelo(huvilat)
  if (polku === '/suites') return luettelo(huvilat.filter((v) => v.category === 'designer-suite' || v.category === 'glass-roof'))
  if (polku === '/contact') {
    const y = c.contactPage; const k = y.cards
    return H2(k.press.eyebrow) + P('press@laplandvibes.com') + H2(k.deals.eyebrow) + P('sales@laplandvibes.com') + H2(k.general.eyebrow) + P('info@laplandvibes.com')
      + c.inquiryPage.trustStrip.map((t) => H2(t.title) + P(t.body)).join('') + H2(y.operatorEyebrow) + P(`LaPeso Oy. ${y.aboutPre}${y.aboutLabel}${y.aboutPost}`)
  }
  const villa = polku.startsWith('/villas/') && huvilat.find((v) => polku === `/villas/${v.slug}`)
  if (!villa) return ''
  const kohde = getDestinations(kieli).find((d) => d.name === villa.destination)
  const muut = huvilat.filter((v) => v !== villa).sort((a, b) => Number(b.destination === villa.destination) - Number(a.destination === villa.destination)).slice(0, 4)
  return H2(h2.tiedot) + `<ul>${villa.signature.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>`
    + (kohde ? H2(kohde.name) + P(kohde.position, kohde.arrival, kohde.auroraNote) : '')
    + H2(h2.kysy) + P(c.villaDetailPage.inquiryBody) + H2(h2.muut) + luettelo(muut)
}

const sivut = (k) => readdirSync(k, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? sivut(join(k, d.name)) : d.name.endsWith('.html') ? [join(k, d.name)] : []))
let etusivuja = 0; let otsikoita = 0; let taydennetty = 0; const viat = []
for (const f of sivut(DIST)) {
  const osat = relative(DIST, f).split(sep).join('/').replace(/(^|\/)index\.html$/, '').replace(/\.html$/, '').split('/').filter(Boolean)
  const kieli = KIELI[osat[0]] ? KIELI[osat.shift()] : 'en'
  const polku = `/${osat.join('/')}`
  const alku = readFileSync(f, 'utf8')
  let html = alku
  if (polku === '/') { if (KUVA.test(html)) etusivuja++; else viat.push(`${kieli} ${polku}: yläkuvan ennakkolataus puuttuu`) } else html = html.replace(KUVA, '')
  const h1 = seoTeksti(kieli)[polku]?.h1
  if (h1) {
    const uusi = html.replace(/(<div id="lv-prerender"[^>]*><h1[^>]*>)[\s\S]*?(<\/h1>)/, (_, a, b) => `${a}${esc(h1)}${b}`)
    if (!uusi.includes(`>${esc(h1)}</h1>`)) viat.push(`${kieli} ${polku}: H1 puuttuu`)
    else otsikoita++
    html = uusi
  }
  const teksti = omaTeksti(kieli, polku)
  if (teksti) {
    const uusi = html.replace(/(<div id="lv-prerender"[\s\S]*?)(?=<nav )/, (_, a) => a + teksti)
    if (uusi === html) viat.push(`${kieli} ${polku}: oma teksti ei mennyt paikalleen`)
    else taydennetty++
    html = uusi
  }
  if (html !== alku) writeFileSync(f, html)
}
await vite.close()
if (taydennetty !== 12 * 11) viat.push(`omaa tekstiä ${taydennetty} sivulla, pitää olla ${12 * 11}`)
if (etusivuja !== 12) viat.push(`etusivuja ${etusivuja}, pitää olla 12`)
if (viat.length) { console.error(`[viimeistely] ${viat.length} vikaa:\n  ${viat.slice(0, 12).join('\n  ')}`); process.exit(1) }
console.log(`[viimeistely] ennakkolataus ${etusivuja} etusivulla, H1 ${otsikoita} sivulla, oma teksti ${taydennetty} sivulla`)
