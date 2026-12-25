import type { SiteCopy } from './types'

const sv: SiteCopy = {
  nav: {
    villas: 'Villor', suites: 'Sviter', destinations: 'Resmål', experiences: 'Privata utflykter',
    midnightSun: 'Midnattssol', about: 'Om oss', privateInquiry: 'Be om förslag',
    openMenu: 'Öppna meny', closeMenu: 'Stäng meny',
  },
  cta: {
    browseCollection: 'Se villorna',
    beginPrivateInquiry: 'Be om förslag',
    fullCollection: 'Alla villor',
    readProfile: 'Läs mer',
    viewRates: 'Se priser',
    viewOptions: 'Se alternativ',
    nearbyStays: "Andra boenden i närheten",
    prevPhoto: "Föregående bild",
    nextPhoto: "Nästa bild",
    fullVillaCollection: 'Alla villor',
    sendAnother: 'Skicka ett nytt meddelande',
    home: 'Hem',
  },
  badges: {
    sleeps: 'Antal gäster',
    arrival: 'Ankomst',
    aurora: 'Norrsken',
  },
  photo: {
    "cropped": "beskuren",
    "nellimLake": "Norrskenet över Enare träsk, inte hotellet självt",
    "heroSummer": 'Midnattssolen över en sjö i Enare, med en skogklädd kulle på andra stranden',
    "heroWinter": "Arctic TreeHouse Hotels sviter med glasfasad på pålar bland snöiga tallar i Rovaniemi",
    "heroAlt": {
      "aboutWinter": "En upplyst trävilla i Levi i skymningen efter den första snön",
      "aboutSummer": "Lövade björkar ovanför Kilpisjärvi, med snöfläckar kvar på fjällen på andra sidan sjön",
      "destinationsWinter": "Pallastunturi i rosa ljus en februarimorgon, inramat av rimfrostiga granar, med en liten stuga vid foten",
      "destinationsSummer": "Kilpisjärvi mitt i sommaren, med Norges fjäll på andra stranden",
      "inquiryWinter": "Den frusna sjön Jerisjärvi i mars, med det skogklädda fjället Haltioletto bakom",
      "inquirySummer": "Midnattssolskväll vid Tana älv i Nuorgam",
      "suites": "Ett par tittar på norrskenet från sängen i en glasiglo på Apukka Resort i Rovaniemi",
      "suitesWinter": "En grön norrskensbåge över det frusna Enare träsk en kväll i mars",
      "suitesSummer": "Solbelyst björksluttning på fjället Saana ovanför Kilpisjärvi mitt i sommaren",
      "midnightSun": "Midnattssolen den 23 juli kl. 23.02 över en stilla fjällsjö i Tana i norra Norge, cirka 20 km från Utsjoki på andra sidan Tanadalen",
      "villas": "Norrsken genom ett glastak, sett från sängen",
      "experiences": "Grönt norrsken över en mörk trädrad en stjärnklar natt"
    }
  },
  inquiry: {
    defaultTitle: 'Ett lugnare sätt att planera en resa till Lappland',
    defaultBody: 'Berätta om datum, antal personer och vad du hoppas på av resan. En människa läser ditt meddelande och föreslår boenden som passar inom en arbetsdag. Du behöver inget konto.',
    inquireBtn: 'Be om förslag',
    emailLabel: 'private@laplandvibes.com',
    badges: {
      anonymous: 'Inget namn behövs',
      reply: 'Svar inom en arbetsdag',
      rates: 'Du bokar direkt hos boendet',
    },
  },
  midnightSunBand: {
    h2: 'Vilka villor har öppet på sommaren?',
    body: 'På sommaren ser du den ljusa natthimlen genom glastaket. Sjöarna är öppna och det går att vandra i skogen. Alla boenden har inte öppet på sommaren, så kontrollera öppettiderna innan du bokar flyget.',
    primary: 'Läs om sommaren i Lappland',
  },
  affiliateDisclosure: {
    full: 'På sidan finns annonslänkar. Om du bokar via en länk får LaplandLuxuryVillas provision. Ditt pris ändras inte.',
  },
  pageHero: {
    home: {
      eyebrow: '{nFig} boenden, {mFig} orter',
      title: 'Lyxvillor i Lappland',
      lede: "{n} utvalda boenden på {m} orter i Lappland. Många har glastak eller ett stort fönster, så att du ser himlen från sängen. Du bokar alltid direkt hos boendet.",
      primary: 'Se villorna',
      secondary: 'Be om förslag',
    },
    villas: {
      title: 'Lyxvillor i Finland',
      lede: 'Här hittar du stugor med glastak, sviter och en lägenhet i Ylläs. Filtrera listan efter typ av boende. Är du osäker på vad som passar kan du berätta om datum och antal personer, så ger vi förslag.',
    },
    suites: {
      title: 'Designsviter i Lappland',
      lede: 'Sviter och stugor med glastak som passar bra för två. En del har också plats för två barn. Kontrollera antalet gäster på boendets sida innan du bokar.',
    },
    destinations: {
      title: 'Var ska man bo i Lappland',
      lede: 'Välj orten först och villan sedan. Ju längre norrut du reser, desto oftare syns norrskenet. Rovaniemi är lättast att flyga till. I Levi och Ylläs kan du åka utför.',
    },
    experiences: {
      title: 'Privata turer i Lappland',
      lede: 'De flesta av de här utflykterna görs bara med ditt eget sällskap. Pris och lediga datum visas på bokningssidan. Kontrollera också där var utflykten startar.',
    },
    midnightSun: {
      title: 'Midnattssol i Lappland',
      lede: 'Under midnattssolen går solen inte ner alls. Ju längre norrut du reser, desto längre varar den. Alla boenden har inte öppet på sommaren, så fråga om datum i god tid.',
      primary: 'Fråga om datum i juni',
      secondary: 'Se villorna',
    },
    inquiry: {
      title: 'Privat förfrågan',
      lede: 'Berätta om datum, antal personer och vad du hoppas på av resan. Vi svarar inom en arbetsdag.',
    },
    about: {
      title: 'Vilka vi är och vad vi inte gör',
      lede: 'På listan finns {n} boenden i finska Lappland. Du bokar alltid direkt hos boendet. Vi lämnar aldrig ut dina kontaktuppgifter utan ditt tillstånd.',
    },
  },
  home: {
    packages: {
      "h2": 'Tre veckor i Lappland, planerade in i sista kvällen',
      "lede": "Varje vecka har ett boende, en hyrbil och en utflykt som är värd att boka före resan. Du bokar dem var för sig på varje företags egen sida. Bilpriserna ser du när du anger dina datum.",
      "stay": "Var du sover",
      "car": "Hur du tar dig fram",
      "night": "Boka det här före resan",
      "carFrom": "Hyrbil {airport}",
      "ctaCar": "Se bilpriser",
      "ctaNight": "Se turen",
      "ctaNightInquiry": "Fråga oss",
      "items": [
        {
          "title": "En norrskensvecka i Saariselkä",
          "season": "September till mars",
          "airport": "från Ivalo flygplats",
          "story": [
            "Star Arctic Hotel ligger på fjället Kaunispää. I Scenic View Suite sover du på loftet, intill ett stort fönster. Be om en svit mot norr om du vill spana efter norrsken från sängen.",
            "Från Ivalo flygplats kör du till Saariselkä på ungefär en halvtimme. Med egen bil kommer du bort från byns ljus på kvällen. Boka gärna fotoutflykten redan före resan."
          ],
          "night": "Privat fotoutflykt i norrsken"
        },
        {
          "title": "En julvecka i Rovaniemi",
          "season": "December till januari",
          "airport": "från Rovaniemi flygplats",
          "story": [
            "Arctic TreeHouse Hotel ligger i skogen på gångavstånd från Jultomtens by. Sviterna har en stor glasvägg mot norr. Frukost ingår.",
            "Med bil når du Ounasvaara, älvstranden och djurparken i Ranua. Hotellet ordnar på begäran också middagar med egen kock ute i skogen. Ge oss ett datum så frågar vi åt dig."
          ],
          "night": "Middag med egen kock"
        },
        {
          "title": "Midnattssol i Kakslauttanen och på Enare träsk",
          "season": "Juni",
          "airport": "från Ivalo flygplats",
          "story": [
            "I juni går solen inte ner i Kakslauttanen. Kelo-Glass Igloo har glastak över sovrummet, så ta med en ögonmask. Stugan har också egen bastu, öppen spis och ett litet kök.",
            "På Enare träsk kan du åka på en kryssning runt Ukonsaari, en ö som är helig för samerna. Båten går från platsen bredvid Siida. Du kan också fråga om att hyra hela båten för din grupp."
          ],
          "night": "Kryssning på Enare träsk runt Ukonsaari"
        }
      ]
    },
    philosophy: {
      h2: 'Vi kontrollerar och föreslår. Du bokar direkt hos stället.',
      items: [
        { title: 'Uppgifter från boendets egen sida', body: 'På listan finns {n} boenden. Vi har läst uppgifterna på boendenas egna webbplatser. Om något ändras rättar vi det.' },
        { title: 'Förslag inom en arbetsdag', body: 'Berätta om datum, antal personer och önskemål. Vi föreslår boenden som passar er. Det kostar ingenting och du behöver inte boka.' },
        { title: 'Boendet bestämmer priset', body: 'Länken går till bokningssidan, där du ser priset för dina datum. Finns priset inte på nätet får du fråga boendet. Vi tar varken emot betalningar eller bokningar.' },
      ],
    },
    signature: {
      h2: 'Villorna i Lappland som vi rekommenderar oftast',
      lede: 'Börja här om du ännu inte vet vart i Lappland du vill resa. På varje sida berättar vi hur många som får plats och vad som finns där.',
    },
    destinations: {
      h2: 'Var i Lappland du ska bo',
    },
  },
  villasPage: {
    leadTitle: 'Vad som ingår i den här samlingen',
    leadP1: 'Varje kort handlar om en rumstyp och inte om hela hotellet. Då vet du exakt vad du bokar. De flesta boenden har även andra rum, och dem hittar du på bokningssidan.',
    filters: { all: 'Alla', glassRoof: 'Glastak', designerSuite: 'Designsvit', alpineChalet: 'Fjällägenhet', lakeside: 'Vid en sjö' },
    noVillas: 'Det finns inga boenden i den här gruppen just nu. Se alla eller be om förslag.',
    inquiryTitle: 'Hittade du inte rätt alternativ?',
    inquiryBody: 'Berätta vad du söker. Vi kan också föreslå boenden som inte finns på listan.',
  },
  suitesPage: {
    intro: {
      p1Pre: 'På den här sidan finns två sorters rum. Det ena är en ',
      designerSuite: 'designsvit',
      p1Mid: ', där ett stort fönster eller en glasvägg vetter mot skog eller fjäll. Det andra är en ',
      glassRoof: 'stuga med glastak',
      p1Post: ', där du ser himlen direkt från sängen.',
    },
    inquiryTitle: 'Två sviter tillsammans, eller ett privat våningsplan?',
    inquiryBody: 'På vissa ställen går det att koppla ihop två sviter intill varandra. Berätta om datum och antal personer, så tar vi reda på vad som är möjligt.',
  },
  destinationsPage: {
    leadTitle: 'Fem platser, fem olika himlar',
    leadP1: 'Enare och Saariselkä ligger längst norrut, och till båda flyger du via Ivalo. Rovaniemi är en stad med flest restauranger och mest service. I Levi börjar backarna alldeles intill byn. Ylläs har två små byar och många längdspår.',
    leadP2: 'På varje orts sida berättar vi vilken flygplats du flyger till och hur långt det är därifrån. Du ser också när nätterna är mörka och vilka boenden som finns i området.',
    destinationLabel: 'Resmål',
  },
  destinationPage: {
    arrival: 'Så tar du dig hit',
    aurora: 'Norrsken',
    highlights: 'Vad som finns här',
    fullCollection: 'Alla villor',
    inquiryBody: 'Berätta om datum, antal personer och önskemål. Vi föreslår passande boenden inom en arbetsdag.',
  },
  experiencesPage: {
    sections: {
      aurora: { title: 'Norrsken', intro: 'Ingen kan lova norrsken, för det syns bara när himlen är mörk och molnfri. På en privat utflykt kan guiden köra dit där himlen är klar. Boka utflykten tidigt under resan, så hinner du försöka igen.' },
      wilderness: { title: 'Vildmark', intro: 'Snöskoter, renar, en snöby, kungskrabbesafari och isbrytarkryssning. Utflykterna tar från några timmar till en hel dag. Fråga om åldersgränser för små barn innan du bokar.' },
      other: { title: 'Övriga privata turer', intro: 'Här kan du boka en fotograf till förlovningen eller efter bröllopet. Det andra alternativet är en fyra dagar lång bilresa från Rovaniemi till Norges kust.' },
      onRequest: { title: 'Kock och transfer. Vi frågar åt dig', intro: 'Egen kock eller flygplatstransfer går inte att boka direkt på den här sidan. Berätta om datum och boende, så frågar vi boendet och återkommer till dig.', cta: 'Fråga om kock eller transfer' },
    },
  },
  midnightSunPage: {
    facts: [
      { value: '32', label: 'dygn med midnattssol i Rovaniemi' },
      { value: '24 timmar', label: 'ljus per dygn runt midsommar' },
      { value: '22 maj–22 juli', label: 'går solen inte ner i Enare' },
      { value: '68,9°N', label: 'Enare, vårt nordligaste resmål' },
    ],
    h2: 'Så är Lappland på sommaren',
    reasons: [
      { title: 'Nätterna är ljusa', body: 'Under glastaket ser du sommarnattens himmel från sängen. Fråga om mörkläggningsgardiner om du sover dåligt när det är ljust. Ta för säkerhets skull med en ögonmask.' },
      { title: 'Sjöarna och lederna är öppna', body: 'På sommaren kan du vandra, paddla och fiska. På Enare träsk kan du åka på en kryssning runt Ukonsaari. Ta med myggnät, för mitt i sommaren finns det gott om mygg.' },
      { title: 'En del boenden har öppet på sommaren', body: 'Aurora Village har öppet året runt. Levin Iglut är stängt från början av april till slutet av augusti. På Saaga kan du hyra en lägenhet i juni, men då är spa och restauranger stängda.' },
      { title: 'Du har hela dygnet på dig', body: 'Det är ljust även sent, så du kan ge dig ut efter middagen. Du kan gå upp på ett fjäll vid midnatt om du vill.' },
    ],
    summerCollection: {
      h2: 'Vilka villor som finns på sommaren',
      lede: 'De här fyra exemplen hjälper dig att välja vilken sorts boende du vill ha. Fråga oss vilka som är lediga på dina datum.',
      cards: [
        { title: 'Stuga med glastak', copy: 'Sängen står under glastaket med grön skog runt omkring. Passar bra för två.' },
        { title: 'Timmervilla vid en sjö', copy: 'Du kan basta och bada från egen strand. Passar en familj eller ett kompisgäng.' },
        { title: 'Lägenhet vid foten av ett fjäll', copy: 'Vandringslederna börjar i närheten, och med eget kök sparar du pengar. Passar om du tänker vara ute varje dag.' },
        { title: 'Svit i skogen', copy: 'Ett stort fönster vetter mot skogen, och hotellets service finns nära. Passar om du inte vill laga mat själv.' },
      ],
    },
    planning: {
      h2: 'Så planerar du en resa till midnattssolen',
      p1: 'Välj datum först. I Rovaniemi varar midnattssolen ungefär en månad och i Enare två. Kontrollera sedan att boendet har öppet då.',
      p2: 'Vi rekommenderar att du frågar om sommaren redan i början av året. Det är värt att fråga senare också, för datum kan bli lediga.',
      quoting: 'Du kan redan nu fråga om sommaren {year}',
    },
    inquiryTitle: 'Fråga om lediga sommardatum',
    inquiryBody: 'Berätta om datum, antal personer och önskemål. Inom en arbetsdag berättar vi vilka boenden som har öppet då.',
  },
  inquiryPage: {
    h2: 'Berätta vad du har i tankarna',
    intro: 'Ju mer du berättar, desto bättre förslag kan vi ge. Du behöver inte uppge ditt namn. Lämna en e-postadress så att vi kan svara.',
    fields: {
      headcount: 'Hur många ni är',
      tripIntent: 'Vilken sorts resa',
      budget: 'Budget per natt',
      datesLabel: 'Datum',
      datesHint: 'Till exempel 14–21 februari eller fem nätter i början av mars',
      datesPlaceholder: 'Valfritt',
      messageLabel: 'Övriga önskemål',
      messageHint: 'Till exempel egen kock, tillgänglighet, specialkost eller fotografering.',
      nameLabel: 'Namn (valfritt)',
      namePlaceholder: 'Du kan lämna det tomt',
      emailLabel: 'Din e-postadress',
      emailHint: 'Vi svarar till den här adressen. Utan den kan vi inte svara dig.',
      emailPlaceholder: 'namn@exempel.se',
    },
    options: {
      headcount: ['1–2 personer', '3–4 personer', '5–6 personer', '7–10 personer', 'Större grupp'],
      intent: ['Norrsken, första resan till Lappland', 'Norrsken, jag har varit i Lappland förut', 'Midnattssol på sommaren', 'Jul eller nyår', 'Familjesemester', 'En fest', 'Bröllopsresa eller resa för två', 'Något annat, jag berättar nedan'],
      budget: ['Under 1 000 €/natt', '1 000 – 2 500 €/natt', '2 500 – 5 000 €/natt', '5 000+ €/natt', 'Hela stället för vår grupp', 'Säger hellre inte'],
    },
    submit: 'Skicka meddelandet',
    sending: 'Skickar…',
    successH2: 'Tack, vi har fått ditt meddelande',
    successBody: 'Vi svarar inom en arbetsdag. Du kan också skriva till oss på',
    successFollowUp: '.',
    errorFallback: 'Meddelandet skickades inte. Skriv till oss på',
    fallbackNotice: 'Formuläret fungerade inte. Vi öppnar din e-post så att du kan skicka meddelandet därifrån.',
    fineprint: 'Meddelandet går krypterat till en enda inkorg i Finland. Vi använder det inte till reklam.',
    trustStrip: [
      { title: 'Inget namn behövs', body: 'Det räcker med en adress som vi kan svara till.' },
      { title: 'private@laplandvibes.com', body: 'Vi läser meddelanden måndag till fredag. En människa svarar inom en arbetsdag.' },
      { title: 'Dina uppgifter stannar hos oss', body: 'Vi lämnar inte ut dina kontaktuppgifter till boendena utan ditt tillstånd.' },
    ],
  },
  aboutPage: {
    sections: [
      {
        title: 'Varför den här kollektionen finns',
        paragraphs: [
          'I Lappland finns många hotell och stugor, och priserna varierar mycket. När en natt kostar hundratals euro vill du veta i förväg vad du får för pengarna.',
          'Därför har vi en kort lista med villor och sviter. Vi berättar hur många de passar för, vad som finns där och hur du tar dig dit.',
        ],
      },
      {
        title: 'Vad den här sidan inte gör',
        paragraphs: [
          'Vi äger inga villor och tar varken emot bokningar eller betalningar. Vi listar inte heller alla boenden i Lappland. Hela utbudet hittar du på vår webbplats laplandstays.com.',
          'För en del bokningslänkar får vi en liten provision. Den påverkar varken ditt pris eller vad vi rekommenderar. Betalda annonser är alltid märkta som annonser.',
        ],
      },
      {
        title: 'Vilka som driver den',
        paragraphs: [
          {
            type: 'link',
            pre: 'Webbplatsen drivs av LaPeso Oy i finska Lappland. Samma lilla team gör också ',
            label: 'LaplandVibes',
            href: 'https://laplandvibes.com',
            post: ' och andra resesajter om Lappland.',
          },
          'En människa läser ditt meddelande och en människa svarar. Om inget på listan passar din grupp säger vi det rakt ut och föreslår något annat.',
        ],
      },
      {
        title: 'Två sorters resor vi inte tar emot',
        paragraphs: [
          'Vi hjälper inte till med bröllop för fler än 30 gäster eller företagsevenemang som kräver en hel anläggning. Vi berättar gärna vem som ordnar sådana.',
        ],
      },
    ],
  },
  villaDetailPage: {
    sleeps: 'Antal gäster',
    viewRates: 'Se priser och lediga datum',
    orSendInquiry: 'Eller fråga oss',
    readProfile: (name) => `Läs mer om ${name}`,
    inquiryBody: 'Berätta om datum, antal personer och önskemål. Inom en arbetsdag berättar vi var du ser priset och vad mer som är värt en titt.',
  },
  contactPage: {
    eyebrow: 'Kontakt',
    h1: 'En inkorg, en operatör.',
    cards: {
      private: {
        eyebrow: 'Planera resan',
        body: 'Fråga om boenden, datum och priser. Vi svarar inom en arbetsdag.',
      },
      press: {
        eyebrow: 'Press och partner',
        body: 'För journalister och företag som vill samarbeta med oss.',
      },
      deals: {
        eyebrow: 'För dig som har ett boende',
        body: 'Äger eller hyr du ut en villa i Lappland? Berätta om den för oss. Vi tar bara med en del av förslagen på listan.',
      },
      general: {
        eyebrow: 'Övrigt',
        body: 'Synpunkter, fel och andra frågor. Det kan dröja några dagar innan du får svar.',
      },
    },
    privateCta: 'Be om förslag',
    operatorEyebrow: 'Vem som driver webbplatsen',
    location: 'Finska Lappland. Företaget är registrerat i Finland.',
    aboutPre: 'Läs mer på sidan ',
    aboutLabel: 'Om oss',
    aboutPost: '.',
  },
  footerNote:
    'Vi läste uppgifterna på boendenas egna webbplatser i december 2026. För en del bokningslänkar får vi en liten provision. Den påverkar inte vad vi rekommenderar.',
  footerPillars: [
    { name: 'Villor', href: '/villas' },
    { name: 'Sviter', href: '/suites' },
    { name: 'Resmål', href: '/destinations' },
    { name: 'Privata utflykter', href: '/experiences' },
    { name: 'Midnattssol', href: '/midnight-sun' },
    { name: 'Be om förslag', href: '/private-inquiry' },
  ],
}

export default sv
