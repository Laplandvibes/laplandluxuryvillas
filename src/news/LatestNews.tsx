import { use } from 'react'
import { Link } from 'react-router-dom'
import { useLang, useLocalePath } from '../i18n/useLang'
import { Nuoli, OsionOtsikko } from '../components/evOsat'
import { ARTICLES, loadAllTexts, loadUi } from './registry'
import NewsCard from './NewsCard'
import { SITE } from './site'

/**
 * Etusivun nosto: kaksi uusinta uutista ja nappi osioon. Ladataan laiskasti (pages/Home.tsx, Suspense varatulla korkeudella), joten
 * etusivun nippu ei kanna uutisosion koodia eikä tekstejä.
 */
export default function LatestNews() {
  const lang = useLang()
  const to = useLocalePath()
  const ui = use(loadUi(lang))
  const texts = use(loadAllTexts(lang))
  return (
    <div className="nw" id="news">
      <OsionOtsikko otsikko={ui.ui.latest}>
        <Link to={to(SITE.path)} className="ev-nappi ev-nappi--toinen" data-umami-event="news_open" data-umami-event-surface="home_all">{ui.ui.allNews}<Nuoli /></Link>
      </OsionOtsikko>
      <div className="nw-grid nw-grid-2">
        {ARTICLES.slice(0, 2).map((a) => <NewsCard key={a.slug} meta={a} text={texts[a.slug]} ui={ui} surface="home" level={3} />)}
      </div>
    </div>
  )
}
