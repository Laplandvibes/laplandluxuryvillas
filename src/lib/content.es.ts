import type { Villa } from './villas';
import type { Destination } from './destinations';
import type { Experience } from './experiences';

type VillaOv = Partial<Pick<Villa, 'tagline' | 'copy' | 'signature'>>;
type DestOv = Partial<Pick<Destination, 'position' | 'copy' | 'highlights' | 'arrival' | 'auroraNote'>>;
type ExpOv = Partial<Pick<Experience, 'hook' | 'copy' | 'available'>>;

const overlay: { villas: Record<string, VillaOv>; destinations: Record<string, DestOv>; experiences: Record<string, ExpOv> } = {
  villas: {
    'kakslauttanen-glass-igloo-suite': {
      tagline: 'Una cabaña de troncos de pino kelo con techo de cristal sobre el dormitorio. Tiene sauna propia y chimenea.',
      copy: [
        'El Kelo-Glass Igloo es mitad cabaña de troncos y mitad iglú de cristal. En el dormitorio se mira el cielo a través del techo de cristal, y en la parte de troncos hay chimenea, sauna privada y una pequeña cocina. Caben hasta seis personas.',
        'Kakslauttanen está al sur de Saariselkä, y el aeropuerto más cercano es Ivalo. El recinto tiene un restaurante y una sauna de humo. El aparcamiento es gratuito. Pregunte cuánto cuesta el traslado del aeropuerto antes de reservar.',
      ],
      signature: [
        'Techo de cristal sobre el dormitorio',
        'Sauna privada en la cabaña',
        'Chimenea y pequeña cocina',
        'Espacio para seis personas como máximo',
        'Paredes de troncos de pino kelo',
        'Aparcamiento gratuito',
      ],
    },
    'arctic-treehouse-suite': {
      tagline: 'Una suite amplia en el bosque, en Rovaniemi. Tiene sauna propia y una terraza acristalada con chimenea.',
      copy: [
        'La ArcticScene Executive Suite tiene dormitorio y sala de estar separados. La cama mide 180 cm de ancho, y con camas supletorias caben tres personas más. Desde la sauna se ve el bosque, y en la terraza acristalada puede sentarse junto a la chimenea.',
        'Al Pueblo de Papá Noel se llega a pie. El desayuno en el restaurante Rakas está incluido y puede pedir prestado equipo para actividades al aire libre. La entrada es a las 16 h y la salida, a las 11 h.',
      ],
      signature: [
        'Dormitorio y sala de estar separados',
        'Sauna privada y bañera',
        'Terraza acristalada con chimenea',
        'Camas supletorias para tres',
        'Desayuno en el restaurante Rakas incluido',
        'Pueblo de Papá Noel a poca distancia a pie',
      ],
    },
    'aurora-village-glass-cabin': {
      tagline: 'Una cabaña con techo de cristal en Ivalo, a unos 15 minutos en coche del aeropuerto.',
      copy: [
        'La cabaña mide 28 metros cuadrados. Está pensada para dos, pero caben hasta cuatro. El techo de cristal tiene calefacción, así que la nieve no se queda encima. Hay baño privado con ducha y cortinas opacas.',
        'El desayuno está incluido todo el año. Una cena de tres platos está incluida del 1 de septiembre al 10 de abril. De diciembre a marzo la edad mínima es de 12 años. Una aplicación le avisa cuando aparece la aurora.',
      ],
      signature: [
        'Cama bajo un techo de cristal con calefacción',
        '28 metros cuadrados, hasta cuatro personas',
        'Baño privado con ducha',
        'Cortinas opacas',
        'Desayuno todo el año',
        'Saunas, bañera de hidromasaje y raquetas de nieve para los huéspedes',
      ],
    },
    'levin-iglut-golden-crown': {
      tagline: 'Iglús de cristal en la ladera de Utsuvaara, a diez kilómetros del pueblo de Levi.',
      copy: [
        'Hay 27 iglús de cristal a 340 metros de altitud. Unos miran al valle y otros al bosque. El Suite Igloo mide 53 metros cuadrados y tiene jacuzzi propio en la terraza. Caben dos adultos y dos niños.',
        'Para ir a las pistas y a los restaurantes del pueblo necesita coche o transporte. El desayuno está incluido, y el restaurante del lugar se llama Utsu. Los iglús abren desde finales de agosto hasta principios de abril.',
      ],
      signature: [
        'Vistas al valle o al bosque',
        'Diez kilómetros hasta el pueblo de Levi',
        'Restaurante propio, Utsu',
        'Jacuzzi en la terraza del Suite Igloo',
        'Desayuno incluido',
        'Abierto de finales de agosto a principios de abril',
      ],
    },
    'wilderness-hotel-nellim-aurora-bubble': {
      tagline: 'Una cabaña con techo de cristal en el pueblo de Nellim, cerca del lago Inari.',
      copy: [
        'En la Aurora Cabin la cama está bajo un techo de cristal que mira al norte. La calefacción mantiene el cristal sin nieve. Hay cama doble, sofá cama y baño privado con ducha.',
        'La temporada de invierno va de finales de noviembre a principios de abril. El hotel organiza excursiones, en las que pueden participar niños desde los cuatro años. El aparcamiento es gratuito.',
      ],
      signature: [
        'Techo de cristal justo encima de la cama',
        'El techo mira al norte',
        'Cama doble y sofá cama',
        'Baño privado con ducha',
        'Excursiones organizadas por el hotel',
        'Aparcamiento gratuito',
      ],
    },
    'star-arctic-suite': {
      tagline: 'Una suite de dos plantas en el fell Kaunispää, en Saariselkä. La cama está en el altillo, junto a una ventana grande.',
      copy: [
        'La Scenic View Suite mide 30 metros cuadrados. En el altillo están la cama y una ventana al norte, y abajo, un sofá cama y una ventana al sur. Caben dos adultos y dos niños de hasta 11 años. La escalera al altillo es empinada.',
        'Si quiere sauna propia, mire la Sauna Suite o la Aurora Sauna Suite del hotel. Los paseos con huskies y renos salen del Wilderness Center del hotel, a unos 15 minutos en coche.',
      ],
      signature: [
        'Ventana del altillo al norte',
        'Balcón privado',
        '30 metros cuadrados en dos plantas',
        'Dos adultos y dos niños',
        'Ventana de abajo al sur',
        'Escalera empinada al altillo',
      ],
    },
    'lapland-hotels-saaga-apartment': {
      tagline: 'Un apartamento propio en Ylläsjärvi, a 300 metros del telecabina.',
      copy: [
        'Lapland Hotels Saaga alquila apartamentos para entre una y ocho personas. Están en el recinto del hotel o a unos 300 metros. Los apartamentos tienen sauna propia, y las pistas del sur de Ylläs están justo al lado.',
        'El desayuno, la ropa de cama y la limpieza final están incluidos. El spa del hotel se paga aparte. A principios de verano y a finales de otoño solo se alquilan los apartamentos, y el spa y los restaurantes están cerrados.',
      ],
      signature: [
        'Telecabina a 300 metros',
        'Apartamentos para 1–8 personas',
        'Sauna privada',
        'Spa del hotel con coste adicional',
        'El autobús de esquí para en el hotel',
        'Tres restaurantes en el hotel',
      ],
    },
    'apukka-resort-aurora-cabin': {
      tagline: 'Un iglú de cristal en Apukka Resort, en Rovaniemi, con baño privado y techo de cristal con calefacción.',
      copy: [
        'La Aurora Cabin es un iglú de cristal de 24 metros cuadrados. Tiene dos camas individuales que se pueden juntar y un sofá cama. Pueden dormir como máximo cuatro personas. Para familias más grandes está el modelo Family, para seis.',
        'Los huskies y los renos están en el mismo recinto, así que puede ir de excursión sin coche. Junto al lago hay saunas que se pueden reservar de principios de septiembre a principios de abril. Puede comer en los restaurantes del recinto.',
      ],
      signature: [
        'Techo de cristal con calefacción',
        '24 metros cuadrados, hasta cuatro personas',
        'Baño privado',
        'Cortinas en todo el iglú',
        'Huskies y renos en el mismo recinto',
        'Sauna junto al lago, para reservar de otoño a primavera',
      ],
    },
  },
  destinations: {
    'saariselka': {
      position: 'Un pequeño pueblo entre fells, junto al parque nacional Urho Kekkonen. El aeropuerto está en Ivalo.',
      copy: [
        'Desde Saariselkä se entra andando o esquiando directamente en el parque nacional Urho Kekkonen. Hay varios alojamientos con techo de cristal. El Star Arctic Hotel está en lo alto del fell Kaunispää y Kakslauttanen, al sur del pueblo.',
        'El pueblo es pequeño y se recorre a pie. El aeropuerto de Ivalo está a 25 kilómetros, alrededor de media hora en coche. Si se aloja fuera del pueblo, reserve un traslado o alquile un coche.',
      ],
      highlights: [
        'Las cabañas de troncos con techo de cristal de Kakslauttanen',
        'Star Arctic Hotel, en el fell Kaunispää',
        'El parque nacional Urho Kekkonen empieza al borde del pueblo',
        'Aeropuerto de Ivalo a media hora en coche',
      ],
      arrival: 'El aeropuerto de Ivalo (IVL) está a 25 kilómetros. Se tarda alrededor de media hora.',
      auroraNote: 'A la latitud de Sodankylä la aurora se ve de media una de cada dos noches oscuras y despejadas. Desde la cima de un fell se mira lejos hacia el norte. Aléjese a pie de las luces del pueblo y verá más.',
    },
    'inari': {
      position: 'Nuestro destino más al norte, con el lago Inari, la cultura sami y un cielo de invierno oscuro.',
      copy: [
        'El pueblo de Inari está a orillas del lago Inari. El lago tiene más de 3.000 islas. Inari es también el centro de la cultura sami en Finlandia, y el museo Siida es un buen lugar para conocerla.',
        'Los alojamientos de nuestra lista están fuera del pueblo. Aurora Village está en Ivalo y el Wilderness Hotel Nellim, en el pueblo de Nellim. Las distancias son largas, así que necesita coche o un traslado reservado de antemano.',
      ],
      highlights: [
        'Las cabañas con techo de cristal de Aurora Village, en Ivalo',
        'Wilderness Hotel Nellim, en el pueblo de Nellim',
        'Siida, el museo sami, y su museo al aire libre',
        'El lago Inari, más de 3.000 islas y cruceros en verano',
      ],
      arrival: 'El aeropuerto de Ivalo (IVL) está a 50 kilómetros del pueblo de Inari. Se tarda unos 45 minutos en coche.',
      auroraNote: 'Cuanto más al norte, más a menudo se ve la aurora. Inari está entre Sodankylä y Utsjoki. Sobre el hielo del lago se ve un cielo amplio sin árboles, pero pregunte antes si el hielo es seguro.',
    },
    'rovaniemi': {
      position: 'La capital de Laponia, con fácil acceso en avión. Suites e iglús de cristal en el bosque, fuera de la ciudad.',
      copy: [
        'A Rovaniemi hay vuelos diarios desde Helsinki y vuelos directos desde muchas ciudades europeas. El aeropuerto está a unos diez kilómetros del centro. En taxi o en coche se tarda de 10 a 15 minutos.',
        'El Arctic TreeHouse Hotel está a poca distancia a pie del Pueblo de Papá Noel. En Apukka Resort los huskies y los renos están en el mismo recinto. Rovaniemi va bien para familias y para un viaje corto.',
      ],
      highlights: [
        'Arctic TreeHouse Hotel, cerca del Pueblo de Papá Noel',
        'Los iglús de cristal de Apukka Resort',
        'Aeropuerto a 10–15 minutos del centro',
      ],
      arrival: 'El aeropuerto de Rovaniemi (RVN) está a unos diez kilómetros del centro. Se tarda de 10 a 15 minutos.',
      auroraNote: 'Rovaniemi es nuestro destino más al sur, así que aquí la aurora se ve menos que en Inari. Las luces de la ciudad también molestan. Alójese en el bosque o salga por la noche con un guía.',
    },
    'levi': {
      position: 'Una estación de esquí donde pistas, restaurantes y hoteles están en el mismo pueblo. Los iglús de cristal están fuera del pueblo.',
      copy: [
        'En Levi puede dejar el coche aparcado, porque pistas, tiendas y restaurantes están a poca distancia a pie. La temporada de esquí empieza en octubre y dura hasta principios de mayo. Hay unos 230 kilómetros de pistas de esquí de fondo.',
        'En nuestra lista está Levin Iglut, a diez kilómetros del pueblo, en la ladera de Utsuvaara. Es una buena opción si quiere tranquilidad y un cielo oscuro. Si quiere salir esquiando desde la puerta, alójese en el pueblo.',
      ],
      highlights: [
        'Levin Iglut, en la ladera de Utsuvaara',
        'Las pistas, justo al lado del pueblo',
        'Unos 230 kilómetros de pistas de fondo, 28 de ellos iluminados',
        'Aeropuerto de Kittilä a 15 kilómetros',
      ],
      arrival: 'El aeropuerto de Kittilä (KTT) está a 15 kilómetros. Se tarda unos 20 minutos.',
      auroraNote: 'Las luces del pueblo y de las pistas molestan para ver auroras. Por la noche, aléjese unos kilómetros o alójese fuera del pueblo. A la latitud de Sodankylä la aurora se ve de media una de cada dos noches oscuras y despejadas.',
    },
    'yllas': {
      position: 'Dos pueblos pequeños a ambos lados del fell, junto al parque nacional Pallas-Yllästunturi.',
      copy: [
        'Ylläs tiene más de 60 pistas. Las más largas superan los tres kilómetros y, según Ylläs, son las más largas de Finlandia. Äkäslompolo está a un lado del fell e Ylläsjärvi al otro, así que elija primero el pueblo.',
        'Hay unos 300 kilómetros de pistas de fondo, y más de 30 están iluminados. El apartamento de nuestra lista está en Ylläsjärvi, cerca del telecabina. Le conviene si quiere cocinar y llegar rápido a las pistas.',
      ],
      highlights: [
        'El parque nacional Pallas-Yllästunturi, junto al fell',
        'Äkäslompolo e Ylläsjärvi, pueblos a ambos lados del fell',
        'Más de 60 pistas, las más largas de más de tres kilómetros',
        'Unos 300 kilómetros de pistas de fondo, más de 30 iluminados',
      ],
      arrival: 'Desde el aeropuerto de Kittilä (KTT) hay 35 kilómetros hasta Ylläsjärvi y 50 hasta Äkäslompolo. Hasta Äkäslompolo se tarda unos 50 minutos en coche.',
      auroraNote: 'Los pueblos son pequeños, así que la oscuridad está cerca. Con el cielo despejado, camine junto a una pista de fondo o hasta la orilla del lago. A la latitud de Sodankylä la aurora se ve de media una de cada dos noches oscuras y despejadas.',
    },
  },
  experiences: {
  },
};

export default overlay;
