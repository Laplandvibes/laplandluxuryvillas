import type { SiteCopy } from './types'

// 🔴 Yksi kerros (23.9.2026). Tassa tiedostossa oli literaalin JALKEEN toinen
// kerros (25 Object.assign- ja it.x = ... -lausetta), joka voitti ajossa aina:
// ylemman kerroksen muokkaus ei nakynyt sivulla (ansa osui kolmesti), ja
// prerenderoija, joka poimii merkkijonot TIEDOSTOSTA, tulosti samasta kappaleesta
// kaksi eri kaannosta hakukoneversioon. Kerrokset yhdistettiin koneellisesti ja
// lopullinen objekti todettiin identtiseksi. Muokkaa vain alla olevaa literaalia.

const it: SiteCopy = {
  nav: {
    villas: 'Ville', suites: 'Suite', destinations: 'Destinazioni', experiences: 'Escursioni private',
    midnightSun: 'Sole di mezzanotte', about: 'Chi siamo', privateInquiry: 'Chieda suggerimenti',
    openMenu: 'Apri il menù', closeMenu: 'Chiudi il menù',
  },
  cta: {
    browseCollection: 'Vedi le ville',
    beginPrivateInquiry: 'Chieda suggerimenti',
    fullCollection: 'Tutte le ville',
    readProfile: 'Scopra di più',
    viewRates: 'Vedi le tariffe',
    viewOptions: 'Vedi le opzioni',
    nearbyStays: "Altri alloggi nelle vicinanze",
    prevPhoto: "Foto precedente",
    nextPhoto: "Foto successiva",
    fullVillaCollection: 'Collezione completa di ville',
    sendAnother: 'Invia un altro messaggio',
    home: 'Home',
  },
  badges: {
    sleeps: 'Persone',
    arrival: 'Arrivo',
    aurora: 'Aurora',
  },
  photo: {
    "cropped": "ritagliata",
    "nellimLake": "L’aurora sopra il lago Inari, non l’hotel stesso",
    "heroSummer": 'Il sole di mezzanotte sopra un lago a Inari, con una collina boscosa sull’altra riva',
    "heroWinter": "Suite vetrate dell’Arctic TreeHouse Hotel su pali, tra i pini innevati di Rovaniemi",
    "heroAlt": {
      "aboutWinter": "Uno chalet in legno illuminato al crepuscolo a Levi, dopo la prima neve",
      "aboutSummer": "Betulle in foglia sopra il lago Kilpisjärvi, con chiazze di neve ancora sui fjäll della sponda opposta",
      "destinationsWinter": "Il Pallastunturi nella luce rosa di un mattino di febbraio, incorniciato da abeti brinati, con una piccola capanna ai suoi piedi",
      "destinationsSummer": "Il lago Kilpisjärvi in piena estate, con i fjäll della Norvegia sulla sponda opposta",
      "inquiryWinter": "Il lago Jerisjärvi ghiacciato a marzo, con dietro il fjäll boscoso di Haltioletto",
      "inquirySummer": "Sera di sole di mezzanotte sulla riva del fiume Teno, a Nuorgam",
      "suites": "Una coppia guarda l’aurora dal letto in un igloo di vetro dell’Apukka Resort, a Rovaniemi",
      "suitesWinter": "Un arco verde di aurora boreale sul lago Inari ghiacciato, in una sera di marzo",
      "suitesSummer": "Pendio di betulle illuminato dal sole sul fjäll Saana, sopra Kilpisjärvi, in piena estate",
      "midnightSun": "Il sole di mezzanotte alle 23:02 del 23 luglio su un tranquillo lago di fjäll a Tana, nel nord della Norvegia, a circa 20 km da Utsjoki dall’altra parte della valle del Teno",
      "villas": "Aurora boreale attraverso un tetto di vetro, vista dal letto",
      "experiences": "Aurora boreale verde sopra una fila di alberi scuri in una notte stellata"
    }
  },
  inquiry: {
    defaultTitle: 'Un modo più discreto di pianificare un viaggio in Lapponia',
    defaultBody: 'Ci dica le date, il numero di persone e che cosa si aspetta dal viaggio. Una persona legge il Suo messaggio e propone alloggi adatti entro un giorno lavorativo. Non serve un account.',
    inquireBtn: 'Chieda suggerimenti',
    emailLabel: 'private@laplandvibes.com',
    badges: { anonymous: 'Il nome non serve', reply: 'Risposta entro un giorno lavorativo', rates: 'Prenota direttamente con la struttura' },
  },
  midnightSunBand: {
    h2: 'Quali ville sono aperte in estate?',
    body: 'D’estate attraverso il tetto di vetro si vede un cielo notturno luminoso. I laghi sono liberi dal ghiaccio e si può camminare nel bosco. Non tutte le strutture sono aperte d’estate, quindi controlli prima di prenotare i voli.',
    primary: 'Legga dell’estate in Lapponia',
  },
  affiliateDisclosure: {
    full: 'Questa pagina contiene link pubblicitari. Se prenota tramite uno di essi, LaplandLuxuryVillas riceve una commissione. Il Suo prezzo non cambia.',
  },
  pageHero: {
    home: {
      eyebrow: '{nFig} alloggi, {mFig} destinazioni',
      title: 'Ville di lusso in Lapponia',
      lede: "{n} alloggi scelti in {m} destinazioni della Lapponia. Molti hanno un tetto di vetro o una grande finestra da cui si vede il cielo dal letto. Prenota sempre direttamente con la struttura.",
      primary: 'Vedi le ville',
      secondary: 'Chiedi una proposta',
    },
    villas: {
      title: 'Ville di lusso in Finlandia',
      lede: 'Qui trova chalet con tetto di vetro, suite e un appartamento a Ylläs. Filtri l’elenco per tipo di alloggio. Se non sa quale scegliere, ci dica le date e il numero di persone e Le daremo dei suggerimenti.',
    },
    suites: { title: 'Suite di design in Lapponia', lede: 'Suite e chalet con tetto di vetro adatti a due persone. In alcuni c’è posto anche per due bambini. Controlli il numero di ospiti sulla pagina dell’alloggio prima di prenotare.' },
    destinations: { title: 'Dove dormire in Lapponia', lede: 'Scelga prima il luogo e poi la villa. Più si va a nord, più spesso si vede l’aurora. Rovaniemi è la più facile da raggiungere in aereo. A Levi e Ylläs si può sciare.' },
    experiences: { title: 'Tour privati in Lapponia', lede: 'Quasi tutte queste escursioni si fanno solo con il Suo gruppo. Il prezzo e le date libere sono sulla pagina di prenotazione. Controlli lì anche il punto di partenza.' },
    midnightSun: {
      title: 'Sole di mezzanotte in Lapponia',
      lede: 'Durante il sole di mezzanotte il sole non tramonta mai. Più si va a nord, più a lungo dura. Non tutte le strutture sono aperte d’estate, quindi chieda le date per tempo.',
      primary: 'Chieda le date di giugno', secondary: 'Vedi le ville',
    },
    inquiry: { title: 'Richiesta privata', lede: 'Ci dica le date, il numero di persone e che cosa si aspetta dal viaggio. Rispondiamo entro un giorno lavorativo.' },
    about: { title: 'Chi c’è dietro e che cosa non facciamo', lede: 'Nel nostro elenco ci sono {n} alloggi nella Lapponia finlandese. Prenota sempre direttamente con la struttura. Non diamo mai i Suoi contatti a nessuno senza il Suo permesso.' },
  },
  home: {
    packages: {
      "h2": 'Tre settimane in Lapponia, pianificate fino all’ultima sera',
      "lede": "Ogni settimana comprende un alloggio, un’auto a noleggio e un’escursione che conviene prenotare prima di partire. Ogni cosa si prenota a parte, sul sito della rispettiva azienda. I prezzi delle auto compaiono quando inserisce le date.",
      "stay": "Dove dorme",
      "car": "Come si sposta",
      "night": "Da prenotare prima di partire",
      "carFrom": "Auto a noleggio {airport}",
      "ctaCar": "Scopra i prezzi delle auto",
      "ctaNight": "Scopra l’escursione",
      "ctaNightInquiry": "Chieda a noi",
      "items": [
        {
          "title": "Una settimana di aurore a Saariselkä",
          "season": "Da settembre a marzo",
          "airport": "dall’aeroporto di Ivalo",
          "story": [
            "Lo Star Arctic Hotel si trova sul fjäll Kaunispää. Nella Scenic View Suite si dorme nel soppalco, accanto a una grande finestra. Chieda una suite sul lato nord se vuole cercare l’aurora dal letto.",
            "Dall’aeroporto di Ivalo a Saariselkä ci vuole circa mezz’ora in auto. Con la propria auto, la sera ci si può allontanare dalle luci del paese. Conviene prenotare il tour fotografico già prima di partire."
          ],
          "night": "Tour fotografico privato dell’aurora"
        },
        {
          "title": "Una settimana di Natale a Rovaniemi",
          "season": "Da dicembre a gennaio",
          "airport": "dall’aeroporto di Rovaniemi",
          "story": [
            "L’Arctic TreeHouse Hotel è nel bosco, a pochi passi dal Villaggio di Babbo Natale. Le suite hanno una grande parete di vetro rivolta a nord. La colazione è inclusa.",
            "In auto si raggiungono Ounasvaara, la riva del fiume e il parco faunistico di Ranua. Su richiesta l’hotel organizza anche cene all’aperto con uno chef privato. Ci indichi una data e chiederemo per Lei."
          ],
          "night": "Cena con chef privato"
        },
        {
          "title": "Sole di mezzanotte a Kakslauttanen e sul lago Inari",
          "season": "Giugno",
          "airport": "dall’aeroporto di Ivalo",
          "story": [
            "A giugno a Kakslauttanen il sole non tramonta. La camera del Kelo-Glass Igloo ha il tetto di vetro, quindi porti una mascherina per dormire. Lo chalet ha anche la propria sauna, un camino e un angolo cottura.",
            "Sul lago Inari si può fare una crociera intorno a Ukonsaari, isola sacra per i Sami. La barca parte accanto al museo Siida. Si può chiedere anche l’intera barca per il proprio gruppo."
          ],
          "night": "Crociera sul lago Inari intorno a Ukonsaari"
        }
      ]
    },
    philosophy: { h2: 'Noi verifichiamo e proponiamo. Lei prenota direttamente presso la struttura.',
    items: [
      { title: 'Informazioni dal sito della struttura', body: 'Nell’elenco ci sono {n} alloggi. Abbiamo letto le informazioni sui siti delle strutture stesse. Se qualcosa cambia, lo correggiamo.' },
      { title: 'Suggerimenti entro un giorno lavorativo', body: 'Ci dica le date, il numero di persone e i Suoi desideri. Proponiamo alloggi adatti a voi. Non costa nulla e non obbliga a prenotare.' },
      { title: 'Il prezzo lo decide la struttura', body: 'Il link porta alla pagina di prenotazione, dove vede il prezzo per le Sue date. Se online non c’è un prezzo, lo chieda alla struttura. Noi non accettiamo né pagamenti né prenotazioni.' },
    ] },
    signature: { h2: 'Le ville in Lapponia che consigliamo più spesso', lede: 'Cominci da qui se non sa ancora in quale parte della Lapponia andare. Ogni pagina dice per quante persone è adatto l’alloggio e che cosa offre.' },
    destinations: { h2: 'In quale zona della Lapponia soggiornare' },
  },
  villasPage: {
    leadTitle: 'Che cosa contiene questa selezione',
    leadP1: 'Ogni scheda descrive un tipo di camera e non l’intero hotel. Così sa esattamente che cosa prenota. Quasi tutte le strutture hanno anche altre camere, che trova sulla pagina di prenotazione.',
    filters: { all: 'Tutte', glassRoof: 'Tetto in vetro', designerSuite: 'Suite di design', alpineChalet: 'Appartamento ai piedi del fjäll', lakeside: 'Sul lago' },
    noVillas: 'Al momento in questo gruppo non ci sono alloggi. Li veda tutti o chieda suggerimenti.',
    inquiryTitle: 'Non trova ciò che cerca?',
    inquiryBody: 'Ci dica che cosa cerca. Possiamo proporre anche alloggi che non sono in questo elenco.',
  },
  suitesPage: {
    intro: { p1Pre: 'In questa pagina ci sono due tipi di camere. Il primo è la ', designerSuite: 'suite di design', p1Mid: ', con una grande finestra o una parete di vetro affacciata sul bosco o sul fjäll. Il secondo è lo ', glassRoof: 'chalet con tetto di vetro', p1Post: ', da cui si vede il cielo direttamente dal letto.' },
    inquiryTitle: 'Prenotare due suite, o un piano privato?',
    inquiryBody: 'In alcune strutture si possono collegare due suite vicine. Ci dica le date e il numero di persone e verificheremo che cosa è possibile.',
  },
  destinationsPage: {
    leadTitle: 'Cinque luoghi, cinque cieli diversi',
    leadP1: 'Inari e Saariselkä sono le più a nord, e per entrambe si vola a Ivalo. Rovaniemi è una città, con il maggior numero di ristoranti e servizi. A Levi le piste cominciano proprio accanto al paese. Ylläs ha due piccoli paesi e tante piste da fondo.',
    leadP2: 'La pagina di ogni destinazione dice in quale aeroporto atterrare e quanto è lontano. Vede anche quando le notti sono buie e quali alloggi ci sono nella zona.',
    destinationLabel: 'Destinazione',
  },
  destinationPage: {
    arrival: 'Come arrivare',
    aurora: 'Aurora',
    highlights: 'Che cosa c’è qui',
    fullCollection: 'Tutte le ville',
    inquiryBody: 'Ci dica le date, il numero di persone e i Suoi desideri. Proponiamo alloggi adatti entro un giorno lavorativo.',
  },
  experiencesPage: {
    sections: {
      aurora: { title: 'Aurora', intro: 'Nessuno può promettere l’aurora, perché si vede solo con il cielo buio e sereno. In un’escursione privata la guida può andare dove il cielo è limpido. La prenoti all’inizio del viaggio, così ha il tempo di riprovare.' },
    wilderness: { title: 'Natura selvaggia', intro: 'Motoslitte, renne, un villaggio di neve, un safari al granchio reale e una crociera sul rompighiaccio. Le escursioni durano da qualche ora a un giorno intero. Chieda i limiti di età per i bambini piccoli prima di prenotare.' },
    other: { title: 'Altre uscite private', intro: 'Qui può prenotare un fotografo per il fidanzamento o per dopo le nozze. L’altra possibilità è un viaggio in auto di quattro giorni da Rovaniemi alla costa norvegese.' },
    onRequest: { title: 'Chef e transfer. Chiediamo noi per Lei', intro: 'Uno chef privato o un transfer dall’aeroporto non si prenotano direttamente da questa pagina. Ci dica la data e l’alloggio. Chiediamo alla struttura e Le rispondiamo.', cta: 'Chieda di chef o transfer' },
  },
  },
  midnightSunPage: {
    facts: [{ value: '32', label: 'giorni di sole di mezzanotte a Rovaniemi' }, { value: '24 ore', label: 'di luce al giorno intorno a mezza estate' }, { value: 'Dal 22 maggio al 22 luglio', label: 'il sole non tramonta a Inari' }, { value: '68,9°N', label: 'Inari, la nostra destinazione più a nord' }],
    h2: 'Com’è la Lapponia in estate',
    reasons: [
    { title: 'Le notti sono luminose', body: 'Sotto il tetto di vetro vede dal letto il cielo delle notti d’estate. Chieda se ci sono tende oscuranti se dorme male con la luce. Per sicurezza metta in valigia una mascherina.' },
    { title: 'Laghi e sentieri sono aperti', body: 'D’estate si può camminare, pagaiare e pescare. Sul lago Inari si può fare una crociera intorno all’isola di Ukonsaari. Porti una zanzariera, perché a mezza estate le zanzare sono tante.' },
    { title: 'Alcune strutture sono aperte d’estate', body: 'Aurora Village è aperto tutto l’anno. Levin Iglut è chiuso da inizio aprile a fine agosto. Al Saaga a giugno si può affittare un appartamento, ma la spa e i ristoranti sono chiusi.' },
    { title: 'Ha a disposizione giorno e notte', body: 'C’è luce anche tardi, quindi si può partire dopo cena. Volendo, si può salire su un fjäll a mezzanotte.' },
  ],
    summerCollection: { h2: 'Quali tipi di ville ci sono in estate', lede: 'Questi quattro esempi aiutano a scegliere il tipo di posto in cui dormire. Ci chieda quali sono liberi nelle Sue date.',
    cards: [
      { title: 'Chalet con tetto di vetro', copy: 'Il letto è sotto il tetto di vetro, con il bosco verde tutto intorno. Adatto a due persone.' },
      { title: 'Villa in tronchi sul lago', copy: 'Si può scaldare la sauna e fare il bagno dalla propria riva. Adatta a una famiglia o a un gruppo di amici.' },
      { title: 'Appartamento ai piedi di un fjäll', copy: 'I sentieri cominciano vicino, e con la propria cucina si risparmia. Una buona scelta se pensa di stare fuori ogni giorno.' },
      { title: 'Suite nel bosco', copy: 'Una grande finestra dà sul bosco, e i servizi dell’hotel sono vicini. Adatta se non vuole cucinare.' },
    ] },
    planning: { h2: 'Come organizzare un viaggio al sole di mezzanotte', p1: 'Scelga prima le date. Il sole di mezzanotte dura circa un mese a Rovaniemi e due a Inari. Poi verifichi che la struttura sia aperta in quel periodo.', p2: 'Consigliamo di chiedere le date estive già all’inizio dell’anno. Vale la pena chiedere anche più tardi, perché qualche data può liberarsi.', quoting: 'Può già chiedere le date per l’estate {year}' },
    inquiryTitle: 'Chieda le date estive',
    inquiryBody: 'Ci dica le date, il numero di persone e i Suoi desideri. Entro un giorno lavorativo Le diciamo quali strutture sono aperte.',
  },
  inquiryPage: {
    h2: 'Ci dica cosa sta immaginando',
    intro: 'Più ci racconta, migliori saranno i nostri suggerimenti. Il nome non serve. Lasci un indirizzo e-mail, così possiamo rispondere.',
    fields: { headcount: 'Quanti siete', tripIntent: 'Che tipo di viaggio', budget: 'Budget per notte',
    datesLabel: 'Date', datesHint: 'Per esempio dal 14 al 21 febbraio, o cinque notti a inizio marzo', datesPlaceholder: 'Opzionale',
    messageLabel: 'Altri desideri', messageHint: 'Per esempio chef privato, accessibilità, dieta particolare o fotografia.',
    nameLabel: 'Nome (opzionale)', namePlaceholder: 'Può lasciarlo vuoto', emailLabel: 'Il Suo indirizzo e-mail', emailHint: 'Rispondiamo a questo indirizzo. Senza, non possiamo risponderLe.', emailPlaceholder: 'nome@esempio.it' },
    options: {
    headcount: ['1–2 persone', '3–4 persone', '5–6 persone', '7–10 persone', 'Gruppo più ampio'],
    intent: ['Aurora, primo viaggio in Lapponia', 'Aurora, sono già stato in Lapponia', 'Sole di mezzanotte d’estate', 'Natale o Capodanno', 'Vacanza in famiglia', 'Una festa', 'Luna di miele o viaggio di coppia', 'Altro, lo spiego sotto'],
    budget: ['Sotto i 1.000 € / notte', '1.000 – 2.500 € / notte', '2.500 – 5.000 € / notte', '5.000+ € / notte', 'Tutta la struttura per il nostro gruppo', 'Preferisco non dire'],
  },
    submit: 'Invia il messaggio',
    sending: 'Invio…',
    successH2: 'Grazie, abbiamo ricevuto il Suo messaggio',
    successBody: 'Rispondiamo entro un giorno lavorativo. Può anche scriverci a',
    successFollowUp: '.',
    errorFallback: 'Il messaggio non è partito. Ci scriva a',
    fallbackNotice: 'Il modulo non ha funzionato. Apriamo la Sua posta, così può inviare il messaggio da lì.',
    fineprint: 'Il messaggio viaggia cifrato verso un’unica casella di posta in Finlandia. Non lo usiamo per la pubblicità.',
    trustStrip: [
    { title: 'Il nome non serve', body: 'Ci basta un indirizzo a cui rispondere.' },
    { title: 'private@laplandvibes.com', body: 'Leggiamo i messaggi dal lunedì al venerdì. Una persona risponde entro un giorno lavorativo.' },
    { title: 'I Suoi dati restano da noi', body: 'Non diamo i Suoi contatti a nessuna struttura senza il Suo permesso.' },
  ],
  },
  aboutPage: {
    sections: [
    { title: 'Perché esiste questa collezione', paragraphs: [
      'In Lapponia ci sono molti hotel e chalet, e i prezzi variano parecchio. Quando una notte costa centinaia di euro, si vuole sapere prima che cosa si ottiene.',
      'Per questo teniamo un breve elenco di ville e suite. Diciamo per quante persone sono adatte, che cosa offrono e come arrivarci.',
    ] },
    { title: 'Cosa non fa questo sito', paragraphs: [
      'Non possediamo ville e non accettiamo né prenotazioni né pagamenti. Non elenchiamo nemmeno ogni alloggio della Lapponia. L’offerta completa è sul nostro sito laplandstays.com.',
      'Da alcuni link di prenotazione riceviamo una piccola commissione. Non cambia il Suo prezzo né quello che consigliamo. Gli annunci a pagamento sono sempre segnalati come tali.',
    ] },
    { title: 'Chi lo gestisce', paragraphs: [
      { type: 'link', pre: 'Il sito è gestito da LaPeso Oy, nella Lapponia finlandese. Lo stesso piccolo team cura anche ', label: 'LaplandVibes', href: 'https://laplandvibes.com', post: ' e altri siti di viaggio sulla Lapponia.' },
      'Una persona legge il Suo messaggio e una persona risponde. Se nell’elenco non c’è nulla di adatto al Suo gruppo, lo diciamo con franchezza e proponiamo altro.',
    ] },
    { title: 'Due tipi di viaggio che non accettiamo', paragraphs: [
      'Non aiutiamo con matrimoni di oltre 30 invitati né con eventi aziendali che richiedono un intero resort. Le diremo volentieri chi li organizza.',
    ] },
  ],
  },
  villaDetailPage: {
    sleeps: 'Persone',
    viewRates: 'Veda prezzi e date libere',
    orSendInquiry: 'Oppure chieda a noi',
    readProfile: (name: string) => `Scopra di più su ${name}`,
    inquiryBody: 'Ci dica le date, il numero di persone e i Suoi desideri. Entro un giorno lavorativo Le diciamo dove vedere il prezzo e che altro vale la pena guardare.',
  },
  contactPage: {
    eyebrow: 'Contatti',
    h1: 'Una casella, un operatore.',
    cards: {
      private: {
        eyebrow: 'Organizzare il viaggio',
        body: 'Chieda di alloggi, date e prezzi. Rispondiamo entro un giorno lavorativo.',
      },
      press: {
        eyebrow: 'Stampa e partner',
        body: 'Per giornalisti e aziende che vogliono lavorare con noi.',
      },
      deals: {
        eyebrow: 'Per chi affitta',
        body: 'Possiede o affitta una villa in Lapponia? Ce ne parli. Aggiungiamo all’elenco solo una parte delle proposte.',
      },
      general: {
        eyebrow: 'Tutto il resto',
        body: 'Commenti, errori e altre domande. La risposta può richiedere qualche giorno.',
      },
    },
    privateCta: 'Chieda suggerimenti',
    operatorEyebrow: 'Chi gestisce il sito',
    location: 'Lapponia finlandese. L’azienda è registrata in Finlandia.',
    aboutPre: 'Scopra di più alla pagina ',
    aboutLabel: 'Chi siamo',
    aboutPost: '.',
  },
  footerNote:
    'Abbiamo letto le informazioni sui siti delle strutture a dicembre 2026. Da alcuni link di prenotazione riceviamo una piccola commissione. Non influisce su quello che consigliamo.',
  footerPillars: [
    { name: 'Ville', href: '/villas' },
    { name: 'Suite', href: '/suites' },
    { name: 'Destinazioni', href: '/destinations' },
    { name: 'Escursioni private', href: '/experiences' },
    { name: 'Sole di mezzanotte', href: '/midnight-sun' },
    { name: 'Chieda suggerimenti', href: '/private-inquiry' },
  ],
}

export default it
