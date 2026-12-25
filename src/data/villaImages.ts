/**
 * Hotellin omat kuvat huviloittain (Sembon hotellisivulta, sama sivu johon suomenkielinen varausnappi vie). Kuitit ovat photoCredits.ts:ssä.
 *
 * 🔴 Kuvat on katsottu yksitellen 25.12.2026. Galleriassa oli mukana muiden hotellien kuvia, ja ne on poistettu:
 *   levinIglut 4–6 (Levin kylän hotelleja ja baari), starArctic 5–6 (Holiday Club ja toinen ravintola), arcticTreeHouse 6 (jokirannan
 *   lomakylä) ja 5 (kaappi), apukka 3 (vanha talo), auroraVillage 2–3 (puupino ja vastaanotto), laplandHotelsSaaga 3 ja 5 (aulan tuolit).
 * Ensimmäinen kuva on kortin kuva. Kakslauttasessa se on hirsirakennus, jossa on lasikupuja, koska huone on Kelo-Glass Igloo.
 */
export const VILLA_IMAGES: Record<string, readonly string[]> = {
  apukka: ['/images/villas/apukka-sembo-2.webp', '/images/villas/apukka-sembo-4.webp', '/images/villas/apukka-sembo-5.webp', '/images/villas/apukka-sembo-1.webp'],
  arcticTreeHouse: ['/images/villas/arcticTreeHouse-sembo-1.webp', '/images/villas/arcticTreeHouse-sembo-2.webp', '/images/villas/arcticTreeHouse-sembo-3.webp'],
  auroraVillage: ['/images/villas/auroraVillage-sembo-1.webp', '/images/villas/auroraVillage-sembo-4.webp', '/images/villas/auroraVillage-sembo-5.webp'],
  kakslauttanen: ['/images/villas/kakslauttanen-sembo-4.webp', '/images/villas/kakslauttanen-sembo-2.webp', '/images/villas/kakslauttanen-sembo-3.webp', '/images/villas/kakslauttanen-sembo-5.webp', '/images/villas/kakslauttanen-sembo-1.webp'],
  laplandHotelsSaaga: ['/images/villas/laplandHotelsSaaga-sembo-2.webp', '/images/villas/laplandHotelsSaaga-sembo-4.webp', '/images/villas/laplandHotelsSaaga-sembo-1.webp'],
  levinIglut: ['/images/villas/levinIglut-sembo-1.webp'],
  starArctic: ['/images/villas/starArctic-sembo-1.webp', '/images/villas/starArctic-sembo-4.webp', '/images/villas/starArctic-sembo-2.webp', '/images/villas/starArctic-sembo-3.webp'],
}

export const villaGallery = (key: string | undefined): readonly string[] => (key && VILLA_IMAGES[key]) || []
