import type { Villa } from './villas';
import type { Destination } from './destinations';
import type { Experience } from './experiences';

type VillaOv = Partial<Pick<Villa, 'tagline' | 'copy' | 'signature'>>;
type DestOv = Partial<Pick<Destination, 'position' | 'copy' | 'highlights' | 'arrival' | 'auroraNote'>>;
type ExpOv = Partial<Pick<Experience, 'hook' | 'copy' | 'available'>>;

const overlay: { villas: Record<string, VillaOv>; destinations: Record<string, DestOv>; experiences: Record<string, ExpOv> } = {
  villas: {
    'kakslauttanen-glass-igloo-suite': {
      tagline: 'Kelohirsinen mökki, jonka makuuhuoneessa on lasikatto. Omassa mökissä on myös sauna ja takka.',
      copy: [
        'Kelo-Glass Igloo on puoliksi hirsimökki ja puoliksi lasi-iglu. Makuuhuoneessa katsot taivaalle lasikaton läpi, ja hirsiosassa on takka, oma sauna ja pieni keittiö. Mökkiin mahtuu enintään kuusi vierasta.',
        'Kakslauttanen on Saariselän eteläpuolella, ja lähin lentoasema on Ivalo. Alueella on ravintola ja savusauna. Autolla tuleva pysäköi maksutta. Kysy lentokenttäkuljetuksen hinta ennen varaamista.',
      ],
      signature: [
        'Lasikatto makuuhuoneen päällä',
        'Oma sauna mökissä',
        'Takka ja pieni keittiö',
        'Tilaa enintään kuudelle',
        'Seinät kelohirttä',
        'Maksuton pysäköinti',
      ],
    },
    'arctic-treehouse-suite': {
      tagline: 'Tilava sviitti metsässä Rovaniemellä. Mukana on oma sauna ja lasitettu terassi, jossa on takka.',
      copy: [
        'ArcticScene Executive Suitessa on erillinen makuuhuone ja olohuone. Sängyn leveys on 180 senttiä, ja lisävuoteille mahtuu kolme. Saunasta on näkymä metsään, ja lasitetulla terassilla voi istua takan ääressä.',
        'Joulupukin Pajakylään pääsee kävellen. Aamiainen Rakas-ravintolassa kuuluu hintaan, ja saat lainata ulkoiluvarusteita. Huoneen saa kello 16, ja se luovutetaan kello 11.',
      ],
      signature: [
        'Erillinen makuuhuone ja olohuone',
        'Oma sauna ja kylpyamme',
        'Lasitettu terassi, jossa on takka',
        'Lisävuoteet kolmelle',
        'Aamiainen Rakas-ravintolassa kuuluu hintaan',
        'Joulupukin Pajakylä kävelymatkan päässä',
      ],
    },
    'aurora-village-glass-cabin': {
      tagline: 'Lasikattoinen mökki Ivalossa, noin 15 minuutin ajomatkan päässä lentoasemalta.',
      copy: [
        'Mökin koko on 28 neliötä. Se on mitoitettu kahdelle, mutta sinne mahtuu enintään neljä. Lasikatto lämpenee, joten lumi ei jää sen päälle. Omassa kylpyhuoneessa on suihku, ja ikkunoissa on pimennysverhot.',
        'Aamiainen kuuluu hintaan ympäri vuoden. Kolmen ruokalajin illallinen sisältyy 1.9.–10.4. Joulukuusta maaliskuuhun ikäraja on 12 vuotta. Saat revontulista ilmoituksen sovellukseen.',
      ],
      signature: [
        'Sänky lämmitettävän lasikaton alla',
        '28 neliötä, enintään neljä vierasta',
        'Oma kylpyhuone ja suihku',
        'Pimennysverhot',
        'Aamiainen ympäri vuoden',
        'Saunat, poreallas ja lumikengät vieraiden käytössä',
      ],
    },
    'levin-iglut-golden-crown': {
      tagline: 'Lasi-iglut Utsuvaaran rinteellä, kymmenen kilometrin päässä Levin kylästä.',
      copy: [
        'Lasi-igluja on 27, ja ne ovat 340 metrin korkeudella. Osasta näkee laaksoon ja osasta metsään. Suite Igloo on 53 neliötä, ja sen terassilla on oma poreallas. Siihen mahtuu kaksi aikuista ja kaksi lasta.',
        'Rinteisiin ja kylän ravintoloihin tarvitset auton tai kyydin. Aamiainen kuuluu hintaan, ja paikan oma ravintola on Utsu. Iglut ovat auki elokuun lopulta huhtikuun alkuun.',
      ],
      signature: [
        'Näkymä laaksoon tai metsään',
        'Kymmenen kilometriä Levin kylään',
        'Oma ravintola Utsu',
        'Suite Igloossa poreallas terassilla',
        'Aamiainen kuuluu hintaan',
        'Auki elokuun lopulta huhtikuun alkuun',
      ],
    },
    'wilderness-hotel-nellim-aurora-bubble': {
      tagline: 'Lasikattoinen mökki Nellimin kylässä Inarijärven lähellä.',
      copy: [
        'Aurora Cabinissa sänky on lasikaton alla, ja katto avautuu pohjoiseen. Lämmitys pitää lasin puhtaana lumesta. Mökissä on parisänky, vuodesohva ja oma kylpyhuone suihkulla.',
        'Talvikausi alkaa marraskuun lopussa ja päättyy huhtikuun alussa. Hotelli järjestää retkiä, ja mukaan pääsevät lapset neljän vuoden iästä. Autolla tuleva pysäköi maksutta.',
      ],
      signature: [
        'Lasikatto suoraan sängyn yllä',
        'Katto avautuu pohjoiseen',
        'Parisänky ja vuodesohva',
        'Oma kylpyhuone ja suihku',
        'Retket lähtevät hotellilta',
        'Maksuton pysäköinti',
      ],
    },
    'star-arctic-suite': {
      tagline: 'Kaksikerroksinen sviitti Kaunispään tunturilla Saariselällä. Sänky on parvella ison ikkunan vieressä.',
      copy: [
        'Scenic View Suite on 30 neliötä. Parvella on sänky ja ikkuna pohjoiseen, alakerrassa vuodesohva ja ikkuna etelään. Sviittiin mahtuu kaksi aikuista ja kaksi enintään 11-vuotiasta lasta. Portaat parvelle ovat jyrkät.',
        'Jos haluat oman saunan, katso hotellin Sauna Suite tai Aurora Sauna Suite. Husky- ja poroajelut lähtevät hotellin Wilderness Centeristä, jonne ajaa noin 15 minuuttia.',
      ],
      signature: [
        'Parven ikkuna avautuu pohjoiseen',
        'Oma parveke',
        '30 neliötä kahdessa kerroksessa',
        'Kaksi aikuista ja kaksi lasta',
        'Alakerran ikkuna etelään',
        'Jyrkät portaat parvelle',
      ],
    },
    'lapland-hotels-saaga-apartment': {
      tagline: 'Oma huoneisto Ylläsjärvellä, 300 metrin päässä gondolihissistä.',
      copy: [
        'Lapland Hotels Saaga vuokraa huoneistoja yhdestä kahdeksaan hengelle. Ne ovat hotellin pihapiirissä tai noin 300 metrin päässä. Huoneistoissa on oma sauna, ja Ylläksen etelärinteet ovat vieressä.',
        'Aamiainen, liinavaatteet ja loppusiivous kuuluvat hintaan. Hotellin kylpylästä maksat erikseen. Alkukesällä ja loppusyksyllä vuokrataan vain huoneistoja, ja silloin kylpylä ja ravintolat ovat kiinni.',
      ],
      signature: [
        'Gondolihissi 300 metrin päässä',
        'Huoneistoja 1–8 hengelle',
        'Oma sauna',
        'Hotellin kylpylä lisämaksusta',
        'Hiihtobussi pysähtyy hotellilla',
        'Kolme ravintolaa hotellissa',
      ],
    },
    'apukka-resort-aurora-cabin': {
      tagline: 'Lasi-iglu Apukka Resortissa Rovaniemellä. Omassa iglussa on kylpyhuone ja lämmitettävä lasikatto.',
      copy: [
        'Aurora Cabin on 24 neliön lasi-iglu. Siinä on kaksi erillistä sänkyä, jotka voi laittaa yhteen, ja vuodesohva. Enintään neljä mahtuu nukkumaan. Isommalle perheelle on Family-malli kuudelle.',
        'Huskyt ja porot ovat samalla alueella, joten retkille pääsee ilman autoa. Järven rannalla on saunoja, joita voi varata syyskuun alusta huhtikuun alkuun. Syömässä voit käydä alueen ravintoloissa.',
      ],
      signature: [
        'Lämmitettävä lasikatto',
        '24 neliötä, enintään neljä vierasta',
        'Oma kylpyhuone',
        'Verhot koko iglussa',
        'Huskyt ja porot samalla alueella',
        'Rantasauna varattavissa syksystä kevääseen',
      ],
    },
  },
  destinations: {
    'saariselka': {
      position: 'Pieni tunturikylä Urho Kekkosen kansallispuiston vieressä. Lentoasema on Ivalossa.',
      copy: [
        'Saariselältä pääset kävellen tai hiihtäen suoraan Urho Kekkosen kansallispuistoon. Lasikattoisia majoituksia on useita. Star Arctic Hotel on Kaunispään tunturilla ja Kakslauttanen kylän eteläpuolella.',
        'Kylä on pieni, ja sen palvelut löytyvät kävellen. Ivalon lentoasemalle on 25 kilometriä, noin puoli tuntia autolla. Jos majoitut kylän ulkopuolella, varaa kuljetus tai vuokraa auto.',
      ],
      highlights: [
        'Kakslauttasen lasikattoiset kelohirsimökit',
        'Star Arctic Hotel Kaunispään tunturilla',
        'Urho Kekkosen kansallispuisto alkaa kylän laidalta',
        'Ivalon lentoasema puolen tunnin ajomatkan päässä',
      ],
      arrival: 'Ivalon lentoasema (IVL) on 25 kilometrin päässä. Ajo kestää noin puoli tuntia.',
      auroraNote: 'Sodankylän korkeudella revontulia näkyy keskimäärin joka toinen pimeä ja selkeä yö. Tunturin laelta näkee kauas pohjoiseen. Kävele pois kylän valoista, niin näet enemmän.',
    },
    'inari': {
      position: 'Pohjoisin kohteemme. Täällä ovat Inarijärvi, saamelaiskulttuuri ja pimeä talvitaivas.',
      copy: [
        'Inarin kylä on Inarijärven rannalla. Järvessä on yli 3 000 saarta. Inari on myös saamelaisen kulttuurin keskus Suomessa, ja siitä saat hyvän käsityksen Siidan museossa.',
        'Listamme majoitukset ovat kylän ulkopuolella. Aurora Village on Ivalossa ja Wilderness Hotel Nellim Nellimin kylässä. Matkat ovat pitkiä, joten auto tai valmiiksi varattu kuljetus on tarpeen.',
      ],
      highlights: [
        'Aurora Villagen lasikattoiset mökit Ivalossa',
        'Wilderness Hotel Nellim Nellimin kylässä',
        'Saamelaismuseo Siida ja sen ulkomuseo',
        'Inarijärvi, yli 3 000 saarta ja kesän risteilyt',
      ],
      arrival: 'Ivalon lentoasema (IVL) on 50 kilometrin päässä Inarin kylästä. Ajo kestää noin 45 minuuttia.',
      auroraNote: 'Mitä pohjoisemmas menet, sitä useammin revontulia näkyy. Inarissa ollaan Sodankylän ja Utsjoen välissä. Järven jäällä näet laajan taivaan ilman puita, mutta kysy ensin, kestääkö jää.',
    },
    'rovaniemi': {
      position: 'Lapin pääkaupunki, jonne on helppo lentää. Sviittejä ja lasi-igluja metsässä kaupungin ulkopuolella.',
      copy: [
        'Rovaniemelle lennetään Helsingistä joka päivä ja monesta Euroopan kaupungista suoraan. Lentoasema on noin kymmenen kilometriä keskustasta. Taksilla tai autolla matka kestää 10–15 minuuttia.',
        'Arctic TreeHouse Hotel on kävelymatkan päässä Joulupukin Pajakylästä. Apukka Resortissa huskyt ja porot ovat samalla alueella. Rovaniemi sopii hyvin perheelle ja lyhyelle matkalle.',
      ],
      highlights: [
        'Arctic TreeHouse Hotel Joulupukin Pajakylän lähellä',
        'Apukka Resortin lasi-iglut',
        'Lentoasema 10–15 minuutin päässä keskustasta',
      ],
      arrival: 'Rovaniemen lentoasema (RVN) on noin kymmenen kilometrin päässä keskustasta. Ajo kestää 10–15 minuuttia.',
      auroraNote: 'Rovaniemi on kohteistamme eteläisin, joten revontulia näkyy täällä harvemmin kuin Inarissa. Kaupungin valot häiritsevät myös. Valitse majoitus metsästä tai lähde illalla opastetulle retkelle.',
    },
    'levi': {
      position: 'Hiihtokeskus, jossa rinteet, ravintolat ja hotellit ovat samassa kylässä. Lasi-iglut ovat kylän ulkopuolella.',
      copy: [
        'Levillä voit jättää auton parkkiin, sillä rinteet, kaupat ja ravintolat ovat kävelymatkan päässä toisistaan. Hiihtokausi alkaa lokakuussa ja kestää toukokuun alkuun. Latuja on noin 230 kilometriä.',
        'Listallamme on Levin Iglut, joka on kymmenen kilometrin päässä kylästä Utsuvaaran rinteellä. Se on hyvä valinta, jos haluat rauhaa ja pimeän taivaan. Jos haluat hiihtää ovelta, valitse majoitus kylästä.',
      ],
      highlights: [
        'Levin Iglut Utsuvaaran rinteellä',
        'Rinteet kylän vieressä',
        'Noin 230 kilometriä latuja, joista 28 on valaistu',
        'Kittilän lentoasema 15 kilometrin päässä',
      ],
      arrival: 'Kittilän lentoasema (KTT) on 15 kilometrin päässä. Ajo kestää noin 20 minuuttia.',
      auroraNote: 'Kylän ja rinteiden valot häiritsevät revontulien katselua. Lähde illalla muutaman kilometrin päähän kylästä tai valitse majoitus sen ulkopuolelta. Sodankylän korkeudella revontulia näkyy keskimäärin joka toinen pimeä ja selkeä yö.',
    },
    'yllas': {
      position: 'Kaksi pientä kylää tunturin eri puolilla ja Pallas-Yllästunturin kansallispuisto vieressä.',
      copy: [
        'Ylläksellä on yli 60 rinnettä. Pisimmät ovat yli kolme kilometriä, ja ne ovat Ylläksen mukaan Suomen pisimmät. Äkäslompolo on tunturin toisella puolella ja Ylläsjärvi toisella, joten valitse kylä ennen majoitusta.',
        'Latuja on noin 300 kilometriä, ja yli 30 kilometriä niistä on valaistu. Listamme huoneisto on Ylläsjärvellä, lähellä gondolihissiä. Se sopii, jos haluat laittaa ruokaa itse ja päästä nopeasti rinteeseen.',
      ],
      highlights: [
        'Pallas-Yllästunturin kansallispuisto tunturin vieressä',
        'Äkäslompolo ja Ylläsjärvi, kylät tunturin eri puolilla',
        'Yli 60 rinnettä, pisimmät yli kolme kilometriä',
        'Noin 300 kilometriä latuja, joista yli 30 on valaistu',
      ],
      arrival: 'Kittilän lentoasemalta (KTT) on Ylläsjärvelle 35 kilometriä ja Äkäslompoloon 50 kilometriä. Ajo Äkäslompoloon kestää noin 50 minuuttia.',
      auroraNote: 'Kylät ovat pieniä, joten pimeää löytyy läheltä. Kävele ladun varteen tai järven rantaan, kun taivas on selkeä. Sodankylän korkeudella revontulia näkyy keskimäärin joka toinen pimeä ja selkeä yö.',
    },
  },
  experiences: {
  },
};

export default overlay;
