import type { Villa } from './villas';
import type { Destination } from './destinations';
import type { Experience } from './experiences';

type VillaOv = Partial<Pick<Villa, 'tagline' | 'copy' | 'signature'>>;
type DestOv = Partial<Pick<Destination, 'position' | 'copy' | 'highlights' | 'arrival' | 'auroraNote'>>;
type ExpOv = Partial<Pick<Experience, 'hook' | 'copy' | 'available'>>;

const overlay: { villas: Record<string, VillaOv>; destinations: Record<string, DestOv>; experiences: Record<string, ExpOv> } = {
  villas: {
    'kakslauttanen-glass-igloo-suite': {
      tagline: 'Uma cabana de troncos de pinho kelo com teto de vidro sobre o quarto. Tem sauna própria e lareira.',
      copy: [
        'O Kelo-Glass Igloo é metade cabana de troncos e metade iglu de vidro. No quarto você olha para o céu pelo teto de vidro, e na parte de troncos há lareira, sauna privativa e uma pequena cozinha. Acomoda até seis pessoas.',
        'Kakslauttanen fica ao sul de Saariselkä, e o aeroporto mais próximo é Ivalo. O resort tem um restaurante e uma sauna a fumaça. O estacionamento é gratuito. Pergunte quanto custa o traslado do aeroporto antes de reservar.',
      ],
      signature: [
        'Teto de vidro sobre o quarto',
        'Sauna privativa na cabana',
        'Lareira e pequena cozinha',
        'Espaço para até seis pessoas',
        'Paredes de troncos de pinho kelo',
        'Estacionamento gratuito',
      ],
    },
    'arctic-treehouse-suite': {
      tagline: 'Uma suíte espaçosa na floresta, em Rovaniemi. Tem sauna própria e um terraço envidraçado com lareira.',
      copy: [
        'A ArcticScene Executive Suite tem quarto e sala separados. A cama tem 180 cm de largura, e camas extras acomodam mais três pessoas. A sauna tem vista para a floresta, e no terraço envidraçado dá para sentar junto à lareira.',
        'Dá para ir a pé à Vila do Papai Noel. O café da manhã no restaurante Rakas está incluído, e você pode pegar emprestado equipamento para atividades ao ar livre. O check-in é às 16h e o check-out, às 11h.',
      ],
      signature: [
        'Quarto e sala separados',
        'Sauna privativa e banheira',
        'Terraço envidraçado com lareira',
        'Camas extras para três',
        'Café da manhã no restaurante Rakas incluído',
        'Vila do Papai Noel a uma caminhada',
      ],
    },
    'aurora-village-glass-cabin': {
      tagline: 'Uma cabana com teto de vidro em Ivalo, a cerca de 15 minutos de carro do aeroporto.',
      copy: [
        'A cabana tem 28 metros quadrados. Foi pensada para dois, mas acomoda até quatro. O teto de vidro é aquecido, então a neve não fica sobre ele. Há banheiro privativo com chuveiro e cortinas blecaute.',
        'O café da manhã está incluído o ano todo. Um jantar de três pratos está incluído de 1º de setembro a 10 de abril. De dezembro a março, a idade mínima é de 12 anos. Um aplicativo avisa quando a aurora aparece.',
      ],
      signature: [
        'Cama sob um teto de vidro aquecido',
        '28 metros quadrados, até quatro pessoas',
        'Banheiro privativo com chuveiro',
        'Cortinas blecaute',
        'Café da manhã o ano todo',
        'Saunas, banheira de hidromassagem e raquetes de neve para os hóspedes',
      ],
    },
    'levin-iglut-golden-crown': {
      tagline: 'Iglus de vidro na encosta de Utsuvaara, a dez quilômetros da vila de Levi.',
      copy: [
        'São 27 iglus de vidro, a 340 metros de altitude. Alguns têm vista para o vale e outros para a floresta. O Suite Igloo tem 53 metros quadrados e jacuzzi própria no terraço. Acomoda dois adultos e duas crianças.',
        'Para chegar às pistas e aos restaurantes da vila, você precisa de carro ou transporte. O café da manhã está incluído, e o restaurante do lugar se chama Utsu. Os iglus abrem do fim de agosto ao início de abril.',
      ],
      signature: [
        'Vista para o vale ou para a floresta',
        'Dez quilômetros até a vila de Levi',
        'Restaurante próprio, Utsu',
        'Jacuzzi no terraço do Suite Igloo',
        'Café da manhã incluído',
        'Aberto do fim de agosto ao início de abril',
      ],
    },
    'wilderness-hotel-nellim-aurora-bubble': {
      tagline: 'Uma cabana com teto de vidro na vila de Nellim, perto do lago Inari.',
      copy: [
        'Na Aurora Cabin a cama fica debaixo de um teto de vidro voltado para o norte. O aquecimento mantém o vidro sem neve. Há cama de casal, sofá-cama e banheiro privativo com chuveiro.',
        'A temporada de inverno vai do fim de novembro ao início de abril. O hotel organiza passeios, e crianças podem participar a partir dos quatro anos. O estacionamento é gratuito.',
      ],
      signature: [
        'Teto de vidro bem acima da cama',
        'O teto é voltado para o norte',
        'Cama de casal e sofá-cama',
        'Banheiro privativo com chuveiro',
        'Passeios organizados pelo hotel',
        'Estacionamento gratuito',
      ],
    },
    'star-arctic-suite': {
      tagline: 'Uma suíte de dois andares no monte Kaunispää, em Saariselkä. A cama fica no mezanino, ao lado de uma janela grande.',
      copy: [
        'A Scenic View Suite tem 30 metros quadrados. No mezanino ficam a cama e uma janela para o norte, e embaixo, um sofá-cama e uma janela para o sul. Acomoda dois adultos e duas crianças de até 11 anos. A escada do mezanino é íngreme.',
        'Se quiser sauna própria, veja a Sauna Suite ou a Aurora Sauna Suite do hotel. Os passeios com huskies e renas saem do Wilderness Center do hotel, a cerca de 15 minutos de carro.',
      ],
      signature: [
        'Janela do mezanino para o norte',
        'Varanda privativa',
        '30 metros quadrados em dois andares',
        'Dois adultos e duas crianças',
        'Janela de baixo para o sul',
        'Escada íngreme até o mezanino',
      ],
    },
    'lapland-hotels-saaga-apartment': {
      tagline: 'Um apartamento só seu em Ylläsjärvi, a 300 metros da gôndola.',
      copy: [
        'O Lapland Hotels Saaga aluga apartamentos para uma a oito pessoas. Eles ficam no terreno do hotel ou a cerca de 300 metros. Os apartamentos têm sauna própria, e as pistas do lado sul de Ylläs ficam logo ao lado.',
        'Café da manhã, roupa de cama e limpeza final estão incluídos. O spa do hotel é pago à parte. No começo do verão e no fim do outono só os apartamentos são alugados, e o spa e os restaurantes ficam fechados.',
      ],
      signature: [
        'Gôndola a 300 metros',
        'Apartamentos para 1–8 pessoas',
        'Sauna privativa',
        'Spa do hotel pago à parte',
        'O ônibus de esqui para no hotel',
        'Três restaurantes no hotel',
      ],
    },
    'apukka-resort-aurora-cabin': {
      tagline: 'Um iglu de vidro no Apukka Resort, em Rovaniemi, com banheiro privativo e teto de vidro aquecido.',
      copy: [
        'A Aurora Cabin é um iglu de vidro de 24 metros quadrados. Tem duas camas de solteiro que podem ser unidas e um sofá-cama. Até quatro pessoas podem dormir ali. Para famílias maiores há o modelo Family, para seis.',
        'Os huskies e as renas ficam no mesmo local, então você faz passeios sem precisar de carro. À beira do lago há saunas que podem ser reservadas do início de setembro ao início de abril. Você pode comer nos restaurantes do resort.',
      ],
      signature: [
        'Teto de vidro aquecido',
        '24 metros quadrados, até quatro pessoas',
        'Banheiro privativo',
        'Cortinas em todo o iglu',
        'Huskies e renas no mesmo local',
        'Sauna à beira do lago, para reservar do outono à primavera',
      ],
    },
  },
  destinations: {
    'saariselka': {
      position: 'Uma pequena vila entre os montes, ao lado do parque nacional Urho Kekkonen. O aeroporto fica em Ivalo.',
      copy: [
        'De Saariselkä você entra a pé ou de esqui direto no parque nacional Urho Kekkonen. Há várias hospedagens com teto de vidro. O Star Arctic Hotel fica no alto do monte Kaunispää, e Kakslauttanen, ao sul da vila.',
        'A vila é pequena e dá para fazer tudo a pé. O aeroporto de Ivalo fica a 25 quilômetros, cerca de meia hora de carro. Se você ficar fora da vila, reserve um traslado ou alugue um carro.',
      ],
      highlights: [
        'As cabanas de troncos com teto de vidro de Kakslauttanen',
        'Star Arctic Hotel, no monte Kaunispää',
        'O parque nacional Urho Kekkonen começa na beira da vila',
        'Aeroporto de Ivalo a meia hora de carro',
      ],
      arrival: 'O aeroporto de Ivalo (IVL) fica a 25 quilômetros. A viagem leva cerca de meia hora.',
      auroraNote: 'Na latitude de Sodankylä, a aurora aparece em média em uma a cada duas noites escuras e de céu limpo. Do topo de um monte se enxerga longe para o norte. Afaste-se a pé das luzes da vila e você verá mais.',
    },
    'inari': {
      position: 'Nosso destino mais ao norte, com o lago Inari, a cultura sámi e um céu de inverno escuro.',
      copy: [
        'A vila de Inari fica à beira do lago Inari. O lago tem mais de 3.000 ilhas. Inari também é o centro da cultura sámi na Finlândia, e o museu Siida é um bom lugar para conhecê-la.',
        'As hospedagens da nossa lista ficam fora da vila. O Aurora Village está em Ivalo, e o Wilderness Hotel Nellim, na vila de Nellim. As distâncias são longas, então você precisa de carro ou de um traslado reservado com antecedência.',
      ],
      highlights: [
        'As cabanas com teto de vidro do Aurora Village, em Ivalo',
        'Wilderness Hotel Nellim, na vila de Nellim',
        'Siida, o museu sámi, e seu museu a céu aberto',
        'Lago Inari, mais de 3.000 ilhas e cruzeiros no verão',
      ],
      arrival: 'O aeroporto de Ivalo (IVL) fica a 50 quilômetros da vila de Inari. A viagem leva cerca de 45 minutos.',
      auroraNote: 'Quanto mais ao norte, mais vezes a aurora aparece. Inari fica entre Sodankylä e Utsjoki. Sobre o gelo do lago você vê um céu amplo, sem árvores, mas pergunte antes se o gelo está seguro.',
    },
    'rovaniemi': {
      position: 'A capital da Lapônia, fácil de alcançar de avião. Suítes e iglus de vidro na floresta, fora da cidade.',
      copy: [
        'Rovaniemi tem voos diários saindo de Helsinque e voos diretos de muitas cidades da Europa. O aeroporto fica a cerca de dez quilômetros do centro. De táxi ou carro são de 10 a 15 minutos.',
        'O Arctic TreeHouse Hotel fica a uma caminhada da Vila do Papai Noel. No Apukka Resort os huskies e as renas ficam no mesmo local. Rovaniemi combina com famílias e com viagens curtas.',
      ],
      highlights: [
        'Arctic TreeHouse Hotel, perto da Vila do Papai Noel',
        'Os iglus de vidro do Apukka Resort',
        'Aeroporto a 10–15 minutos do centro',
      ],
      arrival: 'O aeroporto de Rovaniemi (RVN) fica a cerca de dez quilômetros do centro. A viagem leva de 10 a 15 minutos.',
      auroraNote: 'Rovaniemi é o nosso destino mais ao sul, então a aurora aparece menos aqui do que em Inari. As luzes da cidade também atrapalham. Fique na floresta ou saia à noite com um guia.',
    },
    'levi': {
      position: 'Uma estação de esqui em que pistas, restaurantes e hotéis ficam na mesma vila. Os iglus de vidro ficam fora da vila.',
      copy: [
        'Em Levi você pode deixar o carro parado, porque pistas, lojas e restaurantes ficam a uma caminhada uns dos outros. A temporada de esqui começa em outubro e dura até o início de maio. Há cerca de 230 quilômetros de trilhas de esqui cross-country.',
        'Na nossa lista está o Levin Iglut, a dez quilômetros da vila, na encosta de Utsuvaara. É uma boa escolha se você quer sossego e céu escuro. Se quiser sair esquiando da porta, fique na vila.',
      ],
      highlights: [
        'Levin Iglut, na encosta de Utsuvaara',
        'Pistas bem ao lado da vila',
        'Cerca de 230 quilômetros de trilhas de esqui, 28 deles iluminados',
        'Aeroporto de Kittilä a 15 quilômetros',
      ],
      arrival: 'O aeroporto de Kittilä (KTT) fica a 15 quilômetros. A viagem leva cerca de 20 minutos.',
      auroraNote: 'As luzes da vila e das pistas atrapalham quem procura a aurora. À noite, afaste-se alguns quilômetros ou fique fora da vila. Na latitude de Sodankylä, a aurora aparece em média em uma a cada duas noites escuras e de céu limpo.',
    },
    'yllas': {
      position: 'Duas vilas pequenas em lados opostos do monte, junto ao parque nacional Pallas-Yllästunturi.',
      copy: [
        'Ylläs tem mais de 60 pistas. As mais longas passam de três quilômetros e, segundo Ylläs, são as mais longas da Finlândia. Äkäslompolo fica de um lado do monte e Ylläsjärvi do outro, então escolha primeiro a vila.',
        'São cerca de 300 quilômetros de trilhas de esqui, mais de 30 deles iluminados. O apartamento da nossa lista fica em Ylläsjärvi, perto da gôndola. Combina com você se quiser cozinhar e chegar rápido às pistas.',
      ],
      highlights: [
        'O parque nacional Pallas-Yllästunturi ao lado do monte',
        'Äkäslompolo e Ylläsjärvi, vilas em lados opostos do monte',
        'Mais de 60 pistas, as mais longas com mais de três quilômetros',
        'Cerca de 300 quilômetros de trilhas de esqui, mais de 30 iluminados',
      ],
      arrival: 'Do aeroporto de Kittilä (KTT) são 35 quilômetros até Ylläsjärvi e 50 até Äkäslompolo. Até Äkäslompolo são cerca de 50 minutos de carro.',
      auroraNote: 'As vilas são pequenas, então o escuro está sempre perto. Com céu limpo, caminhe ao longo de uma trilha de esqui ou até a beira do lago. Na latitude de Sodankylä, a aurora aparece em média em uma a cada duas noites escuras e de céu limpo.',
    },
  },
  experiences: {
  },
};

export default overlay;
