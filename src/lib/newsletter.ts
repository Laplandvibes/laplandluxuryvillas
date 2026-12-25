/**
 * Uutiskirjeen yhteinen päätepiste. Verkoston kaikki tilaukset menevät samaan Supabasen funktioon (`send-welcome-email`), joka lähettää
 * vahvistuslinkin: tilaus alkaa vasta, kun lukija painaa sitä. Avain on julkinen selainavain, ei salaisuus, ja sama kuin tiedostossa
 * functions/api/newsletter.ts. Vaihto uuteen julkiseen avaimeen: Shared/verkosto-kuntoon/UUSI-eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9vZ2lvYXhtZm5xY2J2amJjb2RoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ4NjMyNDIsImV4cCI6MjA5MDQzOTI0Mn0.eTfgsux0zV3_gPyFRUcE8M_-DuDpU2xE9gehQM9pz54.md.
 */
export const SUPABASE_URL = 'https://oogioaxmfnqcbvjbcodh.supabase.co'

export const SUPABASE_PUBLISHABLE_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9vZ2lvYXhtZm5xY2J2amJjb2RoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQ4NjMyNDIsImV4cCI6MjA5MDQzOTI0Mn0.eTfgsux0zV3_gPyFRUcE8M_-DuDpU2xE9gehQM9pz54'

/** `site`-kenttä ja source-tunnusten etuliite. Sama uutiskirjekortissa ja ponnahdusikkunassa, jotta tilausluvut jatkuvat. */
export const SITE_ID = 'laplandluxuryvillas'
