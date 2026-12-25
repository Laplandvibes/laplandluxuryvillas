/**
 * src/locales/seo/<kieli>.json -> scripts/prerender-meta.json niille sivuille, jotka _prerender_routes.mjs kirjoittaa.
 * Aja ennen sitä (package.json, build). Uutisten rivit kirjoittaa news-prerender.mjs. Puuttuva sivu, kieli tai kenttä kaataa rakennuksen,
 * samoin huvilan ja kohteen puuttuva väliotsikko.
 */
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

const lue = (p) => JSON.parse(readFileSync(resolve(p), 'utf-8'))
const KIELET = ['en', 'fi', 'de', 'ja', 'es', 'pt-BR', 'zh-CN', 'ko', 'fr', 'it', 'nl', 'sv']
const seo = Object.fromEntries(KIELET.map((k) => [k, lue(`src/locales/seo/${k}.json`)]))
const meta = lue('scripts/prerender-meta.json')
const virheet = []
let sivuja = 0
for (const { path } of lue('scripts/routes.json')) {
  if (path === '/news' || path.startsWith('/news/')) continue
  meta[path] = Object.fromEntries(KIELET.map((k) => {
    const t = seo[k][path]
    const h2 = path.startsWith('/villas/') ? ['tiedot', 'kysy', 'muut'] : path.startsWith('/destinations/') ? ['sijainti', 'valo', 'huvilat', 'retket', 'kysy'] : []
    if (!t?.title || !t.description || !t.h1 || h2.some((x) => !t.h2?.[x])) virheet.push(`${k} ${path}`)
    return [k, { title: t?.title, description: t?.description }]
  }))
  sivuja++
}
if (virheet.length) {
  console.error(`[seo-meta] teksti puuttuu: ${virheet.join(', ')}`)
  process.exit(1)
}
writeFileSync(resolve('scripts/prerender-meta.json'), `${JSON.stringify(Object.fromEntries(Object.keys(meta).sort().map((k) => [k, meta[k]])), null, 2)}\n`, 'utf-8')
console.log(`[seo-meta] ${sivuja} sivua × ${KIELET.length} kieltä`)
