import type { Villa } from './villas';
import type { Destination } from './destinations';
import type { Experience } from './experiences';

type VillaOv = Partial<Pick<Villa, 'tagline' | 'copy' | 'signature'>>;
type DestOv = Partial<Pick<Destination, 'position' | 'copy' | 'highlights' | 'arrival' | 'auroraNote'>>;
type ExpOv = Partial<Pick<Experience, 'hook' | 'copy' | 'available'>>;

const overlay: { villas: Record<string, VillaOv>; destinations: Record<string, DestOv>; experiences: Record<string, ExpOv> } = {
  villas: {
    'kakslauttanen-glass-igloo-suite': {
      tagline: 'Een hut van kelo-dennenhout met een glazen dak boven de slaapkamer. De hut heeft ook een eigen sauna en een open haard.',
      copy: [
        'De Kelo-Glass Igloo is half blokhut en half glazen iglo. In de slaapkamer kijkt u door het glazen dak naar de hemel. In het blokhutdeel zijn een open haard, een eigen sauna en een kleine keuken. Er is plaats voor maximaal zes gasten.',
        'Kakslauttanen ligt ten zuiden van Saariselkä, en de dichtstbijzijnde luchthaven is Ivalo. Op het terrein zijn een restaurant en een rooksauna. Parkeren is gratis. Vraag voor het boeken wat de luchthaventransfer kost.',
      ],
      signature: [
        'Glazen dak boven de slaapkamer',
        'Eigen sauna in de hut',
        'Open haard en kleine keuken',
        'Plaats voor maximaal zes gasten',
        'Wanden van kelo-dennenhout',
        'Gratis parkeren',
      ],
    },
    'arctic-treehouse-suite': {
      tagline: 'Een ruime suite in het bos in Rovaniemi. De suite heeft een eigen sauna en een beglaasd terras met open haard.',
      copy: [
        'De ArcticScene Executive Suite heeft een aparte slaapkamer en woonkamer. Het bed is 180 cm breed, en met extra bedden is er plaats voor drie personen meer. De sauna kijkt uit op het bos, en op het beglaasde terras kunt u bij de open haard zitten.',
        'U kunt naar het Kerstmandorp lopen. Het ontbijt in restaurant Rakas is inbegrepen, en u kunt spullen voor buiten lenen. Inchecken kan om 16 uur, uitchecken om 11 uur.',
      ],
      signature: [
        'Aparte slaapkamer en woonkamer',
        'Eigen sauna en bad',
        'Beglaasd terras met open haard',
        'Extra bedden voor drie',
        'Ontbijt in restaurant Rakas inbegrepen',
        'Kerstmandorp op loopafstand',
      ],
    },
    'aurora-village-glass-cabin': {
      tagline: 'Een cabin met glazen dak in Ivalo, ongeveer 15 minuten rijden van de luchthaven.',
      copy: [
        'De cabin is 28 vierkante meter. Hij is bedoeld voor twee, maar er kunnen maximaal vier personen in. Het glazen dak wordt verwarmd, dus er blijft geen sneeuw op liggen. Er is een eigen badkamer met douche en er zijn verduisteringsgordijnen.',
        'Het ontbijt is het hele jaar inbegrepen. Van 1 september tot 10 april is ook een driegangendiner inbegrepen. Van december tot maart is de minimumleeftijd 12 jaar. Een app laat weten wanneer het noorderlicht te zien is.',
      ],
      signature: [
        'Bed onder een verwarmd glazen dak',
        '28 vierkante meter, maximaal vier gasten',
        'Eigen badkamer met douche',
        'Verduisteringsgordijnen',
        'Het hele jaar ontbijt',
        'Sauna’s, bubbelbad en sneeuwschoenen voor gasten',
      ],
    },
    'levin-iglut-golden-crown': {
      tagline: 'Glazen iglo’s op de helling van Utsuvaara, tien kilometer van het dorp Levi.',
      copy: [
        'Er zijn 27 glazen iglo’s op 340 meter hoogte. Sommige kijken uit over het dal en andere op het bos. Een Suite Igloo is 53 vierkante meter en heeft een eigen jacuzzi op het terras. Er is plaats voor twee volwassenen en twee kinderen.',
        'Voor de pistes en de restaurants in het dorp hebt u een auto of een lift nodig. Het ontbijt is inbegrepen, en het eigen restaurant heet Utsu. De iglo’s zijn open van eind augustus tot begin april.',
      ],
      signature: [
        'Uitzicht op het dal of het bos',
        'Tien kilometer naar het dorp Levi',
        'Eigen restaurant Utsu',
        'Jacuzzi op het terras van de Suite Igloo',
        'Ontbijt inbegrepen',
        'Open van eind augustus tot begin april',
      ],
    },
    'wilderness-hotel-nellim-aurora-bubble': {
      tagline: 'Een cabin met glazen dak in het dorp Nellim, bij het Inarimeer.',
      copy: [
        'In de Aurora Cabin staat het bed onder een glazen dak dat uitkijkt op het noorden. Verwarming houdt het glas sneeuwvrij. Er zijn een tweepersoonsbed, een slaapbank en een eigen badkamer met douche.',
        'Het winterseizoen loopt van eind november tot begin april. Het hotel regelt excursies, waaraan kinderen vanaf vier jaar kunnen meedoen. Parkeren is gratis.',
      ],
      signature: [
        'Glazen dak recht boven het bed',
        'Het dak kijkt uit op het noorden',
        'Tweepersoonsbed en slaapbank',
        'Eigen badkamer met douche',
        'Excursies via het hotel',
        'Gratis parkeren',
      ],
    },
    'star-arctic-suite': {
      tagline: 'Een suite met twee verdiepingen op de fjäll Kaunispää in Saariselkä. Het bed staat op de vide, naast een groot raam.',
      copy: [
        'De Scenic View Suite is 30 vierkante meter. Op de vide zijn het bed en een raam op het noorden, beneden een slaapbank en een raam op het zuiden. Er is plaats voor twee volwassenen en twee kinderen tot en met 11 jaar. De trap naar de vide is steil.',
        'Wilt u een eigen sauna, kijk dan naar de Sauna Suite of de Aurora Sauna Suite van het hotel. Tochten met husky’s en rendieren vertrekken vanaf het Wilderness Center van het hotel, ongeveer 15 minuten rijden.',
      ],
      signature: [
        'Raam op de vide op het noorden',
        'Eigen balkon',
        '30 vierkante meter op twee verdiepingen',
        'Twee volwassenen en twee kinderen',
        'Raam beneden op het zuiden',
        'Steile trap naar de vide',
      ],
    },
    'lapland-hotels-saaga-apartment': {
      tagline: 'Een eigen appartement in Ylläsjärvi, 300 meter van de gondellift.',
      copy: [
        'Lapland Hotels Saaga verhuurt appartementen voor één tot acht personen. Ze liggen op het hotelterrein of op ongeveer 300 meter. De appartementen hebben een eigen sauna, en de zuidelijke pistes van Ylläs liggen ernaast.',
        'Ontbijt, bedlinnen en eindschoonmaak zijn inbegrepen. Voor de spa van het hotel betaalt u apart. In de vroege zomer en de late herfst worden alleen de appartementen verhuurd, en dan zijn de spa en de restaurants gesloten.',
      ],
      signature: [
        'Gondellift op 300 meter',
        'Appartementen voor 1–8 personen',
        'Eigen sauna',
        'Spa van het hotel tegen betaling',
        'De skibus stopt bij het hotel',
        'Drie restaurants in het hotel',
      ],
    },
    'apukka-resort-aurora-cabin': {
      tagline: 'Een glazen iglo in het Apukka Resort in Rovaniemi, met eigen badkamer en verwarmd glazen dak.',
      copy: [
        'De Aurora Cabin is een glazen iglo van 24 vierkante meter. Er zijn twee losse bedden die tegen elkaar kunnen en een slaapbank. Er kunnen maximaal vier personen slapen. Voor grotere gezinnen is er het model Family voor zes.',
        'De husky’s en rendieren zijn op het terrein, dus u kunt zonder auto mee op excursie. Aan het meer zijn sauna’s die u van begin september tot begin april kunt reserveren. Eten kunt u in de restaurants van het resort.',
      ],
      signature: [
        'Verwarmd glazen dak',
        '24 vierkante meter, maximaal vier gasten',
        'Eigen badkamer',
        'Gordijnen rondom',
        'Husky’s en rendieren op het terrein',
        'Sauna aan het meer, te reserveren van herfst tot lente',
      ],
    },
  },
  destinations: {
    'saariselka': {
      position: 'Een klein fjälldorp naast nationaal park Urho Kekkonen. De luchthaven ligt in Ivalo.',
      copy: [
        'Vanuit Saariselkä loopt of skiet u zo nationaal park Urho Kekkonen in. Er zijn meerdere verblijven met een glazen dak. Het Star Arctic Hotel ligt boven op de fjäll Kaunispää en Kakslauttanen ten zuiden van het dorp.',
        'Het dorp is klein en alles is te lopen. De luchthaven Ivalo ligt op 25 kilometer, ongeveer een halfuur met de auto. Slaapt u buiten het dorp, boek dan een transfer of huur een auto.',
      ],
      highlights: [
        'De kelo-blokhutten met glazen dak van Kakslauttanen',
        'Star Arctic Hotel op de fjäll Kaunispää',
        'Nationaal park Urho Kekkonen begint aan de rand van het dorp',
        'Luchthaven Ivalo op een halfuur rijden',
      ],
      arrival: 'De luchthaven Ivalo (IVL) ligt op 25 kilometer. De rit duurt ongeveer een halfuur.',
      auroraNote: 'Op de breedte van Sodankylä is het noorderlicht gemiddeld elke tweede donkere en heldere nacht te zien. Vanaf de top van een fjäll kijkt u ver naar het noorden. Loop weg van de lichten van het dorp, dan ziet u meer.',
    },
    'inari': {
      position: 'Onze noordelijkste bestemming, met het Inarimeer, de Samische cultuur en een donkere winterhemel.',
      copy: [
        'Het dorp Inari ligt aan het Inarimeer. In het meer liggen meer dan 3.000 eilanden. Inari is ook het centrum van de Samische cultuur in Finland, en in het museum Siida krijgt u er een goed beeld van.',
        'De verblijven op onze lijst liggen buiten het dorp. Aurora Village is in Ivalo en het Wilderness Hotel Nellim in het dorp Nellim. De afstanden zijn groot, dus u hebt een auto of een vooraf geboekte transfer nodig.',
      ],
      highlights: [
        'De cabins met glazen dak van Aurora Village in Ivalo',
        'Wilderness Hotel Nellim in het dorp Nellim',
        'Siida, het Samische museum, met openluchtmuseum',
        'Het Inarimeer, meer dan 3.000 eilanden en rondvaarten in de zomer',
      ],
      arrival: 'De luchthaven Ivalo (IVL) ligt op 50 kilometer van het dorp Inari. De rit duurt ongeveer 45 minuten.',
      auroraNote: 'Hoe noordelijker u gaat, hoe vaker het noorderlicht te zien is. Inari ligt tussen Sodankylä en Utsjoki. Op het ijs van het meer ziet u een weidse hemel zonder bomen, maar vraag eerst of het ijs veilig is.',
    },
    'rovaniemi': {
      position: 'De hoofdstad van Lapland, goed bereikbaar per vliegtuig. Suites en glazen iglo’s in het bos buiten de stad.',
      copy: [
        'Er zijn dagelijks vluchten vanuit Helsinki naar Rovaniemi en directe vluchten vanuit veel Europese steden. De luchthaven ligt ongeveer tien kilometer van het centrum. Met de taxi of auto duurt het 10 tot 15 minuten.',
        'Het Arctic TreeHouse Hotel ligt op loopafstand van het Kerstmandorp. Bij Apukka Resort zijn de husky’s en rendieren op het terrein. Rovaniemi past goed bij gezinnen en een korte reis.',
      ],
      highlights: [
        'Arctic TreeHouse Hotel bij het Kerstmandorp',
        'De glazen iglo’s van Apukka Resort',
        'Luchthaven op 10 tot 15 minuten van het centrum',
      ],
      arrival: 'De luchthaven Rovaniemi (RVN) ligt ongeveer tien kilometer van het centrum. De rit duurt 10 tot 15 minuten.',
      auroraNote: 'Rovaniemi is onze zuidelijkste bestemming, dus het noorderlicht is hier minder vaak te zien dan in Inari. Ook de lichten van de stad storen. Kies een verblijf in het bos of ga ’s avonds met een gids op pad.',
    },
    'levi': {
      position: 'Een skioord waar pistes, restaurants en hotels in één dorp liggen. De glazen iglo’s liggen buiten het dorp.',
      copy: [
        'In Levi kunt u de auto laten staan, want pistes, winkels en restaurants liggen op loopafstand van elkaar. Het skiseizoen begint in oktober en duurt tot begin mei. Er is ongeveer 230 kilometer aan langlaufloipes.',
        'Op onze lijst staat Levin Iglut, tien kilometer van het dorp op de helling van Utsuvaara. Een goede keuze als u rust en een donkere hemel wilt. Wilt u vanaf de voordeur skiën, kies dan een verblijf in het dorp.',
      ],
      highlights: [
        'Levin Iglut op de helling van Utsuvaara',
        'Pistes direct naast het dorp',
        'Ongeveer 230 kilometer loipes, waarvan 28 verlicht',
        'Luchthaven Kittilä op 15 kilometer',
      ],
      arrival: 'De luchthaven Kittilä (KTT) ligt op 15 kilometer. De rit duurt ongeveer 20 minuten.',
      auroraNote: 'De lichten van het dorp en de pistes storen bij het kijken naar het noorderlicht. Ga ’s avonds een paar kilometer het dorp uit of kies een verblijf erbuiten. Op de breedte van Sodankylä is het noorderlicht gemiddeld elke tweede donkere en heldere nacht te zien.',
    },
    'yllas': {
      position: 'Twee kleine dorpen aan weerszijden van de fjäll, naast nationaal park Pallas-Yllästunturi.',
      copy: [
        'Ylläs heeft meer dan 60 pistes. De langste zijn ruim drie kilometer en volgens Ylläs de langste van Finland. Äkäslompolo ligt aan de ene kant van de fjäll en Ylläsjärvi aan de andere, dus kies eerst uw dorp.',
        'Er is ongeveer 300 kilometer aan loipes, waarvan ruim 30 kilometer verlicht. Het appartement op onze lijst ligt in Ylläsjärvi, dicht bij de gondellift. Het past bij u als u zelf wilt koken en snel op de piste wilt zijn.',
      ],
      highlights: [
        'Nationaal park Pallas-Yllästunturi naast de fjäll',
        'Äkäslompolo en Ylläsjärvi, dorpen aan weerszijden van de fjäll',
        'Meer dan 60 pistes, de langste ruim drie kilometer',
        'Ongeveer 300 kilometer loipes, waarvan ruim 30 verlicht',
      ],
      arrival: 'Vanaf luchthaven Kittilä (KTT) is het 35 kilometer naar Ylläsjärvi en 50 kilometer naar Äkäslompolo. De rit naar Äkäslompolo duurt ongeveer 50 minuten.',
      auroraNote: 'De dorpen zijn klein, dus het donker is dichtbij. Loop bij heldere hemel langs een loipe of naar de oever van het meer. Op de breedte van Sodankylä is het noorderlicht gemiddeld elke tweede donkere en heldere nacht te zien.',
    },
  },
  experiences: {
  },
};

export default overlay;
