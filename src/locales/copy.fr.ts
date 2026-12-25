import type { SiteCopy } from './types'

// 🔴 Yksi kerros (23.9.2026). Tassa tiedostossa oli literaalin JALKEEN toinen
// kerros (25 Object.assign- ja fr.x = ... -lausetta), joka voitti ajossa aina:
// ylemman kerroksen muokkaus ei nakynyt sivulla (ansa osui kolmesti), ja
// prerenderoija, joka poimii merkkijonot TIEDOSTOSTA, tulosti samasta kappaleesta
// kaksi eri kaannosta hakukoneversioon. Kerrokset yhdistettiin koneellisesti ja
// lopullinen objekti todettiin identtiseksi. Muokkaa vain alla olevaa literaalia.

const fr: SiteCopy = {
  nav: {
    villas: 'Villas', suites: 'Suites', destinations: 'Destinations', experiences: 'Excursions privées',
    midnightSun: 'Soleil de minuit', about: 'À propos', privateInquiry: 'Demander des suggestions',
    openMenu: 'Ouvrir le menu', closeMenu: 'Fermer le menu',
  },
  cta: {
    browseCollection: 'Voir les villas',
    beginPrivateInquiry: 'Demander des suggestions',
    fullCollection: 'Toutes les villas',
    readProfile: 'En savoir plus',
    viewRates: 'Voir les tarifs',
    viewOptions: 'Voir les options',
    nearbyStays: "Autres hébergements à proximité",
    prevPhoto: "Photo précédente",
    nextPhoto: "Photo suivante",
    fullVillaCollection: 'Collection complète des villas',
    sendAnother: 'Envoyer un autre message',
    home: 'Accueil',
  },
  badges: {
    sleeps: 'Personnes',
    arrival: 'Arrivée',
    aurora: 'Aurore',
  },
  photo: {
    "cropped": "recadrée",
    "nellimLake": "L’aurore au-dessus du lac Inari, pas l’hôtel lui-même",
    "heroSummer": 'Le soleil de minuit au-dessus d’un lac à Inari, avec une colline boisée sur l’autre rive',
    "heroWinter": "Suites vitrées de l’Arctic TreeHouse Hotel sur pilotis, parmi les pins enneigés de Rovaniemi",
    "heroAlt": {
      "aboutWinter": "Un chalet en bois éclairé au crépuscule à Levi, après la première neige",
      "aboutSummer": "Des bouleaux en feuilles au-dessus du lac Kilpisjärvi, quelques plaques de neige encore sur les fjälls d’en face",
      "destinationsWinter": "Le Pallastunturi dans la lumière rose d’un matin de février, encadré d’épicéas givrés, une petite cabane à son pied",
      "destinationsSummer": "Le lac Kilpisjärvi au cœur de l’été, les fjälls de Norvège sur l’autre rive",
      "inquiryWinter": "Le lac Jerisjärvi gelé en mars, avec derrière lui le fjäll boisé de Haltioletto",
      "inquirySummer": "Soirée de soleil de minuit au bord du fleuve Teno, à Nuorgam",
      "suites": "Un couple regarde l’aurore depuis le lit d’un igloo de verre à l’Apukka Resort, à Rovaniemi",
      "suitesWinter": "Un arc d’aurore boréale verte au-dessus du lac Inari gelé, un soir de mars",
      "suitesSummer": "Pente de bouleaux ensoleillée sur le fjäll Saana, au-dessus de Kilpisjärvi, au cœur de l’été",
      "midnightSun": "Le soleil de minuit à 23 h 02 le 23 juillet, au-dessus d’un lac de fjäll paisible à Tana, dans le nord de la Norvège, à environ 20 km d’Utsjoki de l’autre côté de la vallée du Teno",
      "villas": "Aurore boréale à travers un toit de verre, vue depuis le lit",
      "experiences": "Aurore boréale verte au-dessus d’une rangée d’arbres sombres, par une nuit étoilée"
    }
  },
  inquiry: {
    defaultTitle: 'Une façon plus discrète de planifier un voyage en Laponie',
    defaultBody: 'Indiquez-nous vos dates, le nombre de voyageurs et ce que vous attendez du voyage. Une personne lit votre message et vous propose des hébergements adaptés sous un jour ouvré. Vous n’avez pas besoin de compte.',
    inquireBtn: 'Demander des suggestions',
    emailLabel: 'private@laplandvibes.com',
    badges: { anonymous: 'Pas besoin de nom', reply: 'Réponse en un jour ouvré', rates: 'Vous réservez directement auprès de l’hébergement' },
  },
  midnightSunBand: {
    h2: 'Quelles villas sont ouvertes en été ?',
    body: 'En été, vous voyez à travers le toit de verre un ciel de nuit lumineux. Les lacs sont libres de glace et l’on peut marcher en forêt. Tous les hébergements ne sont pas ouverts en été, alors vérifiez avant de réserver vos vols.',
    primary: 'En savoir plus sur l’été en Laponie',
  },
  affiliateDisclosure: {
    full: 'Cette page contient des liens publicitaires. Si vous réservez par l’un d’eux, LaplandLuxuryVillas touche une commission. Votre prix ne change pas.',
  },
  pageHero: {
    home: {
      eyebrow: '{nFig} hébergements, {mFig} destinations',
      title: 'Villas de luxe en Laponie',
      lede: "{n} hébergements choisis dans {m} destinations de Laponie. Beaucoup ont un toit de verre ou une grande fenêtre d’où vous voyez le ciel depuis le lit. Vous réservez toujours directement auprès de l’hébergement.",
      primary: 'Voir les villas',
      secondary: 'Demander des suggestions',
    },
    villas: {
      title: 'Villas de luxe en Finlande',
      lede: 'Vous trouverez ici des cabanes à toit de verre, des suites et un appartement à Ylläs. Filtrez la liste par type d’hébergement. Si vous hésitez, donnez-nous vos dates et le nombre de personnes, et nous vous ferons des suggestions.',
    },
    suites: { title: 'Suites design en Laponie', lede: 'Des suites et des cabanes à toit de verre qui conviennent bien à deux personnes. Certaines accueillent aussi deux enfants. Vérifiez le nombre de personnes sur la page de l’hébergement avant de réserver.' },
    destinations: { title: 'Où loger en Laponie', lede: 'Choisissez d’abord le lieu, puis la villa. Plus on va vers le nord, plus les aurores sont fréquentes. Rovaniemi est la destination la plus simple à rejoindre en avion. À Levi et à Ylläs, on peut skier.' },
    experiences: { title: 'Excursions privées en Laponie', lede: 'La plupart de ces excursions se font uniquement avec votre groupe. Le prix et les dates libres figurent sur la page de réservation. Vérifiez-y aussi le lieu de départ.' },
    midnightSun: {
      title: 'Soleil de minuit en Laponie',
      lede: 'Pendant la période du soleil de minuit, le soleil ne se couche pas du tout. Plus on va vers le nord, plus elle est longue. Tous les hébergements ne sont pas ouverts en été, alors renseignez-vous tôt sur les dates.',
      primary: 'Demander les dates de juin', secondary: 'Voir les villas',
    },
    inquiry: { title: 'Demande privée', lede: 'Indiquez-nous vos dates, le nombre de voyageurs et ce que vous attendez du voyage. Nous répondons sous un jour ouvré.' },
    about: { title: 'Qui est derrière ce site, et ce que nous ne faisons pas', lede: 'Notre liste compte {n} hébergements en Laponie finlandaise. Vous réservez toujours directement auprès de l’hébergement. Nous ne transmettons jamais vos coordonnées sans votre accord.' },
  },
  home: {
    packages: {
      "h2": 'Trois semaines en Laponie, planifiées jusqu’à la dernière soirée',
      "lede": "Chaque semaine comprend un hébergement, une voiture de location et une excursion qu’il vaut mieux réserver avant le départ. Vous réservez chaque élément séparément, sur le site de chaque entreprise. Les prix des voitures s’affichent quand vous saisissez vos dates.",
      "stay": "Où vous dormez",
      "car": "Comment vous circulez",
      "night": "À réserver avant le départ",
      "carFrom": "Voiture de location {airport}",
      "ctaCar": "Voir les tarifs des voitures",
      "ctaNight": "Voir l’excursion",
      "ctaNightInquiry": "Demandez-nous",
      "items": [
        {
          "title": "Une semaine d’aurores à Saariselkä",
          "season": "De septembre à mars",
          "airport": "depuis l’aéroport d’Ivalo",
          "story": [
            "Le Star Arctic Hotel se trouve sur le fjäll de Kaunispää. Dans la Scenic View Suite, vous dormez en mezzanine, à côté d’une grande fenêtre. Demandez une suite côté nord si vous voulez guetter les aurores depuis le lit.",
            "De l’aéroport d’Ivalo, il faut environ une demi-heure de route jusqu’à Saariselkä. Avec votre propre voiture, vous pouvez vous éloigner le soir des lumières du village. Mieux vaut réserver la sortie photo avant le départ."
          ],
          "night": "Sortie photo privée aux aurores"
        },
        {
          "title": "Une semaine de Noël à Rovaniemi",
          "season": "De décembre à janvier",
          "airport": "depuis l’aéroport de Rovaniemi",
          "story": [
            "L’Arctic TreeHouse Hotel se trouve en forêt, à distance de marche du village du Père Noël. Les suites ont une grande paroi de verre orientée au nord. Le petit-déjeuner est compris.",
            "En voiture, vous pouvez rejoindre Ounasvaara, les bords de la rivière et le parc animalier de Ranua. Sur demande, l’hôtel organise aussi des dîners en plein air avec un chef privé. Donnez-nous une date et nous poserons la question pour vous."
          ],
          "night": "Dîner avec un chef privé"
        },
        {
          "title": "Soleil de minuit à Kakslauttanen et au lac Inari",
          "season": "Juin",
          "airport": "depuis l’aéroport d’Ivalo",
          "story": [
            "En juin, le soleil ne se couche pas à Kakslauttanen. La chambre du Kelo-Glass Igloo a un toit de verre, alors emportez un masque de nuit. Le chalet a aussi son sauna, une cheminée et une kitchenette.",
            "Sur le lac Inari, vous pouvez faire une croisière autour d’Ukonsaari, une île sacrée pour les Samis. Le bateau part à côté du musée Siida. Vous pouvez aussi demander le bateau entier pour votre groupe."
          ],
          "night": "Croisière sur le lac Inari autour d’Ukonsaari"
        }
      ]
    },
    philosophy: { h2: 'Nous vérifions et proposons. Vous réservez directement auprès de la maison.',
    items: [
      { title: 'Des informations tirées du site de l’hébergement', body: 'La liste compte {n} hébergements. Nous avons lu les informations sur leurs propres sites. Si quelque chose change, nous le corrigeons.' },
      { title: 'Des suggestions sous un jour ouvré', body: 'Indiquez-nous vos dates, le nombre de personnes et vos souhaits. Nous vous proposons des hébergements qui vous conviennent. C’est gratuit et sans obligation de réserver.' },
      { title: 'L’hébergement fixe le prix', body: 'Le lien mène à la page de réservation, où vous voyez le prix pour vos dates. S’il n’y a pas de prix en ligne, demandez-le à l’hébergement. Nous ne prenons ni paiements ni réservations.' },
    ] },
    signature: { h2: 'Les villas de Laponie que nous recommandons le plus souvent', lede: 'Commencez ici si vous ne savez pas encore dans quelle partie de la Laponie aller. Chaque page indique à combien de personnes l’hébergement convient et ce qu’on y trouve.' },
    destinations: { h2: 'Dans quelle région de Laponie séjourner' },
  },
  villasPage: {
    leadTitle: 'Ce que contient cette sélection',
    leadP1: 'Chaque carte décrit un type de chambre, et non l’hôtel entier. Vous savez ainsi exactement ce que vous réservez. La plupart des hébergements ont aussi d’autres chambres, que vous trouverez sur la page de réservation.',
    filters: { all: 'Toutes', glassRoof: 'Toit de verre', designerSuite: 'Suite design', alpineChalet: 'Appartement au pied du fjäll', lakeside: 'Au bord d’un lac' },
    noVillas: 'Il n’y a pas d’hébergement dans ce groupe pour le moment. Voyez toute la liste ou demandez des suggestions.',
    inquiryTitle: 'Vous ne trouvez pas la bonne adresse ?',
    inquiryBody: 'Dites-nous ce que vous cherchez. Nous pouvons aussi proposer des hébergements qui ne sont pas sur cette liste.',
  },
  suitesPage: {
    intro: { p1Pre: 'Cette page présente deux types de chambres. Le premier est la ', designerSuite: 'suite design', p1Mid: ', dont la grande fenêtre ou la paroi de verre donne sur la forêt ou le fjäll. Le second est la ', glassRoof: 'cabane à toit de verre', p1Post: ', d’où vous voyez le ciel directement depuis le lit.' },
    inquiryTitle: 'Une réservation deux-suites, ou un étage privé ?',
    inquiryBody: 'Certains hébergements peuvent relier deux suites voisines. Donnez-nous vos dates et le nombre de personnes, et nous verrons ce qui est possible.',
  },
  destinationsPage: {
    leadTitle: 'Cinq lieux, cinq ciels différents',
    leadP1: 'Inari et Saariselkä sont les plus au nord, et l’on rejoint les deux par l’aéroport d’Ivalo. Rovaniemi est une ville, avec le plus de restaurants et de services. À Levi, les pistes commencent juste à côté du village. Ylläs compte deux petits villages et beaucoup de pistes de ski de fond.',
    leadP2: 'La page de chaque destination indique quel aéroport choisir et à quelle distance il se trouve. Vous y voyez aussi quand les nuits sont sombres et quels hébergements se trouvent dans le secteur.',
    destinationLabel: 'Destination',
  },
  destinationPage: {
    arrival: 'Comment venir',
    aurora: 'Aurore',
    highlights: 'Ce qu’on trouve ici',
    fullCollection: 'Toutes les villas',
    inquiryBody: 'Indiquez-nous vos dates, le nombre de personnes et vos souhaits. Nous vous proposons des hébergements adaptés sous un jour ouvré.',
  },
  experiencesPage: {
    sections: {
      aurora: { title: 'Aurore', intro: 'Personne ne peut promettre d’aurore, car elle n’est visible que par ciel sombre et dégagé. Lors d’une sortie privée, le guide peut rouler jusqu’à une éclaircie. Réservez-la en début de séjour pour avoir le temps de réessayer.' },
    wilderness: { title: 'Nature sauvage', intro: 'Motoneige, rennes, village de neige, safari au crabe royal et croisière en brise-glace. Les excursions durent de quelques heures à une journée entière. Renseignez-vous sur l’âge minimum des petits enfants avant de réserver.' },
    other: { title: 'Autres sorties privées', intro: 'Ici, vous pouvez réserver un photographe pour des fiançailles ou après un mariage. L’autre possibilité est un voyage de quatre jours en voiture, de Rovaniemi à la côte norvégienne.' },
    onRequest: { title: 'Chef et transferts. Nous faisons la demande pour vous', intro: 'Un chef privé ou un transfert depuis l’aéroport ne se réservent pas directement sur cette page. Donnez-nous la date et votre hébergement. Nous posons la question sur place et revenons vers vous.', cta: 'Demander un chef ou un transfert' },
  },
  },
  midnightSunPage: {
    facts: [{ value: '32', label: 'jours de soleil de minuit à Rovaniemi' }, { value: '24 heures', label: 'de lumière par jour autour de la Saint-Jean' }, { value: 'Du 22 mai au 22 juillet', label: 'le soleil ne se couche pas à Inari' }, { value: '68,9°N', label: 'Inari, notre destination la plus au nord' }],
    h2: 'À quoi ressemble la Laponie en été',
    reasons: [
    { title: 'Les nuits sont claires', body: 'Sous le toit de verre, vous voyez depuis le lit le ciel des nuits d’été. Demandez s’il y a des rideaux occultants si vous dormez mal avec de la lumière. Par précaution, emportez un masque de nuit.' },
    { title: 'Les lacs et les sentiers sont ouverts', body: 'En été, on peut randonner, pagayer et pêcher. Sur le lac Inari, vous pouvez faire une croisière autour de l’île d’Ukonsaari. Prenez une moustiquaire, car les moustiques sont nombreux au cœur de l’été.' },
    { title: 'Certains hébergements ouvrent en été', body: 'Aurora Village est ouvert toute l’année. Levin Iglut est fermé de début avril à fin août. Au Saaga, on peut louer un appartement en juin, mais le spa et les restaurants sont alors fermés.' },
    { title: 'Vous avez tout le jour et toute la nuit', body: 'Il fait clair même tard, vous pouvez donc partir après le dîner. Vous pouvez même monter sur un fjäll à minuit.' },
  ],
    summerCollection: { h2: 'Quels types de villas en été', lede: 'Ces quatre exemples vous aident à choisir le genre d’endroit où vous voulez dormir. Demandez-nous lesquels sont libres à vos dates.',
    cards: [
      { title: 'Cabane à toit de verre', copy: 'Le lit est sous le toit de verre, entouré de forêt verte. Convient bien à deux personnes.' },
      { title: 'Villa en rondins au bord d’un lac', copy: 'Vous pouvez chauffer le sauna et vous baigner depuis votre propre rive. Convient à une famille ou à un groupe d’amis.' },
      { title: 'Appartement au pied d’un fjäll', copy: 'Les sentiers de randonnée commencent tout près, et une cuisine à vous fait faire des économies. Un bon choix si vous comptez sortir tous les jours.' },
      { title: 'Suite en forêt', copy: 'Une grande fenêtre donne sur la forêt, et les services de l’hôtel sont tout près. Convient si vous ne voulez pas cuisiner.' },
    ] },
    planning: { h2: 'Comment préparer un voyage au soleil de minuit', p1: 'Choisissez d’abord vos dates. Le soleil de minuit dure environ un mois à Rovaniemi et deux à Inari. Vérifiez ensuite que l’hébergement est ouvert à ce moment-là.', p2: 'Nous conseillons de demander les dates d’été dès le début de l’année. Il vaut aussi la peine de demander plus tard, car des dates peuvent se libérer.', quoting: 'Vous pouvez déjà demander des dates pour l’été {year}' },
    inquiryTitle: 'Demander les dates d’été',
    inquiryBody: 'Indiquez-nous vos dates, le nombre de personnes et vos souhaits. Sous un jour ouvré, nous vous disons quels hébergements sont ouverts à cette période.',
  },
  inquiryPage: {
    h2: 'Dites-nous ce que vous imaginez',
    intro: 'Plus vous nous en dites, meilleures seront nos suggestions. Votre nom n’est pas nécessaire. Laissez une adresse e-mail pour que nous puissions vous répondre.',
    fields: { headcount: 'Combien êtes-vous', tripIntent: 'Quel genre de voyage', budget: 'Budget par nuit',
    datesLabel: 'Dates', datesHint: 'Par exemple du 14 au 21 février, ou cinq nuits début mars', datesPlaceholder: 'Facultatif',
    messageLabel: 'Autres souhaits', messageHint: 'Par exemple un chef privé, l’accessibilité, un régime particulier ou la photographie.',
    nameLabel: 'Nom (facultatif)', namePlaceholder: 'Vous pouvez laisser vide', emailLabel: 'Votre adresse e-mail', emailHint: 'Nous répondons à cette adresse. Sans elle, nous ne pouvons pas vous répondre.', emailPlaceholder: 'nom@exemple.fr' },
    options: {
    headcount: ['1–2 personnes', '3–4 personnes', '5–6 personnes', '7–10 personnes', 'Groupe plus important'],
    intent: ['Aurores, premier voyage en Laponie', 'Aurores, je suis déjà venu en Laponie', 'Soleil de minuit en été', 'Noël ou Nouvel An', 'Vacances en famille', 'Une fête', 'Voyage de noces ou séjour à deux', 'Autre chose, j’explique ci-dessous'],
    budget: ['Moins de 1 000 € / nuit', '1 000 – 2 500 € / nuit', '2 500 – 5 000 € / nuit', '5 000+ € / nuit', 'Tout le lieu pour notre groupe', 'Préfère ne pas dire'],
  },
    submit: 'Envoyer le message',
    sending: 'Envoi…',
    successH2: 'Merci, votre message est bien arrivé',
    successBody: 'Nous répondons sous un jour ouvré. Vous pouvez aussi nous écrire à',
    successFollowUp: '.',
    errorFallback: 'Votre message n’est pas parti. Écrivez-nous à',
    fallbackNotice: 'Le formulaire n’a pas fonctionné. Nous ouvrons votre messagerie pour que vous puissiez envoyer le message de là.',
    fineprint: 'Votre message part chiffré vers une seule boîte de réception en Finlande. Nous ne l’utilisons pas pour de la publicité.',
    trustStrip: [
    { title: 'Pas besoin de nom', body: 'Il nous suffit d’une adresse à laquelle répondre.' },
    { title: 'private@laplandvibes.com', body: 'Nous lisons les messages du lundi au vendredi. Une personne vous répond sous un jour ouvré.' },
    { title: 'Vos données restent chez nous', body: 'Nous ne donnons vos coordonnées à aucun hébergement sans votre accord.' },
  ],
  },
  aboutPage: {
    sections: [
    { title: 'Pourquoi cette collection existe', paragraphs: [
      'La Laponie compte beaucoup d’hôtels et de chalets, et les prix varient énormément. Quand une nuit coûte des centaines d’euros, on veut savoir à l’avance ce que l’on aura.',
      'C’est pourquoi nous tenons une courte liste de villas et de suites. Nous vous disons à combien de personnes elles conviennent, ce qu’on y trouve et comment s’y rendre.',
    ] },
    { title: 'Ce que ce site ne fait pas', paragraphs: [
      'Nous ne possédons pas de villas et ne prenons ni réservations ni paiements. Nous ne listons pas non plus tous les hébergements de Laponie. Vous trouverez l’offre complète sur notre site laplandstays.com.',
      'Certains liens de réservation nous rapportent une petite commission. Elle ne change ni votre prix ni ce que nous recommandons. Les publicités payées sont toujours signalées comme telles.',
    ] },
    { title: 'Qui s\'en occupe', paragraphs: [
      { type: 'link', pre: 'Le site est tenu par LaPeso Oy, en Laponie finlandaise. La même petite équipe s’occupe aussi de ', label: 'LaplandVibes', href: 'https://laplandvibes.com', post: ' et d’autres sites de voyage sur la Laponie.' },
      'Une personne lit votre message, et une personne vous répond. Si rien sur la liste ne convient à votre groupe, nous le disons franchement et proposons autre chose.',
    ] },
    { title: 'Deux types de voyage que nous ne prenons pas', paragraphs: [
      'Nous n’aidons pas pour les mariages de plus de 30 invités ni pour les événements d’entreprise qui demandent tout un complexe. Nous vous dirons volontiers qui en organise.',
    ] },
  ],
  },
  villaDetailPage: {
    sleeps: 'Personnes',
    viewRates: 'Voir les prix et les dates libres',
    orSendInquiry: 'Ou demandez-nous',
    readProfile: (name: string) => `En savoir plus sur ${name}`,
    inquiryBody: 'Indiquez-nous vos dates, le nombre de personnes et vos souhaits. Sous un jour ouvré, nous vous disons où voir le prix et ce qui vaut aussi le coup d’œil.',
  },
  contactPage: {
    eyebrow: 'Contact',
    h1: 'Une seule boîte, un seul opérateur.',
    cards: {
      private: {
        eyebrow: 'Préparer le voyage',
        body: 'Posez vos questions sur les hébergements, les dates et les prix. Nous répondons sous un jour ouvré.',
      },
      press: {
        eyebrow: 'Presse et partenaires',
        body: 'Pour les journalistes et les entreprises qui souhaitent travailler avec nous.',
      },
      deals: {
        eyebrow: 'Pour les propriétaires',
        body: 'Vous possédez ou louez une villa en Laponie ? Parlez-nous-en. Nous n’ajoutons à la liste qu’une partie des propositions.',
      },
      general: {
        eyebrow: 'Tout le reste',
        body: 'Remarques, erreurs et autres questions. La réponse peut prendre quelques jours.',
      },
    },
    privateCta: 'Demander des suggestions',
    operatorEyebrow: 'Qui tient le site',
    location: 'Laponie finlandaise. L’entreprise est enregistrée en Finlande.',
    aboutPre: 'En savoir plus sur la page ',
    aboutLabel: 'À propos',
    aboutPost: '.',
  },
  footerNote:
    'Nous avons lu les informations sur les sites des hébergements en décembre 2026. Certains liens de réservation nous rapportent une petite commission. Elle n’influence pas ce que nous recommandons.',
  footerPillars: [
    { name: 'Villas', href: '/villas' },
    { name: 'Suites', href: '/suites' },
    { name: 'Destinations', href: '/destinations' },
    { name: 'Excursions privées', href: '/experiences' },
    { name: 'Soleil de minuit', href: '/midnight-sun' },
    { name: 'Demander des suggestions', href: '/private-inquiry' },
  ],
}


export default fr
