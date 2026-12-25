import SharedNewsletterPopup from '../shared/NewsletterPopup'
import { trackNewsletterSignup } from '../lib/analytics'
import { useLang } from '../i18n/useLang'
import { SITE_ID } from '../lib/newsletter'

/**
 * Verkoston yhteinen uutiskirjeikkuna. Tilaus kulkee sivuston oman osoitteen `/api/newsletter` kautta (functions/api/newsletter.ts),
 * joka välittää suostumuksen ja robottiansan kentät sellaisinaan eteenpäin.
 */
export default function NewsletterPopup() {
  return (
    <SharedNewsletterPopup
      lang={useLang()}
      siteId={SITE_ID}
      brandWord="LUXURY"
      endpoint="/api/newsletter"
      onSubscribed={trackNewsletterSignup}
    />
  )
}
