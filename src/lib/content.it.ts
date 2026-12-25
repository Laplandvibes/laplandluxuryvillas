import type { Villa } from './villas';
import type { Destination } from './destinations';
import type { Experience } from './experiences';

type VillaOv = Partial<Pick<Villa, 'tagline' | 'copy' | 'signature'>>;
type DestOv = Partial<Pick<Destination, 'position' | 'copy' | 'highlights' | 'arrival' | 'auroraNote'>>;
type ExpOv = Partial<Pick<Experience, 'hook' | 'copy' | 'available'>>;

const overlay: { villas: Record<string, VillaOv>; destinations: Record<string, DestOv>; experiences: Record<string, ExpOv> } = {
  villas: {
    'kakslauttanen-glass-igloo-suite': {
      tagline: 'Uno chalet in tronchi di pino kelo con il tetto di vetro sopra la camera. Ha la propria sauna e un camino.',
      copy: [
        'Il Kelo-Glass Igloo è metà chalet in tronchi e metà igloo di vetro. In camera si guarda il cielo attraverso il tetto di vetro. La parte in tronchi ha un camino, una sauna privata e un angolo cottura. Ospita fino a sei persone.',
        'Kakslauttanen è a sud di Saariselkä e l’aeroporto più vicino è Ivalo. Nel resort ci sono un ristorante e una sauna a fumo. Il parcheggio è gratuito. Chieda quanto costa il transfer dall’aeroporto prima di prenotare.',
      ],
      signature: [
        'Tetto di vetro sopra la camera',
        'Sauna privata nello chalet',
        'Camino e angolo cottura',
        'Posto per sei persone al massimo',
        'Pareti in tronchi di pino kelo',
        'Parcheggio gratuito',
      ],
    },
    'arctic-treehouse-suite': {
      tagline: 'Una suite spaziosa nel bosco a Rovaniemi. Ha la propria sauna e una terrazza vetrata con camino.',
      copy: [
        'L’ArcticScene Executive Suite ha camera e soggiorno separati. Il letto è largo 180 cm, e i letti aggiunti ospitano altre tre persone. Dalla sauna si vede il bosco, e sulla terrazza vetrata ci si può sedere accanto al camino.',
        'Al Villaggio di Babbo Natale si arriva a piedi. La colazione al ristorante Rakas è inclusa, e si può prendere in prestito l’attrezzatura per stare all’aperto. Il check-in è alle 16 e il check-out alle 11.',
      ],
      signature: [
        'Camera e soggiorno separati',
        'Sauna privata e vasca',
        'Terrazza vetrata con camino',
        'Letti aggiunti per tre',
        'Colazione al ristorante Rakas inclusa',
        'Villaggio di Babbo Natale raggiungibile a piedi',
      ],
    },
    'aurora-village-glass-cabin': {
      tagline: 'Uno chalet con tetto di vetro a Ivalo, a circa 15 minuti d’auto dall’aeroporto.',
      copy: [
        'Lo chalet è di 28 metri quadrati. È pensato per due ma ospita fino a quattro persone. Il tetto di vetro è riscaldato, quindi la neve non vi si ferma. Ci sono un bagno privato con doccia e tende oscuranti.',
        'La colazione è inclusa tutto l’anno. Una cena di tre portate è inclusa dal 1° settembre al 10 aprile. Da dicembre a marzo l’età minima è di 12 anni. Un’app avvisa quando compare l’aurora.',
      ],
      signature: [
        'Letto sotto un tetto di vetro riscaldato',
        '28 metri quadrati, fino a quattro ospiti',
        'Bagno privato con doccia',
        'Tende oscuranti',
        'Colazione tutto l’anno',
        'Saune, idromassaggio e ciaspole per gli ospiti',
      ],
    },
    'levin-iglut-golden-crown': {
      tagline: 'Igloo di vetro sul pendio di Utsuvaara, a dieci chilometri dal paese di Levi.',
      copy: [
        'Gli igloo di vetro sono 27, a 340 metri di altitudine. Alcuni guardano sulla valle e altri sul bosco. Il Suite Igloo è di 53 metri quadrati e ha un idromassaggio privato in terrazza. Ospita due adulti e due bambini.',
        'Per raggiungere le piste e i ristoranti del paese serve un’auto o un passaggio. La colazione è inclusa, e il ristorante sul posto si chiama Utsu. Gli igloo sono aperti da fine agosto a inizio aprile.',
      ],
      signature: [
        'Vista sulla valle o sul bosco',
        'Dieci chilometri fino al paese di Levi',
        'Ristorante Utsu sul posto',
        'Idromassaggio sulla terrazza del Suite Igloo',
        'Colazione inclusa',
        'Aperto da fine agosto a inizio aprile',
      ],
    },
    'wilderness-hotel-nellim-aurora-bubble': {
      tagline: 'Uno chalet con tetto di vetro nel paese di Nellim, vicino al lago Inari.',
      copy: [
        'Nell’Aurora Cabin il letto è sotto un tetto di vetro aperto verso nord. Il riscaldamento tiene il vetro libero dalla neve. Ci sono un letto matrimoniale, un divano letto e un bagno privato con doccia.',
        'La stagione invernale va da fine novembre a inizio aprile. L’hotel organizza escursioni, a cui i bambini possono partecipare dai quattro anni. Il parcheggio è gratuito.',
      ],
      signature: [
        'Tetto di vetro proprio sopra il letto',
        'Il tetto si apre verso nord',
        'Letto matrimoniale e divano letto',
        'Bagno privato con doccia',
        'Escursioni organizzate dall’hotel',
        'Parcheggio gratuito',
      ],
    },
    'star-arctic-suite': {
      tagline: 'Una suite su due piani sul fjäll Kaunispää a Saariselkä. Il letto è nel soppalco, accanto a una grande finestra.',
      copy: [
        'La Scenic View Suite è di 30 metri quadrati. Nel soppalco ci sono il letto e una finestra a nord, al piano di sotto un divano letto e una finestra a sud. Ospita due adulti e due bambini fino a 11 anni. Le scale del soppalco sono ripide.',
        'Se vuole una sauna privata, guardi la Sauna Suite o l’Aurora Sauna Suite dell’hotel. Le uscite con husky e renne partono dal Wilderness Center dell’hotel, a circa 15 minuti d’auto.',
      ],
      signature: [
        'Finestra del soppalco a nord',
        'Balcone privato',
        '30 metri quadrati su due piani',
        'Due adulti e due bambini',
        'Finestra del piano di sotto a sud',
        'Scale ripide per il soppalco',
      ],
    },
    'lapland-hotels-saaga-apartment': {
      tagline: 'Un appartamento tutto Suo a Ylläsjärvi, a 300 metri dalla cabinovia.',
      copy: [
        'Lapland Hotels Saaga affitta appartamenti da una a otto persone. Sono nel terreno dell’hotel o a circa 300 metri. Gli appartamenti hanno la propria sauna, e le piste sud di Ylläs sono subito accanto.',
        'Colazione, biancheria da letto e pulizia finale sono incluse. La spa dell’hotel si paga a parte. A inizio estate e a fine autunno si affittano solo gli appartamenti, e la spa e i ristoranti sono chiusi.',
      ],
      signature: [
        'Cabinovia a 300 metri',
        'Appartamenti per 1–8 persone',
        'Sauna privata',
        'Spa dell’hotel a pagamento',
        'Lo skibus ferma all’hotel',
        'Tre ristoranti nell’hotel',
      ],
    },
    'apukka-resort-aurora-cabin': {
      tagline: 'Un igloo di vetro all’Apukka Resort di Rovaniemi, con bagno privato e tetto di vetro riscaldato.',
      copy: [
        'L’Aurora Cabin è un igloo di vetro di 24 metri quadrati. Ha due letti singoli che si possono unire e un divano letto. Possono dormirci al massimo quattro persone. Per le famiglie più numerose c’è il modello Family per sei.',
        'Husky e renne sono sul posto, quindi si parte in escursione senza auto. In riva al lago ci sono saune prenotabili da inizio settembre a inizio aprile. Il resort ha i propri ristoranti.',
      ],
      signature: [
        'Tetto di vetro riscaldato',
        '24 metri quadrati, fino a quattro ospiti',
        'Bagno privato',
        'Tende tutto intorno',
        'Husky e renne sul posto',
        'Sauna sul lago, prenotabile dall’autunno alla primavera',
      ],
    },
  },
  destinations: {
    'saariselka': {
      position: 'Un piccolo paese tra i fjäll, accanto al parco nazionale Urho Kekkonen. L’aeroporto è a Ivalo.',
      copy: [
        'Da Saariselkä si entra a piedi o con gli sci direttamente nel parco nazionale Urho Kekkonen. Ci sono diversi alloggi con tetto di vetro. Lo Star Arctic Hotel è sul fjäll Kaunispää e Kakslauttanen a sud del paese.',
        'Il paese è piccolo e si gira a piedi. L’aeroporto di Ivalo è a 25 chilometri, circa mezz’ora d’auto. Se alloggia fuori dal paese, prenoti un transfer o noleggi un’auto.',
      ],
      highlights: [
        'Gli chalet in tronchi con tetto di vetro di Kakslauttanen',
        'Lo Star Arctic Hotel sul fjäll Kaunispää',
        'Il parco nazionale Urho Kekkonen comincia ai margini del paese',
        'L’aeroporto di Ivalo a mezz’ora d’auto',
      ],
      arrival: 'L’aeroporto di Ivalo (IVL) è a 25 chilometri. In auto ci vuole circa mezz’ora.',
      auroraNote: 'Alla latitudine di Sodankylä l’aurora si vede in media una notte buia e serena su due. Dalla cima di un fjäll si guarda lontano verso nord. Si allontani a piedi dalle luci del paese e vedrà di più.',
    },
    'inari': {
      position: 'La nostra destinazione più a nord, con il lago Inari, la cultura sami e un cielo invernale buio.',
      copy: [
        'Il paese di Inari è sulla riva del lago Inari. Il lago ha più di 3.000 isole. Inari è anche il centro della cultura sami in Finlandia, e il museo Siida è un buon posto per conoscerla.',
        'Gli alloggi del nostro elenco sono fuori dal paese. Aurora Village è a Ivalo e il Wilderness Hotel Nellim nel paese di Nellim. Le distanze sono grandi, quindi serve un’auto o un transfer prenotato in anticipo.',
      ],
      highlights: [
        'Gli chalet con tetto di vetro di Aurora Village a Ivalo',
        'Il Wilderness Hotel Nellim nel paese di Nellim',
        'Siida, il museo sami, e il suo museo all’aperto',
        'Il lago Inari, oltre 3.000 isole e crociere d’estate',
      ],
      arrival: 'L’aeroporto di Ivalo (IVL) è a 50 chilometri dal paese di Inari. In auto ci vogliono circa 45 minuti.',
      auroraNote: 'Più si va a nord, più spesso si vede l’aurora. Inari si trova tra Sodankylä e Utsjoki. Sul ghiaccio del lago si vede un cielo ampio senza alberi, ma chieda prima se il ghiaccio regge.',
    },
    'rovaniemi': {
      position: 'La capitale della Lapponia, facile da raggiungere in aereo. Suite e igloo di vetro nel bosco fuori città.',
      copy: [
        'A Rovaniemi ci sono voli quotidiani da Helsinki e voli diretti da molte città europee. L’aeroporto è a circa dieci chilometri dal centro. In taxi o in auto ci vogliono 10–15 minuti.',
        'L’Arctic TreeHouse Hotel è a pochi passi dal Villaggio di Babbo Natale. All’Apukka Resort husky e renne sono sul posto. Rovaniemi è adatta alle famiglie e a un viaggio breve.',
      ],
      highlights: [
        'L’Arctic TreeHouse Hotel vicino al Villaggio di Babbo Natale',
        'Gli igloo di vetro dell’Apukka Resort',
        'Aeroporto a 10–15 minuti dal centro',
      ],
      arrival: 'L’aeroporto di Rovaniemi (RVN) è a circa dieci chilometri dal centro. In auto ci vogliono 10–15 minuti.',
      auroraNote: 'Rovaniemi è la nostra destinazione più a sud, quindi qui l’aurora si vede meno spesso che a Inari. Anche le luci della città disturbano. Alloggi nel bosco o la sera partecipi a un’uscita guidata.',
    },
    'levi': {
      position: 'Una località sciistica dove piste, ristoranti e hotel sono nello stesso paese. Gli igloo di vetro sono fuori dal paese.',
      copy: [
        'A Levi può lasciare l’auto parcheggiata, perché piste, negozi e ristoranti sono a pochi passi l’uno dall’altro. La stagione sciistica comincia a ottobre e dura fino a inizio maggio. Ci sono circa 230 chilometri di piste da fondo.',
        'Nel nostro elenco c’è Levin Iglut, a dieci chilometri dal paese, sul pendio di Utsuvaara. È una buona scelta se vuole tranquillità e un cielo buio. Se vuole uscire di casa con gli sci ai piedi, alloggi in paese.',
      ],
      highlights: [
        'Levin Iglut sul pendio di Utsuvaara',
        'Le piste proprio accanto al paese',
        'Circa 230 chilometri di piste da fondo, 28 illuminati',
        'Aeroporto di Kittilä a 15 chilometri',
      ],
      arrival: 'L’aeroporto di Kittilä (KTT) è a 15 chilometri. In auto ci vogliono circa 20 minuti.',
      auroraNote: 'Le luci del paese e delle piste disturbano chi cerca l’aurora. La sera si allontani di qualche chilometro o scelga un alloggio fuori dal paese. Alla latitudine di Sodankylä l’aurora si vede in media una notte buia e serena su due.',
    },
    'yllas': {
      position: 'Due piccoli paesi sui lati opposti del fjäll, accanto al parco nazionale Pallas-Yllästunturi.',
      copy: [
        'Ylläs ha più di 60 piste. Le più lunghe superano i tre chilometri e, secondo Ylläs, sono le più lunghe della Finlandia. Äkäslompolo è su un lato del fjäll e Ylläsjärvi sull’altro, quindi scelga prima il paese.',
        'Ci sono circa 300 chilometri di piste da fondo, di cui oltre 30 illuminati. L’appartamento del nostro elenco è a Ylläsjärvi, vicino alla cabinovia. È adatto se vuole cucinare e arrivare in fretta sulle piste.',
      ],
      highlights: [
        'Il parco nazionale Pallas-Yllästunturi accanto al fjäll',
        'Äkäslompolo e Ylläsjärvi, paesi sui lati opposti del fjäll',
        'Oltre 60 piste, le più lunghe di più di tre chilometri',
        'Circa 300 chilometri di piste da fondo, oltre 30 illuminati',
      ],
      arrival: 'Dall’aeroporto di Kittilä (KTT) ci sono 35 chilometri fino a Ylläsjärvi e 50 fino ad Äkäslompolo. Fino ad Äkäslompolo ci vogliono circa 50 minuti d’auto.',
      auroraNote: 'I paesi sono piccoli, quindi il buio è vicino. Con il cielo sereno vada lungo una pista da fondo o in riva al lago. Alla latitudine di Sodankylä l’aurora si vede in media una notte buia e serena su due.',
    },
  },
  experiences: {
  },
};

export default overlay;
