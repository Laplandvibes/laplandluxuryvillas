import Ehdot from '../components/Ehdot'
import InquiryPrivacy from '../components/InquiryPrivacy'
import PrivacyContent from '../shared/Legal/PrivacyContent'
import { useLang } from '../i18n/useLang'

/** Yhteinen seloste ja sen perässä tämän sivuston oma kohta: mitä kyselylomakkeen tiedoille tapahtuu. */
export default function PrivacyPolicy() {
  const lang = useLang()
  return (
    <Ehdot polku="/privacy">
      <PrivacyContent siteName="LaplandLuxuryVillas" lang={lang} />
      <InquiryPrivacy />
    </Ehdot>
  )
}
