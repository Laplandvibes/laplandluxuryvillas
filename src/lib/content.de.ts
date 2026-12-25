import type { Villa } from './villas';
import type { Destination } from './destinations';
import type { Experience } from './experiences';

type VillaOv = Partial<Pick<Villa, 'tagline' | 'copy' | 'signature'>>;
type DestOv = Partial<Pick<Destination, 'position' | 'copy' | 'highlights' | 'arrival' | 'auroraNote'>>;
type ExpOv = Partial<Pick<Experience, 'hook' | 'copy' | 'available'>>;

const overlay: { villas: Record<string, VillaOv>; destinations: Record<string, DestOv>; experiences: Record<string, ExpOv> } = {
  villas: {
    'kakslauttanen-glass-igloo-suite': {
      tagline: 'Eine Hütte aus Kelo-Kiefernholz mit Glasdach über dem Schlafzimmer. Dazu gehören eine eigene Sauna und ein Kamin.',
      copy: [
        'Das Kelo-Glass Igloo ist halb Blockhütte und halb Glasiglu. Im Schlafzimmer schauen Sie durch das Glasdach in den Himmel, im Blockhausteil gibt es einen Kamin, eine eigene Sauna und eine kleine Küche. Platz ist für höchstens sechs Gäste.',
        'Kakslauttanen liegt südlich von Saariselkä, der nächste Flughafen ist Ivalo. Auf dem Gelände gibt es ein Restaurant und eine Rauchsauna. Parken ist kostenlos. Fragen Sie vor der Buchung, was der Flughafentransfer kostet.',
      ],
      signature: [
        'Glasdach über dem Schlafzimmer',
        'Eigene Sauna in der Hütte',
        'Kamin und kleine Küche',
        'Platz für höchstens sechs Gäste',
        'Wände aus Kelo-Kiefernholz',
        'Kostenloses Parken',
      ],
    },
    'arctic-treehouse-suite': {
      tagline: 'Eine geräumige Suite im Wald in Rovaniemi. Sie hat eine eigene Sauna und eine verglaste Terrasse mit Kamin.',
      copy: [
        'Die ArcticScene Executive Suite hat ein getrenntes Schlaf- und Wohnzimmer. Das Bett ist 180 cm breit, Zustellbetten gibt es für drei weitere Personen. Von der Sauna blicken Sie in den Wald, und auf der verglasten Terrasse sitzen Sie am Kamin.',
        'Zum Weihnachtsmanndorf kommen Sie zu Fuß. Das Frühstück im Restaurant Rakas ist inklusive, und Sie können Outdoor-Ausrüstung ausleihen. Check-in ist um 16 Uhr, Check-out um 11 Uhr.',
      ],
      signature: [
        'Getrenntes Schlaf- und Wohnzimmer',
        'Eigene Sauna und Badewanne',
        'Verglaste Terrasse mit Kamin',
        'Zustellbetten für drei Personen',
        'Frühstück im Restaurant Rakas inklusive',
        'Weihnachtsmanndorf zu Fuß erreichbar',
      ],
    },
    'aurora-village-glass-cabin': {
      tagline: 'Eine Hütte mit Glasdach in Ivalo, etwa 15 Autominuten vom Flughafen.',
      copy: [
        'Die Hütte ist 28 Quadratmeter groß. Sie ist für zwei gedacht, bietet aber Platz für höchstens vier. Das Glasdach wird beheizt, deshalb bleibt kein Schnee darauf liegen. Es gibt ein eigenes Bad mit Dusche und Verdunkelungsvorhänge.',
        'Das Frühstück ist das ganze Jahr inklusive. Ein Drei-Gänge-Abendessen ist vom 1. September bis 10. April enthalten. Von Dezember bis März beträgt das Mindestalter 12 Jahre. Eine App meldet, wenn Polarlichter zu sehen sind.',
      ],
      signature: [
        'Bett unter beheiztem Glasdach',
        '28 Quadratmeter, höchstens vier Gäste',
        'Eigenes Bad mit Dusche',
        'Verdunkelungsvorhänge',
        'Frühstück das ganze Jahr',
        'Saunen, Whirlpool und Schneeschuhe für Gäste',
      ],
    },
    'levin-iglut-golden-crown': {
      tagline: 'Glasiglus am Hang des Utsuvaara, zehn Kilometer vom Dorf Levi.',
      copy: [
        'Es gibt 27 Glasiglus auf 340 Metern Höhe. Von manchen blicken Sie ins Tal, von anderen in den Wald. Das Suite Igloo ist 53 Quadratmeter groß und hat einen eigenen Whirlpool auf der Terrasse. Platz ist für zwei Erwachsene und zwei Kinder.',
        'Zu den Pisten und den Restaurants im Dorf brauchen Sie ein Auto oder eine Mitfahrgelegenheit. Das Frühstück ist inklusive, das hauseigene Restaurant heißt Utsu. Die Iglus haben von Ende August bis Anfang April geöffnet.',
      ],
      signature: [
        'Blick ins Tal oder in den Wald',
        'Zehn Kilometer bis zum Dorf Levi',
        'Eigenes Restaurant Utsu',
        'Whirlpool auf der Terrasse des Suite Igloo',
        'Frühstück inklusive',
        'Geöffnet von Ende August bis Anfang April',
      ],
    },
    'wilderness-hotel-nellim-aurora-bubble': {
      tagline: 'Eine Hütte mit Glasdach im Dorf Nellim, nahe am Inarisee.',
      copy: [
        'In der Aurora Cabin steht das Bett unter einem Glasdach, das sich nach Norden öffnet. Eine Heizung hält das Glas schneefrei. Es gibt ein Doppelbett, ein Schlafsofa und ein eigenes Bad mit Dusche.',
        'Die Wintersaison beginnt Ende November und endet Anfang April. Das Hotel organisiert Ausflüge, an denen Kinder ab vier Jahren teilnehmen können. Parken ist kostenlos.',
      ],
      signature: [
        'Glasdach direkt über dem Bett',
        'Das Dach öffnet sich nach Norden',
        'Doppelbett und Schlafsofa',
        'Eigenes Bad mit Dusche',
        'Ausflüge, die das Hotel organisiert',
        'Kostenloses Parken',
      ],
    },
    'star-arctic-suite': {
      tagline: 'Eine Suite auf zwei Ebenen auf dem Fjäll Kaunispää in Saariselkä. Das Bett steht auf der Empore neben einem großen Fenster.',
      copy: [
        'Die Scenic View Suite ist 30 Quadratmeter groß. Auf der Empore sind das Bett und ein Fenster nach Norden, unten ein Schlafsofa und ein Fenster nach Süden. Platz ist für zwei Erwachsene und zwei Kinder bis 11 Jahre. Die Treppe zur Empore ist steil.',
        'Wenn Sie eine eigene Sauna möchten, sehen Sie sich die Sauna Suite oder die Aurora Sauna Suite des Hotels an. Husky- und Rentierfahrten beginnen am Wilderness Center des Hotels, etwa 15 Autominuten entfernt.',
      ],
      signature: [
        'Fenster der Empore nach Norden',
        'Eigener Balkon',
        '30 Quadratmeter auf zwei Ebenen',
        'Zwei Erwachsene und zwei Kinder',
        'Unteres Fenster nach Süden',
        'Steile Treppe zur Empore',
      ],
    },
    'lapland-hotels-saaga-apartment': {
      tagline: 'Ein eigenes Apartment in Ylläsjärvi, 300 Meter von der Gondelbahn.',
      copy: [
        'Lapland Hotels Saaga vermietet Apartments für eine bis acht Personen. Sie liegen auf dem Hotelgelände oder etwa 300 Meter entfernt. Die Apartments haben eine eigene Sauna, und die Südhänge des Ylläs sind gleich nebenan.',
        'Frühstück, Bettwäsche und Endreinigung sind inklusive. Das Hotel-Spa bezahlen Sie extra. Im Frühsommer und im Spätherbst werden nur die Apartments vermietet, Spa und Restaurants sind dann geschlossen.',
      ],
      signature: [
        'Gondelbahn 300 Meter entfernt',
        'Apartments für 1–8 Personen',
        'Eigene Sauna',
        'Hotel-Spa gegen Aufpreis',
        'Der Skibus hält am Hotel',
        'Drei Restaurants im Hotel',
      ],
    },
    'apukka-resort-aurora-cabin': {
      tagline: 'Ein Glasiglu im Apukka Resort in Rovaniemi, mit eigenem Bad und beheiztem Glasdach.',
      copy: [
        'Die Aurora Cabin ist ein Glasiglu mit 24 Quadratmetern. Sie hat zwei Einzelbetten, die sich zusammenstellen lassen, und ein Schlafsofa. Höchstens vier Personen können dort schlafen. Für größere Familien gibt es das Modell Family für sechs.',
        'Huskys und Rentiere leben auf dem Gelände, für Ausflüge brauchen Sie also kein Auto. Am See gibt es Saunen, die Sie von Anfang September bis Anfang April buchen können. Essen können Sie in den Restaurants des Resorts.',
      ],
      signature: [
        'Beheiztes Glasdach',
        '24 Quadratmeter, höchstens vier Gäste',
        'Eigenes Bad',
        'Vorhänge rundum',
        'Huskys und Rentiere auf dem Gelände',
        'Sauna am See, buchbar von Herbst bis Frühjahr',
      ],
    },
  },
  destinations: {
    'saariselka': {
      position: 'Ein kleines Fjälldorf am Urho-Kekkonen-Nationalpark. Der Flughafen ist in Ivalo.',
      copy: [
        'Von Saariselkä gehen oder laufen Sie auf Skiern direkt in den Urho-Kekkonen-Nationalpark. Es gibt mehrere Unterkünfte mit Glasdach. Das Star Arctic Hotel liegt oben auf dem Fjäll Kaunispää, Kakslauttanen südlich des Dorfes.',
        'Das Dorf ist klein, alles ist zu Fuß erreichbar. Zum Flughafen Ivalo sind es 25 Kilometer, mit dem Auto etwa eine halbe Stunde. Wenn Sie außerhalb des Dorfes wohnen, buchen Sie einen Transfer oder mieten Sie ein Auto.',
      ],
      highlights: [
        'Kelo-Blockhütten mit Glasdach in Kakslauttanen',
        'Star Arctic Hotel auf dem Fjäll Kaunispää',
        'Der Urho-Kekkonen-Nationalpark beginnt am Dorfrand',
        'Flughafen Ivalo eine halbe Autostunde entfernt',
      ],
      arrival: 'Der Flughafen Ivalo (IVL) ist 25 Kilometer entfernt. Die Fahrt dauert etwa eine halbe Stunde.',
      auroraNote: 'Auf der Höhe von Sodankylä sieht man Polarlichter im Schnitt in jeder zweiten dunklen und klaren Nacht. Vom Gipfel eines Fjälls sehen Sie weit nach Norden. Gehen Sie aus dem Licht des Dorfes heraus, dann sehen Sie mehr.',
    },
    'inari': {
      position: 'Unser nördlichstes Reiseziel mit dem Inarisee, der Kultur der Sámi und dunklem Winterhimmel.',
      copy: [
        'Das Dorf Inari liegt am Ufer des Inarisees. Im See gibt es über 3.000 Inseln. Inari ist auch das Zentrum der Kultur der Sámi in Finnland, einen guten Eindruck davon gibt das Museum Siida.',
        'Die Unterkünfte auf unserer Liste liegen außerhalb des Dorfes. Aurora Village ist in Ivalo, das Wilderness Hotel Nellim im Dorf Nellim. Die Entfernungen sind groß, Sie brauchen also ein Auto oder einen vorab gebuchten Transfer.',
      ],
      highlights: [
        'Die Glasdachhütten von Aurora Village in Ivalo',
        'Wilderness Hotel Nellim im Dorf Nellim',
        'Das Sámi-Museum Siida mit Freilichtmuseum',
        'Inarisee, über 3.000 Inseln und Schifffahrten im Sommer',
      ],
      arrival: 'Der Flughafen Ivalo (IVL) ist 50 Kilometer vom Dorf Inari entfernt. Die Fahrt dauert etwa 45 Minuten.',
      auroraNote: 'Je weiter nördlich Sie sind, desto häufiger sehen Sie Polarlichter. Inari liegt zwischen Sodankylä und Utsjoki. Auf dem Eis des Sees sehen Sie einen weiten Himmel ohne Bäume, aber fragen Sie vorher, ob das Eis trägt.',
    },
    'rovaniemi': {
      position: 'Die Hauptstadt Lapplands, die Sie leicht mit dem Flugzeug erreichen. Suiten und Glasiglus liegen im Wald außerhalb der Stadt.',
      copy: [
        'Nach Rovaniemi gibt es täglich Flüge ab Helsinki und Direktflüge aus vielen europäischen Städten. Der Flughafen liegt etwa zehn Kilometer vom Zentrum. Mit Taxi oder Auto dauert es 10 bis 15 Minuten.',
        'Das Arctic TreeHouse Hotel liegt in Gehweite zum Weihnachtsmanndorf. Im Apukka Resort leben Huskys und Rentiere auf dem Gelände. Rovaniemi passt gut für Familien und für eine kurze Reise.',
      ],
      highlights: [
        'Arctic TreeHouse Hotel nahe am Weihnachtsmanndorf',
        'Glasiglus im Apukka Resort',
        'Flughafen 10 bis 15 Minuten vom Zentrum',
      ],
      arrival: 'Der Flughafen Rovaniemi (RVN) liegt etwa zehn Kilometer vom Zentrum. Die Fahrt dauert 10 bis 15 Minuten.',
      auroraNote: 'Rovaniemi ist unser südlichstes Reiseziel, deshalb sieht man hier seltener Polarlichter als in Inari. Auch die Lichter der Stadt stören. Wohnen Sie im Wald oder machen Sie abends eine geführte Tour.',
    },
    'levi': {
      position: 'Ein Skiort, in dem Pisten, Restaurants und Hotels in einem Dorf liegen. Die Glasiglus sind außerhalb des Dorfes.',
      copy: [
        'In Levi können Sie das Auto stehen lassen, denn Pisten, Geschäfte und Restaurants liegen in Gehweite voneinander. Die Skisaison beginnt im Oktober und dauert bis Anfang Mai. Es gibt etwa 230 Kilometer Loipen.',
        'Auf unserer Liste steht Levin Iglut, zehn Kilometer vom Dorf am Hang des Utsuvaara. Eine gute Wahl, wenn Sie Ruhe und einen dunklen Himmel möchten. Wenn Sie von der Haustür aus Ski fahren wollen, wohnen Sie im Dorf.',
      ],
      highlights: [
        'Levin Iglut am Hang des Utsuvaara',
        'Pisten direkt neben dem Dorf',
        'Etwa 230 Kilometer Loipen, davon 28 beleuchtet',
        'Flughafen Kittilä 15 Kilometer entfernt',
      ],
      arrival: 'Der Flughafen Kittilä (KTT) ist 15 Kilometer entfernt. Die Fahrt dauert etwa 20 Minuten.',
      auroraNote: 'Die Lichter von Dorf und Pisten stören beim Beobachten der Polarlichter. Fahren Sie abends ein paar Kilometer hinaus oder wohnen Sie außerhalb des Dorfes. Auf der Höhe von Sodankylä sieht man Polarlichter im Schnitt in jeder zweiten dunklen und klaren Nacht.',
    },
    'yllas': {
      position: 'Zwei kleine Dörfer auf verschiedenen Seiten des Fjälls, gleich am Nationalpark Pallas-Yllästunturi.',
      copy: [
        'Am Ylläs gibt es über 60 Pisten. Die längsten messen mehr als drei Kilometer und sind nach Angaben von Ylläs die längsten in Finnland. Äkäslompolo liegt auf der einen Seite des Fjälls und Ylläsjärvi auf der anderen, wählen Sie also zuerst das Dorf.',
        'Es gibt etwa 300 Kilometer Loipen, davon sind über 30 Kilometer beleuchtet. Das Apartment auf unserer Liste liegt in Ylläsjärvi, nah an der Gondelbahn. Es passt, wenn Sie selbst kochen und schnell auf der Piste sein möchten.',
      ],
      highlights: [
        'Der Nationalpark Pallas-Yllästunturi gleich neben dem Fjäll',
        'Äkäslompolo und Ylläsjärvi, Dörfer auf verschiedenen Seiten des Fjälls',
        'Über 60 Pisten, die längsten mehr als drei Kilometer',
        'Etwa 300 Kilometer Loipen, davon über 30 beleuchtet',
      ],
      arrival: 'Vom Flughafen Kittilä (KTT) sind es 35 Kilometer nach Ylläsjärvi und 50 Kilometer nach Äkäslompolo. Die Fahrt nach Äkäslompolo dauert etwa 50 Minuten.',
      auroraNote: 'Die Dörfer sind klein, die Dunkelheit ist also nah. Gehen Sie bei klarem Himmel an eine Loipe oder ans Seeufer. Auf der Höhe von Sodankylä sieht man Polarlichter im Schnitt in jeder zweiten dunklen und klaren Nacht.',
    },
  },
  experiences: {
  },
};

export default overlay;
