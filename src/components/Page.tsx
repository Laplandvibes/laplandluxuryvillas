import type { ReactNode } from 'react'

/** Sivun runko: tumma pohja ja yhteiset mitat (villat.css .lx). Yläpalkki ja alaosa ovat sen ulkopuolella. */
export default function Page({ children }: { children: ReactNode }) {
  return <main className="lx">{children}</main>
}
