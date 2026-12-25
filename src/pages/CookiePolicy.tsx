import Ehdot from '../components/Ehdot'
import CookieContent from '../shared/Legal/CookieContent'
import { useLang } from '../i18n/useLang'

export default function CookiePolicy() {
  return <Ehdot polku="/cookie-policy"><CookieContent siteId="laplandluxuryvillas" siteName="LaplandLuxuryVillas" lang={useLang()} /></Ehdot>
}
