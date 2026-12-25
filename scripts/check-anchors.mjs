// Pysäyttää rakennuksen, jos valikon, alavalikon tai sivun sisäinen linkki vie osioon, jota ei ole (Hero 25.12.2026).
// Malli: laplandflights c492b12, jossa yläpalkin "Live-hinnat" osoitti kolme päivää poistettuun osioon.
// Tässä versiossa tarkistetaan myös, että osio on juuri sillä sivulla, jolle linkki vie: tunnuksen pitää löytyä
// sivun omasta tiedostosta tai komponentista, jonka sivu tuo (suoraan tai toisen komponentin kautta). Tällä sivustolla ei ole nyt osiolinkkejä,
// joten nolla linkkiä kelpaa, ja tarkistus on tulevia muutoksia varten.
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { join, dirname, resolve, relative } from 'node:path'

const lue = (k) => readdirSync(k, { withFileTypes: true }).flatMap((d) => (d.isDirectory() ? lue(join(k, d.name)) : /\.tsx?$/.test(d.name) && !/\.test\./.test(d.name) ? [resolve(k, d.name)] : []))
// Kommentit pois, jotta kommentissa mainittu linkki tai tunnus ei vaikuta tulokseen.
const siisti = (s) => s.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/(^|[\s;{(,])\/\/[^\n]*/g, '$1')
const T = new Map(lue('src').map((f) => [f, siisti(readFileSync(f, 'utf8'))]))
const nimi = (f) => relative('.', f).replace(/\\/g, '/')

const kohde = (mista, polku) => ['', '.tsx', '.ts', '/index.tsx', '/index.ts'].map((p) => resolve(dirname(mista), polku + p)).find((p) => T.has(p) && existsSync(p))
// Tuonti lasketaan vain, kun tuotu osa todella näytetään (<Nimi …>). Pelkkä apufunktio samasta tiedostosta ei tuo osiota sivulle.
const tuodut = new Map([...T].map(([f, s]) => {
  const n = [...s.matchAll(/import\(\s*['"](\.[^'"]+)['"]\s*\)|export\s+[^;'"]*?\sfrom\s*['"](\.[^'"]+)['"]/g)].map((m) => m[1] ?? m[2])
  for (const m of s.matchAll(/import\s+(?!type\b)([^;'"]+?)\s+from\s*['"](\.[^'"]+)['"]/g)) {
    const nimet = m[1].replace(/[{}]/g, ',').split(',').map((x) => x.trim().split(/\s+as\s+/).pop()).filter((x) => /^[A-Z]\w*$/.test(x))
    if (nimet.some((x) => new RegExp(`<${x}[\\s/>.]`).test(s))) n.push(m[2])
  }
  return [f, n.map((p) => kohde(f, p)).filter(Boolean)]
}))
const ulottuu = (alku) => { const n = new Set(); const p = [alku]; while (p.length) { const f = p.pop(); if (n.has(f)) continue; n.add(f); p.push(...tuodut.get(f)) } return n }

// Reitit: osoite → sivun tiedosto. Kielietuliitteet eivät vaikuta, koska jokainen kieli käyttää samaa sivua.
const app = resolve('src/App.tsx')
const sivut = new Map([...T.get(app).matchAll(/const (\w+) = lazy\(\(\) => import\(['"](\.[^'"]+)['"]\)\)/g)].map((m) => [m[1], kohde(app, m[2])]))
const reitit = new Map([...T.get(app).matchAll(/localized\('(\/[^']*)', <(\w+)/g)].filter((m) => sivut.has(m[2])).map((m) => [m[1].replace(/\/$/, '') || '/', sivut.get(m[2])]))
if (reitit.size < 10) { console.error(`check-anchors: App.tsx:stä löytyi vain ${reitit.size} reittiä, tarkistus ei tunnista reittejä`); process.exit(1) }
const ulottuma = new Map([...new Set(reitit.values())].map((f) => [f, ulottuu(f)]))

const onTunnus = (s, id, alku) => (alku ? s.includes('id={`' + id) : new RegExp(`\\bid=(?:"${id}"|'${id}'|\\{["'\`]${id}["'\`]\\})`).test(s))
const loytyy = (sivu, id, alku) => [...ulottuma.get(sivu)].some((f) => onTunnus(T.get(f), id, alku))

const viat = []; let linkkeja = 0
for (const [f, s] of T) {
  const linkit = [
    ...[...s.matchAll(/(?:to|href)=\{?["'`](\/[^"'`#$]*)?#([a-z][\w-]*)(\$\{)?[^"'`]*["'`]/gi)].map((m) => [m[1], m[2], m[3]]),
    ...[...s.matchAll(/["'`](\/[^"'`#$\s]*)#([a-z][\w-]*)["'`]/gi)].map((m) => [m[1], m[2]]),
    ...[...s.matchAll(/tp\(["'`](\/[^"'`]*)["'`]\)\s*\+\s*["'`]#([a-z][\w-]*)["'`]/gi)].map((m) => [m[1], m[2]]),
  ]
  for (const [polku, id, alku] of linkit) {
    linkkeja++
    const teksti = `${polku ?? ''}#${id}${alku ? '…' : ''}`
    if (polku) {
      const sivu = reitit.get(polku.replace(/\/$/, '') || '/')
      if (!sivu) viat.push(`${nimi(f)}: ${teksti} (sivua ei ole App.tsx:ssä)`)
      else if (!loytyy(sivu, id, alku)) viat.push(`${nimi(f)}: ${teksti} (osiota ei ole sivulla ${nimi(sivu)})`)
      continue
    }
    // Pelkkä #osio: tunnuksen pitää olla jokaisella sivulla, joka näyttää linkin.
    for (const [sivu, osat] of ulottuma) if (osat.has(f) && !loytyy(sivu, id, alku)) viat.push(`${nimi(f)}: ${teksti} (osiota ei ole sivulla ${nimi(sivu)})`)
  }
}
if (viat.length) { console.error('check-anchors: linkki vie osioon, jota ei ole:\n  ' + [...new Set(viat)].join('\n  ')); process.exit(1) }
console.log(`check-anchors: ${linkkeja} osiolinkkiä kunnossa, ${reitit.size} reittiä`)
