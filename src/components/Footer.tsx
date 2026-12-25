import JobNetworkBanner from '../shared/JobNetworkBanner'
import SharedFooter from '../shared/Footer'
import { useLang, useLocalePath } from '../i18n/useLang'
import { COPY } from '../locales/copy'

/** Verkoston yhteinen alaosa. Sivusto antaa vain omat linkkinsä ja yhden lauseen tietojen lähteestä, muu teksti tulee yhteisestä osasta. */
export default function Footer() {
  const lang = useLang()
  const to = useLocalePath()
  const c = COPY[lang]
  return (
    <>
      {/* Maksetun Network-tason ilmoitus. Ei näytä mitään ennen kuin ilmoitus on ostettu tälle sivustolle. */}
      <JobNetworkBanner siteId="laplandluxuryvillas" />
      <SharedFooter
        pillarLinks={c.footerPillars.map((p) => ({ name: p.name, href: to(p.href) }))}
        editorialNote={c.footerNote}
        extraLegalLinks={[
          { to: to('/about'), label: c.nav.about },
          { to: to('/contact'), label: c.contactPage.eyebrow },
        ]}
      />
    </>
  )
}
