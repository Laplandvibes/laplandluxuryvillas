import type { Villa } from './villas';
import type { Destination } from './destinations';
import type { Experience } from './experiences';

type VillaOv = Partial<Pick<Villa, 'tagline' | 'copy' | 'signature'>>;
type DestOv = Partial<Pick<Destination, 'position' | 'copy' | 'highlights' | 'arrival' | 'auroraNote'>>;
type ExpOv = Partial<Pick<Experience, 'hook' | 'copy' | 'available'>>;

const overlay: { villas: Record<string, VillaOv>; destinations: Record<string, DestOv>; experiences: Record<string, ExpOv> } = {
  villas: {
    'kakslauttanen-glass-igloo-suite': {
      tagline: 'Un chalet en rondins de pin kelo avec un toit de verre au-dessus de la chambre. Il a son propre sauna et une cheminée.',
      copy: [
        'Le Kelo-Glass Igloo est à moitié chalet en rondins, à moitié igloo de verre. Dans la chambre, vous regardez le ciel à travers le toit de verre. La partie en rondins a une cheminée, un sauna privé et une kitchenette. Il accueille jusqu’à six personnes.',
        'Kakslauttanen se trouve au sud de Saariselkä, et l’aéroport le plus proche est Ivalo. Le site a un restaurant et un sauna à fumée. Le parking est gratuit. Demandez le prix du transfert depuis l’aéroport avant de réserver.',
      ],
      signature: [
        'Toit de verre au-dessus de la chambre',
        'Sauna privé dans le chalet',
        'Cheminée et kitchenette',
        'Jusqu’à six personnes',
        'Murs en rondins de pin kelo',
        'Parking gratuit',
      ],
    },
    'arctic-treehouse-suite': {
      tagline: 'Une suite spacieuse en forêt à Rovaniemi. Elle a son propre sauna et une terrasse vitrée avec cheminée.',
      copy: [
        'L’ArcticScene Executive Suite a une chambre et un salon séparés. Le lit mesure 180 cm de large, et des lits d’appoint accueillent trois personnes de plus. Le sauna a vue sur la forêt, et l’on peut s’asseoir près de la cheminée sur la terrasse vitrée.',
        'On rejoint à pied le village du Père Noël. Le petit-déjeuner au restaurant Rakas est compris, et vous pouvez emprunter du matériel de plein air. L’arrivée se fait à 16 h et le départ à 11 h.',
      ],
      signature: [
        'Chambre et salon séparés',
        'Sauna privé et baignoire',
        'Terrasse vitrée avec cheminée',
        'Lits d’appoint pour trois',
        'Petit-déjeuner au restaurant Rakas compris',
        'Village du Père Noël accessible à pied',
      ],
    },
    'aurora-village-glass-cabin': {
      tagline: 'Une cabane à toit de verre à Ivalo, à environ 15 minutes en voiture de l’aéroport.',
      copy: [
        'La cabane fait 28 mètres carrés. Elle est prévue pour deux mais accueille jusqu’à quatre personnes. Le toit de verre est chauffé, la neige n’y reste donc pas. Il y a une salle de bains privée avec douche et des rideaux occultants.',
        'Le petit-déjeuner est compris toute l’année. Un dîner de trois plats est compris du 1er septembre au 10 avril. De décembre à mars, l’âge minimum est de 12 ans. Une application vous prévient quand l’aurore apparaît.',
      ],
      signature: [
        'Lit sous un toit de verre chauffé',
        '28 mètres carrés, jusqu’à quatre personnes',
        'Salle de bains privée avec douche',
        'Rideaux occultants',
        'Petit-déjeuner toute l’année',
        'Saunas, bain à remous et raquettes pour les hôtes',
      ],
    },
    'levin-iglut-golden-crown': {
      tagline: 'Des igloos de verre sur la pente d’Utsuvaara, à dix kilomètres du village de Levi.',
      copy: [
        'Il y a 27 igloos de verre, à 340 mètres d’altitude. Certains donnent sur la vallée, d’autres sur la forêt. Le Suite Igloo fait 53 mètres carrés et a son propre jacuzzi sur la terrasse. Il accueille deux adultes et deux enfants.',
        'Pour rejoindre les pistes et les restaurants du village, il vous faut une voiture ou un transport. Le petit-déjeuner est compris, et le restaurant sur place s’appelle Utsu. Les igloos sont ouverts de fin août à début avril.',
      ],
      signature: [
        'Vue sur la vallée ou la forêt',
        'Dix kilomètres jusqu’au village de Levi',
        'Restaurant Utsu sur place',
        'Jacuzzi sur la terrasse du Suite Igloo',
        'Petit-déjeuner compris',
        'Ouvert de fin août à début avril',
      ],
    },
    'wilderness-hotel-nellim-aurora-bubble': {
      tagline: 'Une cabane à toit de verre dans le village de Nellim, près du lac Inari.',
      copy: [
        'Dans l’Aurora Cabin, le lit est sous un toit de verre ouvert vers le nord. Le chauffage empêche la neige de rester sur le verre. Il y a un lit double, un canapé-lit et une salle de bains privée avec douche.',
        'La saison d’hiver va de fin novembre à début avril. L’hôtel organise des excursions, ouvertes aux enfants dès quatre ans. Le parking est gratuit.',
      ],
      signature: [
        'Toit de verre juste au-dessus du lit',
        'Le toit s’ouvre vers le nord',
        'Lit double et canapé-lit',
        'Salle de bains privée avec douche',
        'Excursions organisées par l’hôtel',
        'Parking gratuit',
      ],
    },
    'star-arctic-suite': {
      tagline: 'Une suite sur deux niveaux sur le fjäll de Kaunispää, à Saariselkä. Le lit est en mezzanine, à côté d’une grande fenêtre.',
      copy: [
        'La Scenic View Suite fait 30 mètres carrés. La mezzanine a le lit et une fenêtre au nord. En bas se trouvent un canapé-lit et une fenêtre au sud. Elle accueille deux adultes et deux enfants de 11 ans au plus. L’escalier de la mezzanine est raide.',
        'Si vous voulez un sauna privé, regardez la Sauna Suite ou l’Aurora Sauna Suite de l’hôtel. Les sorties en traîneau à huskies ou à rennes partent du Wilderness Center de l’hôtel, à environ 15 minutes en voiture.',
      ],
      signature: [
        'Fenêtre de la mezzanine au nord',
        'Balcon privé',
        '30 mètres carrés sur deux niveaux',
        'Deux adultes et deux enfants',
        'Fenêtre du bas au sud',
        'Escalier raide vers la mezzanine',
      ],
    },
    'lapland-hotels-saaga-apartment': {
      tagline: 'Votre appartement à Ylläsjärvi, à 300 mètres de la télécabine.',
      copy: [
        'Le Lapland Hotels Saaga loue des appartements pour une à huit personnes. Ils se trouvent sur le terrain de l’hôtel ou à environ 300 mètres. Les appartements ont leur propre sauna, et les pistes sud d’Ylläs sont juste à côté.',
        'Le petit-déjeuner, le linge de lit et le ménage final sont compris. Le spa de l’hôtel se paie à part. En début d’été et en fin d’automne, seuls les appartements sont loués, et le spa et les restaurants sont alors fermés.',
      ],
      signature: [
        'Télécabine à 300 mètres',
        'Appartements pour 1–8 personnes',
        'Sauna privé',
        'Spa de l’hôtel en supplément',
        'Le skibus s’arrête à l’hôtel',
        'Trois restaurants dans l’hôtel',
      ],
    },
    'apukka-resort-aurora-cabin': {
      tagline: 'Un igloo de verre à l’Apukka Resort de Rovaniemi, avec salle de bains privée et toit de verre chauffé.',
      copy: [
        'L’Aurora Cabin est un igloo de verre de 24 mètres carrés. Elle a deux lits simples qui peuvent être rapprochés et un canapé-lit. Quatre personnes au plus peuvent y dormir. Pour les familles plus nombreuses, il existe le modèle Family pour six.',
        'Les huskies et les rennes sont sur place, vous pouvez donc partir en excursion sans voiture. Au bord du lac, des saunas se réservent de début septembre à début avril. Le site a ses propres restaurants.',
      ],
      signature: [
        'Toit de verre chauffé',
        '24 mètres carrés, jusqu’à quatre personnes',
        'Salle de bains privée',
        'Rideaux tout autour',
        'Huskies et rennes sur place',
        'Sauna au bord du lac, à réserver de l’automne au printemps',
      ],
    },
  },
  destinations: {
    'saariselka': {
      position: 'Un petit village de fjäll au bord du parc national Urho Kekkonen. L’aéroport est à Ivalo.',
      copy: [
        'De Saariselkä, on entre à pied ou à ski directement dans le parc national Urho Kekkonen. Il y a plusieurs hébergements à toit de verre. Le Star Arctic Hotel est en haut du fjäll de Kaunispää, et Kakslauttanen au sud du village.',
        'Le village est petit et tout s’y fait à pied. L’aéroport d’Ivalo est à 25 kilomètres, soit environ une demi-heure en voiture. Si vous logez hors du village, réservez un transfert ou louez une voiture.',
      ],
      highlights: [
        'Les chalets en rondins à toit de verre de Kakslauttanen',
        'Le Star Arctic Hotel sur le fjäll de Kaunispää',
        'Le parc national Urho Kekkonen commence à la sortie du village',
        'L’aéroport d’Ivalo à une demi-heure en voiture',
      ],
      arrival: 'L’aéroport d’Ivalo (IVL) est à 25 kilomètres. Le trajet dure environ une demi-heure.',
      auroraNote: 'À la latitude de Sodankylä, l’aurore se montre en moyenne une nuit sombre et claire sur deux. Du sommet d’un fjäll, on voit loin vers le nord. Éloignez-vous à pied des lumières du village et vous en verrez davantage.',
    },
    'inari': {
      position: 'Notre destination la plus au nord, avec le lac Inari, la culture samie et un ciel d’hiver bien sombre.',
      copy: [
        'Le village d’Inari est au bord du lac Inari. Le lac compte plus de 3 000 îles. Inari est aussi le centre de la culture samie en Finlande, et le musée Siida en donne un bon aperçu.',
        'Les hébergements de notre liste sont hors du village. Aurora Village est à Ivalo et le Wilderness Hotel Nellim dans le village de Nellim. Les distances sont longues, il vous faut donc une voiture ou un transfert réservé à l’avance.',
      ],
      highlights: [
        'Les cabanes à toit de verre d’Aurora Village, à Ivalo',
        'Le Wilderness Hotel Nellim dans le village de Nellim',
        'Siida, le musée sami, et son musée de plein air',
        'Le lac Inari, plus de 3 000 îles et des croisières en été',
      ],
      arrival: 'L’aéroport d’Ivalo (IVL) est à 50 kilomètres du village d’Inari. Le trajet dure environ 45 minutes.',
      auroraNote: 'Plus vous allez vers le nord, plus l’aurore se montre souvent. Inari se trouve entre Sodankylä et Utsjoki. Sur la glace du lac, vous voyez un grand ciel sans arbres, mais demandez d’abord si la glace est sûre.',
    },
    'rovaniemi': {
      position: 'La capitale de la Laponie, facile à rejoindre en avion. Des suites et des igloos de verre en forêt, hors de la ville.',
      copy: [
        'Rovaniemi a des vols quotidiens depuis Helsinki et des vols directs depuis de nombreuses villes d’Europe. L’aéroport est à environ dix kilomètres du centre. En taxi ou en voiture, il faut 10 à 15 minutes.',
        'L’Arctic TreeHouse Hotel est à distance de marche du village du Père Noël. À l’Apukka Resort, les huskies et les rennes sont sur place. Rovaniemi convient bien aux familles et aux courts séjours.',
      ],
      highlights: [
        'L’Arctic TreeHouse Hotel près du village du Père Noël',
        'Les igloos de verre de l’Apukka Resort',
        'L’aéroport à 10 à 15 minutes du centre',
      ],
      arrival: 'L’aéroport de Rovaniemi (RVN) est à environ dix kilomètres du centre. Le trajet dure 10 à 15 minutes.',
      auroraNote: 'Rovaniemi est notre destination la plus au sud, l’aurore s’y montre donc moins souvent qu’à Inari. Les lumières de la ville gênent aussi. Logez en forêt ou partez le soir avec un guide.',
    },
    'levi': {
      position: 'Une station de ski où pistes, restaurants et hôtels sont dans le même village. Les igloos de verre sont hors du village.',
      copy: [
        'À Levi, vous pouvez laisser la voiture au parking, car pistes, boutiques et restaurants sont à distance de marche les uns des autres. La saison de ski commence en octobre et dure jusqu’à début mai. Il y a environ 230 kilomètres de pistes de ski de fond.',
        'Notre liste comprend Levin Iglut, à dix kilomètres du village, sur la pente d’Utsuvaara. C’est un bon choix si vous voulez du calme et un ciel sombre. Si vous voulez partir skis aux pieds, logez au village.',
      ],
      highlights: [
        'Levin Iglut sur la pente d’Utsuvaara',
        'Les pistes juste à côté du village',
        'Environ 230 kilomètres de pistes de fond, dont 28 éclairés',
        'L’aéroport de Kittilä à 15 kilomètres',
      ],
      arrival: 'L’aéroport de Kittilä (KTT) est à 15 kilomètres. Le trajet dure environ 20 minutes.',
      auroraNote: 'Les lumières du village et des pistes gênent l’observation des aurores. Le soir, éloignez-vous de quelques kilomètres ou logez hors du village. À la latitude de Sodankylä, l’aurore se montre en moyenne une nuit sombre et claire sur deux.',
    },
    'yllas': {
      position: 'Deux petits villages de part et d’autre du fjäll, au bord du parc national de Pallas-Yllästunturi.',
      copy: [
        'Ylläs compte plus de 60 pistes. Les plus longues dépassent trois kilomètres et sont, selon Ylläs, les plus longues de Finlande. Äkäslompolo est d’un côté du fjäll et Ylläsjärvi de l’autre, choisissez donc d’abord votre village.',
        'Il y a environ 300 kilomètres de pistes de fond, dont plus de 30 sont éclairés. L’appartement de notre liste est à Ylläsjärvi, près de la télécabine. Il convient si vous voulez cuisiner et rejoindre vite les pistes.',
      ],
      highlights: [
        'Le parc national de Pallas-Yllästunturi, juste à côté du fjäll',
        'Äkäslompolo et Ylläsjärvi, villages de part et d’autre du fjäll',
        'Plus de 60 pistes, les plus longues de plus de trois kilomètres',
        'Environ 300 kilomètres de pistes de fond, dont plus de 30 éclairés',
      ],
      arrival: 'Depuis l’aéroport de Kittilä (KTT), Ylläsjärvi est à 35 kilomètres et Äkäslompolo à 50 kilomètres. Le trajet jusqu’à Äkäslompolo dure environ 50 minutes.',
      auroraNote: 'Les villages sont petits, l’obscurité n’est donc jamais loin. Par ciel clair, marchez le long d’une piste de fond ou jusqu’au bord du lac. À la latitude de Sodankylä, l’aurore se montre en moyenne une nuit sombre et claire sur deux.',
    },
  },
  experiences: {
  },
};

export default overlay;
