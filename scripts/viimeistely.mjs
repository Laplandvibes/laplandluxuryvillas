/**
 * Valmiiden sivujen viimeistely esirenderöinnin jälkeen (package.json, build).
 *   1. Etusivun yläkuvan ennakkolataus jää vain etusivuille. index.html on kaikkien sivujen kuori, joten muuten jokainen sivu lataisi sen turhaan.
 *   2. Esirenderöity H1 on sama kuin selaimessa (src/locales/seo/<kieli>.json). Esirenderöijä kirjoittaa siihen title-tekstin.
 */
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

const DIST = join(process.cwd(), 'dist')
const KIELI = { fi: 'fi', de: 'de', ja: 'ja', es: 'es', br: 'pt-BR', cn: 'zh-CN', kr: 'ko', fr: 'fr', it: 'it', nl: 'nl', sv: 'sv' }
const seo = {}
const seoTeksti = (kieli) => (seo[kieli] ??= JSON.parse(readFileSync(`src/locales/seo/${kieli}.json`, 'utf8')))
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const KUVA = /[ \t]*<!-- LV-ETUSIVUN-KUVA -->[\s\S]*?<!-- \/LV-ETUSIVUN-KUVA -->\s*/

const sivut = (k) => readdirSync(k, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? sivut(join(k, d.name)) : d.name.endsWith('.html') ? [join(k, d.name)] : []))
let etusivuja = 0; let otsikoita = 0; const viat = []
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
  if (html !== alku) writeFileSync(f, html)
}
if (etusivuja !== 12) viat.push(`etusivuja ${etusivuja}, pitää olla 12`)
if (viat.length) { console.error(`[viimeistely] ${viat.length} vikaa:\n  ${viat.slice(0, 12).join('\n  ')}`); process.exit(1) }
console.log(`[viimeistely] ennakkolataus ${etusivuja} etusivulla, H1 ${otsikoita} sivulla`)
