import Page from '../components/Page'
import SharedNotFound from '../shared/NotFound'
import { useLang, useLocalePath } from '../i18n/useLang'
import { COPY } from '../locales/copy'

/** Verkoston yhteinen 404. Otsikko ja noindex tulevat siitä itsestään. */
export default function NotFound() {
  const lang = useLang()
  const to = useLocalePath()
  const c = COPY[lang].nav
  return (
    <Page>
      <SharedNotFound
        landmark={false}
        className="lx-404"
        lang={lang}
        siteName="LaplandLuxuryVillas"
        homeHref={to('/')}
        links={[
          { href: to('/villas'), label: c.villas },
          { href: to('/destinations'), label: c.destinations },
          { href: to('/experiences'), label: c.experiences },
        ]}
      />
    </Page>
  )
}
