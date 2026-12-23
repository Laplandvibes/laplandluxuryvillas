import type { Evasteasetukset } from './shared/evasteet/asetukset';

/** Sivuston laplandluxuryvillas.com evästeasetukset. Kaikki muu evästelipusta on verkoston yhteistä (src/shared/evasteet). */
export const EVASTEET: Evasteasetukset = {
  avain: 'laplandluxuryvillas_cookie_consent',
  ryhmat: [{ tunnus: 'analytics' }, { tunnus: 'marketing' }],
  kaytanto: '/cookie-policy',
  domain: 'laplandluxuryvillas.com',
  palvelut: {
    googleAnalytics: 'G-VP04CYVNHZ',
    getYourGuide: 'VRMKD7N',
  },
};
