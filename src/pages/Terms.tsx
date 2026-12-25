import Ehdot from '../components/Ehdot'
import TermsContent from '../shared/Legal/TermsContent'
import { useLang } from '../i18n/useLang'

export default function Terms() {
  return <Ehdot polku="/terms"><TermsContent siteName="LaplandLuxuryVillas" lang={useLang()} /></Ehdot>
}
