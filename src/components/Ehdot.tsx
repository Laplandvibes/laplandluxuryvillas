import type { ReactNode } from 'react'
import SEO from './SEO'
import Page from './Page'

/** Lakisivujen kehys. Tekstit tulevat verkoston yhteisistä osista (src/shared/Legal), ja leveys ja kortti ovat samat kuin muilla sivuilla. */
export default function Ehdot({ polku, children }: { polku: string; children: ReactNode }) {
  return (
    <Page>
      <SEO canonicalPath={polku} />
      <div className="lx-ehdot">
        <div className="ev-sisus"><div className="lx-ehdot-kortti">{children}</div></div>
      </div>
    </Page>
  )
}
