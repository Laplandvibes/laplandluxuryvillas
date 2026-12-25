import type { Villa } from './villas';
import type { Destination } from './destinations';
import type { Experience } from './experiences';

type VillaOv = Partial<Pick<Villa, 'tagline' | 'copy' | 'signature'>>;
type DestOv = Partial<Pick<Destination, 'position' | 'copy' | 'highlights' | 'arrival' | 'auroraNote'>>;
type ExpOv = Partial<Pick<Experience, 'hook' | 'copy' | 'available'>>;

const overlay: { villas: Record<string, VillaOv>; destinations: Record<string, DestOv>; experiences: Record<string, ExpOv> } = {
  villas: {
    'kakslauttanen-glass-igloo-suite': {
      tagline: 'En stuga av kelotimmer med glastak över sovrummet. Stugan har också egen bastu och öppen spis.',
      copy: [
        'Kelo-Glass Igloo är till hälften timmerstuga och till hälften glasiglo. I sovrummet ser du himlen genom glastaket, och i timmerdelen finns öppen spis, egen bastu och ett litet kök. Stugan rymmer högst sex gäster.',
        'Kakslauttanen ligger söder om Saariselkä, och närmaste flygplats är Ivalo. På området finns en restaurang och en rökbastu. Parkeringen är gratis. Fråga vad flygplatstransfern kostar innan du bokar.',
      ],
      signature: [
        'Glastak över sovrummet',
        'Egen bastu i stugan',
        'Öppen spis och litet kök',
        'Plats för högst sex gäster',
        'Väggar av kelotimmer',
        'Gratis parkering',
      ],
    },
    'arctic-treehouse-suite': {
      tagline: 'En rymlig svit i skogen i Rovaniemi. Den har egen bastu och en inglasad terrass med öppen spis.',
      copy: [
        'ArcticScene Executive Suite har separat sovrum och vardagsrum. Sängen är 180 cm bred, och extrabäddar finns för tre till. Från bastun har du utsikt mot skogen, och på den inglasade terrassen kan du sitta vid den öppna spisen.',
        'Till Jultomtens by går du till fots. Frukost på restaurang Rakas ingår, och du kan låna friluftsutrustning. Incheckning klockan 16 och utcheckning klockan 11.',
      ],
      signature: [
        'Separat sovrum och vardagsrum',
        'Egen bastu och badkar',
        'Inglasad terrass med öppen spis',
        'Extrabäddar för tre',
        'Frukost på restaurang Rakas ingår',
        'Jultomtens by på gångavstånd',
      ],
    },
    'aurora-village-glass-cabin': {
      tagline: 'En stuga med glastak i Ivalo, ungefär 15 minuter med bil från flygplatsen.',
      copy: [
        'Stugan är 28 kvadratmeter. Den är planerad för två men rymmer högst fyra. Glastaket är uppvärmt, så snön ligger inte kvar på det. Badrummet är privat med dusch, och fönstren har mörkläggningsgardiner.',
        'Frukost ingår året runt. En trerätters middag ingår 1 september–10 april. Från december till mars är åldersgränsen 12 år. En app talar om för dig när norrskenet syns.',
      ],
      signature: [
        'Säng under uppvärmt glastak',
        '28 kvadratmeter, högst fyra gäster',
        'Eget badrum med dusch',
        'Mörkläggningsgardiner',
        'Frukost året runt',
        'Bastur, bubbelpool och snöskor för gästerna',
      ],
    },
    'levin-iglut-golden-crown': {
      tagline: 'Glasigloer på sluttningen av Utsuvaara, tio kilometer från Levi by.',
      copy: [
        'Glasigloerna är 27 till antalet och ligger 340 meter över havet. Från en del ser du dalen och från andra skogen. Suite Igloo är 53 kvadratmeter och har egen bubbelpool på terrassen. Där får två vuxna och två barn plats.',
        'Till backarna och byns restauranger behöver du bil eller skjuts. Frukost ingår, och ställets egen restaurang heter Utsu. Igloerna har öppet från slutet av augusti till början av april.',
      ],
      signature: [
        'Utsikt över dalen eller skogen',
        'Tio kilometer till Levi by',
        'Egen restaurang, Utsu',
        'Bubbelpool på terrassen i Suite Igloo',
        'Frukost ingår',
        'Öppet från slutet av augusti till början av april',
      ],
    },
    'wilderness-hotel-nellim-aurora-bubble': {
      tagline: 'En stuga med glastak i byn Nellim, nära Enare träsk.',
      copy: [
        'I Aurora Cabin står sängen under ett glastak som vetter mot norr. Uppvärmningen håller glaset fritt från snö. Stugan har dubbelsäng, bäddsoffa och eget badrum med dusch.',
        'Vintersäsongen börjar i slutet av november och slutar i början av april. Hotellet ordnar utflykter, och barn får följa med från fyra års ålder. Parkeringen är gratis.',
      ],
      signature: [
        'Glastak rakt ovanför sängen',
        'Taket vetter mot norr',
        'Dubbelsäng och bäddsoffa',
        'Eget badrum med dusch',
        'Utflykter som hotellet ordnar',
        'Gratis parkering',
      ],
    },
    'star-arctic-suite': {
      tagline: 'En svit i två plan på fjället Kaunispää i Saariselkä. Sängen står på loftet intill ett stort fönster.',
      copy: [
        'Scenic View Suite är 30 kvadratmeter. På loftet finns sängen och ett fönster mot norr, på nedre planet en bäddsoffa och ett fönster mot söder. Sviten rymmer två vuxna och två barn som är högst 11 år. Trappan till loftet är brant.',
        'Vill du ha egen bastu kan du titta på hotellets Sauna Suite eller Aurora Sauna Suite. Hundspanns- och renturer startar från hotellets Wilderness Center, dit det tar ungefär 15 minuter med bil.',
      ],
      signature: [
        'Loftfönster mot norr',
        'Egen balkong',
        '30 kvadratmeter i två plan',
        'Två vuxna och två barn',
        'Fönster mot söder på nedre planet',
        'Brant trappa till loftet',
      ],
    },
    'lapland-hotels-saaga-apartment': {
      tagline: 'Egen lägenhet i Ylläsjärvi, 300 meter från gondolliften.',
      copy: [
        'Lapland Hotels Saaga hyr ut lägenheter för en till åtta personer. De ligger på hotellets område eller ungefär 300 meter bort. Lägenheterna har egen bastu, och Ylläs sydbackar finns precis intill.',
        'Frukost, sänglinne och slutstädning ingår. Hotellets spa betalar du separat. I början av sommaren och i slutet av hösten hyrs bara lägenheterna ut, och då är spa och restauranger stängda.',
      ],
      signature: [
        'Gondollift 300 meter bort',
        'Lägenheter för 1–8 personer',
        'Egen bastu',
        'Hotellets spa mot extra avgift',
        'Skidbussen stannar vid hotellet',
        'Tre restauranger på hotellet',
      ],
    },
    'apukka-resort-aurora-cabin': {
      tagline: 'En glasiglo på Apukka Resort i Rovaniemi, med eget badrum och uppvärmt glastak.',
      copy: [
        'Aurora Cabin är en glasiglo på 24 kvadratmeter. Den har två enkelsängar som går att ställa ihop och en bäddsoffa. Högst fyra kan sova där. För större familjer finns modellen Family för sex.',
        'Hundarna och renarna finns på området, så du kan åka på utflykt utan bil. Vid sjön finns bastur som går att boka från början av september till början av april. Du kan äta på områdets restauranger.',
      ],
      signature: [
        'Uppvärmt glastak',
        '24 kvadratmeter, högst fyra gäster',
        'Eget badrum',
        'Gardiner runt hela iglon',
        'Hundar och renar på samma område',
        'Bastu vid sjön att boka från höst till vår',
      ],
    },
  },
  destinations: {
    'saariselka': {
      position: 'En liten fjällby intill Urho Kekkonens nationalpark. Flygplatsen ligger i Ivalo.',
      copy: [
        'Från Saariselkä går eller skidar du rakt in i Urho Kekkonens nationalpark. Här finns flera boenden med glastak. Star Arctic Hotel ligger uppe på fjället Kaunispää och Kakslauttanen söder om byn.',
        'Byn är liten och du når servicen till fots. Till Ivalo flygplats är det 25 kilometer, ungefär en halvtimme med bil. Bor du utanför byn är det bra att boka transfer eller hyra bil.',
      ],
      highlights: [
        'Kelotimrade stugor med glastak i Kakslauttanen',
        'Star Arctic Hotel på fjället Kaunispää',
        'Urho Kekkonens nationalpark börjar i byns utkant',
        'Ivalo flygplats en halvtimme bort med bil',
      ],
      arrival: 'Ivalo flygplats (IVL) ligger 25 kilometer bort. Bilresan tar ungefär en halvtimme.',
      auroraNote: 'På Sodankyläs breddgrad syns norrskenet i genomsnitt varannan mörk och klar natt. Från en fjälltopp ser du långt norrut. Gå bort från byns ljus så ser du mer.',
    },
    'inari': {
      position: 'Vårt nordligaste resmål, med Enare träsk, samisk kultur och en mörk vinterhimmel.',
      copy: [
        'Enare by ligger vid Enare träsk. I sjön finns över 3 000 öar. Enare är också centrum för den samiska kulturen i Finland, och på museet Siida får du en bra bild av den.',
        'Boendena på vår lista ligger utanför byn. Aurora Village ligger i Ivalo och Wilderness Hotel Nellim i byn Nellim. Avstånden är långa, så du behöver bil eller en transfer som är bokad i förväg.',
      ],
      highlights: [
        'Aurora Villages stugor med glastak i Ivalo',
        'Wilderness Hotel Nellim i byn Nellim',
        'Samiska museet Siida med friluftsmuseum',
        'Enare träsk, över 3 000 öar och sommarens kryssningar',
      ],
      arrival: 'Ivalo flygplats (IVL) ligger 50 kilometer från Enare by. Bilresan tar ungefär 45 minuter.',
      auroraNote: 'Ju längre norrut du reser, desto oftare syns norrskenet. Enare ligger mellan Sodankylä och Utsjoki. Ute på sjöisen ser du en vid himmel utan träd, men fråga först om isen håller.',
    },
    'rovaniemi': {
      position: 'Lapplands huvudstad, som är lätt att flyga till. Sviter och glasigloer i skogen utanför stan.',
      copy: [
        'Till Rovaniemi går det flyg från Helsingfors varje dag och direktflyg från många städer i Europa. Flygplatsen ligger ungefär tio kilometer från centrum. Med taxi eller bil tar det 10–15 minuter.',
        'Arctic TreeHouse Hotel ligger på gångavstånd från Jultomtens by. På Apukka Resort finns hundar och renar på samma område. Rovaniemi passar bra för familjer och för en kort resa.',
      ],
      highlights: [
        'Arctic TreeHouse Hotel nära Jultomtens by',
        'Glasigloerna på Apukka Resort',
        'Flygplatsen 10–15 minuter från centrum',
      ],
      arrival: 'Rovaniemi flygplats (RVN) ligger ungefär tio kilometer från centrum. Bilresan tar 10–15 minuter.',
      auroraNote: 'Rovaniemi är vårt sydligaste resmål, så norrskenet syns mer sällan här än i Enare. Stadens ljus stör också. Välj ett boende i skogen eller följ med på en guidad tur på kvällen.',
    },
    'levi': {
      position: 'En skidort där backar, restauranger och hotell ligger i samma by. Glasigloerna ligger utanför byn.',
      copy: [
        'I Levi kan du låta bilen stå, för backar, butiker och restauranger ligger på gångavstånd från varandra. Skidsäsongen börjar i oktober och varar till början av maj. Det finns ungefär 230 kilometer längdspår.',
        'På vår lista finns Levin Iglut, tio kilometer från byn på sluttningen av Utsuvaara. Det är ett bra val om du vill ha lugn och en mörk himmel. Vill du kunna skida från dörren väljer du ett boende i byn.',
      ],
      highlights: [
        'Levin Iglut på sluttningen av Utsuvaara',
        'Backarna intill byn',
        'Ungefär 230 kilometer längdspår, varav 28 med belysning',
        'Kittilä flygplats 15 kilometer bort',
      ],
      arrival: 'Kittilä flygplats (KTT) ligger 15 kilometer bort. Bilresan tar ungefär 20 minuter.',
      auroraNote: 'Ljuset från byn och backarna stör när du vill se norrsken. Åk några kilometer bort på kvällen eller välj ett boende utanför byn. På Sodankyläs breddgrad syns norrskenet i genomsnitt varannan mörk och klar natt.',
    },
    'yllas': {
      position: 'Två små byar på var sin sida om fjället, intill Pallas-Yllästunturi nationalpark.',
      copy: [
        'Ylläs har över 60 backar. De längsta är över tre kilometer, och enligt Ylläs är de längst i Finland. Äkäslompolo ligger på ena sidan av fjället och Ylläsjärvi på den andra, så välj by före boende.',
        'Det finns ungefär 300 kilometer längdspår, och över 30 kilometer av dem har belysning. Lägenheten på vår lista ligger i Ylläsjärvi, nära gondolliften. Den passar om du vill laga mat själv och snabbt komma ut i backen.',
      ],
      highlights: [
        'Pallas-Yllästunturi nationalpark intill fjället',
        'Äkäslompolo och Ylläsjärvi, byar på var sin sida om fjället',
        'Över 60 backar, de längsta över tre kilometer',
        'Ungefär 300 kilometer längdspår, varav över 30 med belysning',
      ],
      arrival: 'Från Kittilä flygplats (KTT) är det 35 kilometer till Ylläsjärvi och 50 kilometer till Äkäslompolo. Bilresan till Äkäslompolo tar ungefär 50 minuter.',
      auroraNote: 'Byarna är små, så mörkret finns nära. Gå ut längs ett spår eller till sjöstranden när himlen är klar. På Sodankyläs breddgrad syns norrskenet i genomsnitt varannan mörk och klar natt.',
    },
  },
  experiences: {
  },
};

export default overlay;
