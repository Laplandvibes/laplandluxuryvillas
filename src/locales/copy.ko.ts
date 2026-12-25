import type { SiteCopy } from './types'

// 🔴 Yksi kerros (23.9.2026). Tassa tiedostossa oli literaalin JALKEEN toinen
// kerros (25 Object.assign- ja ko.x = ... -lausetta), joka voitti ajossa aina:
// ylemman kerroksen muokkaus ei nakynyt sivulla (ansa osui kolmesti), ja
// prerenderoija, joka poimii merkkijonot TIEDOSTOSTA, tulosti samasta kappaleesta
// kaksi eri kaannosta hakukoneversioon. Kerrokset yhdistettiin koneellisesti ja
// lopullinen objekti todettiin identtiseksi. Muokkaa vain alla olevaa literaalia.

const ko: SiteCopy = {
  nav: {
    villas: '빌라', suites: '스위트', destinations: '여행지', experiences: '프라이빗 투어',
    midnightSun: '백야', about: '회사 소개', privateInquiry: '추천 요청하기',
    openMenu: '메뉴 열기', closeMenu: '메뉴 닫기',
  },
  cta: {
    browseCollection: '빌라 보기',
    beginPrivateInquiry: '추천 요청하기',
    fullCollection: '모든 빌라',
    readProfile: '자세히 보기',
    inquire: '이 숙소 문의하기',
    viewRates: '요금 보기',
    viewOptions: '옵션 보기',
    nearbyStays: "근처의 다른 숙소",
    prevPhoto: "이전 사진",
    nextPhoto: "다음 사진",
    viewPublicRates: '요금 보기',
    orSendPrivateInquiry: '또는 저희에게 문의하세요',
    seeTheCollection: '빌라 보기',
    inquireAboutJune: '6월 일정 문의하기',
    inquireAboutJuneShort: '6월 문의하기',
    seeSummerCollection: '빌라 보기',
    fullVillaCollection: '전체 빌라 컬렉션',
    sendPrivateInquiry: '메시지 보내기',
    sendAnother: '메시지 하나 더 보내기',
    home: '홈',
    theCollection: '컬렉션',
    sending: '전송 중…',
    subscribe: '구독',
    subscribed: '구독 완료',
  },
  badges: {
    onRequest: '요금 문의',
    fromPerNight: '시작가 / 1박',
    fromPerPerson: '시작가 / 1인',
    fromPerGroup: '시작가 / 그룹',
    rate: '요금',
    bedroom: '침실',
    bedrooms: '침실',
    sleeps: '인원',
    arrival: '도착',
    aurora: '오로라',
    highlights: '하이라이트',
    villas: (n: number) => (n === 1 ? '이 지역의 숙소는 1곳입니다.' : `이 지역의 숙소는 ${n}곳입니다.`),
    villasIn: (name: string) => `${name}의 빌라`,
    villasInH2: (n: number, _name: string) => (n === 1 ? '1개 빌라가 이곳에 있습니다.' : `${n}개 빌라가 이곳에 있습니다.`),
    alsoInCollection: '함께 보기',
    threeOthers: '검토할 가치가 있는 세 개의 빌라.',
    signatureDetails: '숙소 정보',
    sixVerifyOnArrival: '도착 시 확인 가능한 여섯 가지.',
    theDestination: '위치',
    fullCollectionShort: '전체 컬렉션',
  },
  editorial: {
    pickLabel: '편집부 선정',
    pickReason: '이 페이지에서 Google 평점이 가장 높은 곳',
    ratingLine: 'Google {r}, 리뷰 {n}개',
    ratingAria: '새 탭에서 Google 리뷰 열기',
    verifiedOn: '{d} 기준',
    ratingScope: '평점은 개별 객실이 아니라 {p} 전체에 대한 것입니다',
  },
  photo: {
    "credit": "사진",
    "inPicture": "사진 속: {what}",
    "cropped": "잘라냄",
    "nellim": "Inari 호수 기슭의 Nellim 마을, 호텔 자체가 아닙니다",
    "nellimLake": "이나리 호수 위의 오로라, 호텔 자체는 아닙니다",
    "heroSummer": "낮게 드리운 햇살 아래 고요하고 안개 낀 호수의 바위 곶에 선 통나무집과 그 옆의 키 큰 소나무",
    "heroWinter": "로바니에미의 눈 덮인 소나무 숲, 기둥 위에 놓인 Arctic TreeHouse Hotel의 유리 외벽 스위트",
    "heroAlt": {
      "aboutWinter": "첫눈이 내린 뒤 해 질 녘 레비에서 불을 밝힌 목조 샬레",
      "aboutSummer": "킬피스야르비 호수를 내려다보는 잎이 무성한 자작나무와 아직 잔설이 남은 건너편 펠",
      "destinationsWinter": "2월 아침 분홍빛에 물든 팔라스툰투리와 서리 내린 가문비나무, 그 기슭의 작은 오두막",
      "destinationsSummer": "한여름의 킬피스야르비 호수와 건너편 노르웨이의 펠",
      "inquiryWinter": "3월에 얼어붙은 예리스 호수와 그 뒤의 숲으로 덮인 할티올레토 펠",
      "inquirySummer": "누오르감 테노강 기슭의 백야 저녁",
      "suitesWinter": "3월 저녁, 얼어붙은 이나리 호수 위로 아치를 그리는 초록 오로라",
      "suitesSummer": "한여름 킬피스야르비 위, 햇살을 받은 사나산의 자작나무 비탈",
      "midnightSun": "7월 23일 23시 02분, 노르웨이 북부 타나의 고요한 펠 호수 위에 뜬 한밤의 태양. 테노강 계곡 건너 우츠요키에서 약 20km",
      "villas": "침대에서 유리 지붕 너머로 본 오로라",
      "experiences": "별이 총총한 밤, 검은 나무 실루엣 위의 초록 오로라"
    }
  },
  tier: {
    signature: '자주 추천하는 숙소',
    private: '목록에 있는 숙소',
    reserve: '문의로만 가능',
  },
  category: {
    'glass-roof': '유리 지붕 숙소',
    'log-estate': '통나무 빌라',
    'designer-suite': '디자이너 스위트',
    'alpine-chalet': '펠 아파트',
    'lakeside-retreat': '호숫가 숙소',
  },
  inquiry: {
    eyebrow: '추천 요청하기',
    defaultTitle: '라플란드 여행을 더 조용히 계획하는 방법.',
    defaultBody: '날짜와 인원, 여행에서 바라는 점을 알려 주세요. 사람이 직접 메시지를 읽고 영업일 기준 하루 안에 맞는 숙소를 추천해 드립니다. 계정은 필요하지 않습니다.',
    inquireBtn: '추천 요청하기',
    emailLabel: 'private@laplandvibes.com',
    badges: { anonymous: '이름은 필요 없습니다', reply: '영업일 1일 이내 답변', rates: '예약은 숙소에 직접' },
  },
  midnightSunBand: {
    eyebrow: '로바니에미 6월 6일~7월 7일',
    h2: '빛이 끊이지 않는 여름, 그 빌라들.',
    body: '여름에는 유리 지붕 너머로 환한 밤하늘이 보입니다. 호수의 얼음이 녹고 숲을 걸을 수 있습니다. 여름에 문을 닫는 숙소도 있으니 항공권을 예약하기 전에 확인하세요.',
    primary: '라플란드의 여름 알아보기',
    secondary: '6월 일정 문의하기',
  },
  newsletter: {
    eyebrow: 'LaplandVibes 뉴스레터',
    h2: '빈 빌라 날짜와 조용한 주간.',
    lede: '새로 비게 된 날짜와 새 숙소를 알려 드립니다. 오로라 예보를 읽는 법도 배울 수 있습니다. 핀란드에서 글을 쓰며, 전할 이야기가 있을 때만 보냅니다.',
    emailPlaceholder: 'your@email.com',
    footnote: '언제든지 클릭 한 번으로 구독을 취소할 수 있습니다.',
    welcome: '구독이 완료되었습니다. 첫 메일은 일주일 안에 도착합니다.',
    already: '이미 구독 중입니다.',
    invalidEmail: '이메일 주소를 확인해 주세요.',
    networkError: '연결이 끊겼습니다. 다시 시도해 주세요.',
    genericError: '구독하지 못했습니다. 잠시 후 다시 시도해 주세요.',
  },
  affiliateDisclosure: {
    compact: '광고 링크입니다. 이 링크로 예약하시면 저희가 수수료를 받습니다. 고객님이 내는 요금은 달라지지 않습니다.',
    full: '이 페이지에는 광고 링크가 있습니다. 링크로 예약하시면 LaplandLuxuryVillas가 수수료를 받습니다. 고객님이 내는 요금은 달라지지 않습니다.',
  },
  hero: {
    home: {
      eyebrow: '숙소 {nFig}곳, 지역 {mFig}곳',
      title: '라플란드 빌라, 짐작 없이 고르세요.',
      lede: "라플란드 {m}개 지역에서 고른 숙소 {n}곳입니다. 유리 지붕이나 큰 창이 있어 침대에서 하늘이 보이는 곳이 많습니다. 예약은 언제나 숙소에 직접 합니다.",
      primary: '빌라 보기',
      secondary: '추천 요청',
    },
    villas: {
      eyebrow: '빌라 목록',
      title: '빌라 {nFig}곳, 목적지 {mFig}곳. 메시지 하나면 됩니다.',
      lede: '유리 지붕 캐빈, 스위트, 윌래스의 아파트를 소개합니다. 숙소 유형으로 목록을 걸러 볼 수 있습니다. 어떤 곳이 맞을지 모르겠다면 날짜와 인원을 알려 주세요. 추천해 드리겠습니다.',
    },
    suites: { eyebrow: '스위트', title: '빌라가 필요하지 않을 때, 그러나 글래스 루프는 필요할 때.', lede: '둘이 머물기 좋은 스위트와 유리 지붕 캐빈입니다. 아이 두 명까지 함께 묵을 수 있는 곳도 있습니다. 예약하기 전에 숙소 페이지에서 인원을 확인하세요.' },
    destinations: { eyebrow: '여행지', title: 'Saariselkä, Inari, Rovaniemi, Levi, Ylläs.', lede: '장소를 먼저 고르고 그다음에 빌라를 고르세요. 북쪽으로 갈수록 오로라가 더 자주 보입니다. 비행기로 가기 가장 쉬운 곳은 로바니에미입니다. 레비와 윌래스에서는 스키를 탈 수 있습니다.' },
    experiences: { eyebrow: '프라이빗 투어', title: '오로라, 야생 그리고 그 밖의 프라이빗 투어.', lede: '대부분의 투어는 우리 일행끼리만 진행됩니다. 요금과 가능한 날짜는 예약 페이지에 나옵니다. 출발 장소도 그곳에서 확인하세요.' },
    midnightSun: {
      eyebrow: '로바니에미 6월 6일~7월 7일',
      title: '해가 지지 않는 기간.',
      lede: '백야 기간에는 해가 전혀 지지 않습니다. 북쪽으로 갈수록 기간이 길어집니다. 여름에 문을 닫는 숙소도 있으니 일정은 일찍 문의하세요.',
      primary: '6월 일정 문의하기', secondary: '빌라 보기',
    },
    inquiry: { eyebrow: '추천 요청하기', title: '하나의 비공개 메시지, 하나의 큐레이션된 셔틀리스트.', lede: '날짜와 인원, 여행에서 바라는 점을 알려 주세요. 영업일 기준 하루 안에 답장합니다.' },
    about: { eyebrow: '회사 소개', title: '누가 만드는지, 그리고 무엇을 하지 않는지.', lede: '핀란드 라플란드의 숙소 {n}곳을 소개합니다. 예약은 언제나 숙소에 직접 합니다. 허락 없이 연락처를 다른 곳에 전달하지 않습니다.' },
  },
  home: {
    packages: {
      "eyebrow": "여행 아이디어",
      "h2": "라플란드에서 보내는 세 가지 일주일, 마지막 저녁까지 짜 두었습니다.",
      "lede": "일주일마다 숙소와 렌터카, 그리고 떠나기 전에 예약해 두면 좋은 투어가 하나씩 있습니다. 예약은 각 회사의 페이지에서 따로 합니다. 날짜를 입력하면 렌터카 요금이 나옵니다.",
      "season": "시기",
      "stay": "어디에서 자는지",
      "car": "어떻게 이동하는지",
      "night": "떠나기 전에 예약하세요",
      "home": "집으로 가져갈 것",
      "homeLede": "이딸라, 마리메꼬, 코스타 보다를 한 온라인 상점에서.",
      "carFrom": "렌터카 {airport}",
      "ctaCar": "렌터카 요금 보기",
      "ctaNight": "투어 보기",
      "ctaNightInquiry": "저희에게 문의하세요",
      "items": [
        {
          "title": "사리셀카에서 보내는 오로라 일주일",
          "season": "9월부터 3월까지",
          "airport": "Ivalo 공항에서",
          "story": [
            "Star Arctic Hotel은 카우니스패 언덕에 있습니다. Scenic View Suite에서는 큰 창 옆 로프트에서 잠을 잡니다. 침대에서 오로라를 찾아보고 싶다면 북쪽 스위트를 요청하세요.",
            "이발로 공항에서 사리셀카까지는 차로 약 30분입니다. 차가 있으면 저녁에 마을 불빛에서 벗어날 수 있습니다. 사진 투어는 떠나기 전에 예약하는 편이 좋습니다."
          ],
          "night": "프라이빗 오로라 사진 투어"
        },
        {
          "title": "로바니에미에서 보내는 크리스마스 일주일",
          "season": "12월부터 1월까지",
          "airport": "Rovaniemi 공항에서",
          "story": [
            "Arctic TreeHouse Hotel은 산타클로스 마을까지 걸어갈 수 있는 숲속에 있습니다. 스위트에는 북쪽을 향한 큰 유리벽이 있습니다. 조식이 포함됩니다.",
            "차가 있으면 오우나스바라, 강변, 라누아 동물원에 갈 수 있습니다. 요청하면 호텔에서 전담 셰프와 함께하는 야외 저녁 식사도 준비해 줍니다. 날짜를 알려 주시면 저희가 대신 문의해 드립니다."
          ],
          "night": "전담 셰프의 저녁 식사"
        },
        {
          "title": "칵슬라우타넨과 이나리 호수의 백야",
          "season": "6월",
          "airport": "Ivalo 공항에서",
          "story": [
            "6월에는 칵슬라우타넨에서 해가 지지 않습니다. Kelo-Glass Igloo의 침실은 유리 지붕이니 수면 안대를 챙기세요. 전용 사우나와 벽난로, 작은 주방도 있습니다.",
            "이나리 호수에서는 사미족의 신성한 섬 우콘사리를 도는 크루즈를 탈 수 있습니다. 배는 시이다 박물관 옆에서 떠납니다. 일행끼리 배 전체를 빌리는 것도 문의할 수 있습니다."
          ],
          "night": "우콘사리를 도는 이나리 호수 크루즈"
        }
      ]
    },
    philosophy: {
    eyebrow: '예약 방법',
    h2: '저희는 검증하고 제안합니다. 예약은 숙소에서 직접 하세요.',
    items: [
      { title: '숙소 공식 사이트에서 확인한 정보', body: '목록에는 숙소 {n}곳이 있습니다. 정보는 각 숙소의 공식 사이트에서 읽었습니다. 바뀐 내용이 있으면 고칩니다.' },
      { title: '영업일 기준 하루 안에 추천', body: '날짜와 인원, 원하는 점을 알려 주세요. 맞는 숙소를 추천해 드립니다. 비용은 없으며 꼭 예약하지 않아도 됩니다.' },
      { title: '요금은 숙소가 정합니다', body: '링크를 따라가면 예약 페이지에서 원하는 날짜의 요금을 볼 수 있습니다. 온라인에 요금이 없으면 숙소에 문의하세요. 저희는 결제도 예약도 받지 않습니다.' },
    ],
  },
    signature: { eyebrow: "추천 숙소 네 곳", h2: '라플란드 컬렉션의 네 가지 앵커.', lede: '라플란드의 어느 지역으로 갈지 아직 정하지 못했다면 여기서 시작하세요. 각 페이지에서 몇 명에게 맞는지, 무엇이 있는지 알려 드립니다.' },
    destinations: { eyebrow: '다섯 지역', h2: '다섯 곳, 각각 분명한 이유.' },
  },
  villasPage: {
    leadTitle: '이 컬렉션에 담긴 것',
    leadP1: '카드마다 호텔 전체가 아니라 객실 유형 하나를 소개합니다. 그래서 무엇을 예약하는지 정확히 알 수 있습니다. 대부분의 숙소에는 다른 객실도 있으며 예약 페이지에서 볼 수 있습니다.',
    leadP2: '평점은 Google에서 가져온 것입니다. 언제나 숙소 전체에 대한 평점이며 개별 객실의 평점이 아닙니다. 평점을 확인한 날짜는 카드에 표시됩니다.',
    filters: { all: '전체', glassRoof: '글래스 루프', logEstate: '통나무 빌라', designerSuite: '디자이너 스위트', alpineChalet: '펠 아파트', lakeside: '호숫가' },
    noVillas: '지금은 이 그룹에 숙소가 없습니다. 전체를 보거나 추천을 요청하세요.',
    inquiryTitle: '딱 맞는 것을 찾지 못하셨나요?',
    inquiryBody: '어떤 곳을 찾으시는지 알려 주세요. 이 목록에 없는 숙소도 추천해 드릴 수 있습니다.',
  },
  suitesPage: {
    intro: {
      p1Pre: '이 페이지에는 두 종류의 객실이 있습니다. 하나는 ',
      designerSuite: '디자이너 스위트',
      p1Mid: '로, 큰 창이나 유리벽이 숲이나 펠을 향해 있습니다. 다른 하나는 ',
      glassRoof: '유리 지붕 캐빈',
      p1Post: '으로, 침대에서 바로 하늘이 보입니다.',
    },
    inquiryTitle: '두 개의 스위트 예약, 또는 프라이빗 플로어?',
    inquiryBody: '나란히 있는 스위트 두 개를 연결할 수 있는 숙소도 있습니다. 날짜와 인원을 알려 주시면 가능한지 알아보겠습니다.',
  },
  destinationsPage: {
    leadTitle: '다섯 장소, 다섯 가지 하늘',
    leadP1: '가장 북쪽은 이나리와 사리셀카이며, 두 곳 모두 이발로 공항으로 갑니다. 로바니에미는 식당과 편의 시설이 가장 많은 도시입니다. 레비는 슬로프가 마을 바로 옆에서 시작됩니다. 윌래스에는 작은 마을 두 곳과 많은 크로스컨트리 코스가 있습니다.',
    leadP2: '지역마다 어느 공항으로 가야 하는지, 공항에서 얼마나 걸리는지 알려 드립니다. 밤이 어두운 시기와 그 지역의 숙소도 볼 수 있습니다.',
    destinationLabel: (i: number) => `여행지 0${i + 1}`,
    readTheProfile: (name: string) => `${name} 자세히 보기`,
  },
  destinationPage: {
    backLink: '여행지',
    eyebrow: '핀란드 라플란드',
    arrival: '가는 방법',
    aurora: '오로라',
    highlights: '이곳에 있는 것',
    villasHere: (n: number) => (n === 1 ? '이 지역의 숙소는 1곳입니다.' : `이 지역의 숙소는 ${n}곳입니다.`),
    villasHereH2: (n: number) => (n === 1 ? '1개 빌라가 이곳에 있습니다.' : `${n}개 빌라가 이곳에 있습니다.`),
    fullCollection: '모든 빌라',
    inquiryTitle: (name: string) => `프라이빗 ${name} 여행 계획하기.`,
    inquiryBody: '날짜와 인원, 원하는 점을 알려 주세요. 영업일 기준 하루 안에 맞는 숙소를 추천해 드립니다.',
  },
  experiencesPage: {
    sections: {
      aurora: { title: '오로라', intro: '오로라는 하늘이 어둡고 맑을 때만 보이므로 아무도 약속할 수 없습니다. 프라이빗 투어에서는 가이드가 하늘이 갠 곳까지 차를 몰고 갈 수 있습니다. 여행 초반에 예약하면 다시 시도할 시간이 생깁니다.' },
    wilderness: { title: '야생', intro: '스노모빌, 순록, 눈 마을, 킹크랩 사파리, 쇄빙선 크루즈가 있습니다. 투어는 몇 시간짜리부터 하루 종일 걸리는 것까지 있습니다. 어린아이의 나이 제한은 예약하기 전에 문의하세요.' },
    other: { title: '그 밖의 프라이빗 투어', intro: '약혼이나 결혼식 뒤의 촬영을 맡길 사진작가를 예약할 수 있습니다. 또 하나는 로바니에미에서 노르웨이 해안까지 가는 나흘간의 자동차 여행입니다.' },
    onRequest: { eyebrow: '저희에게 문의하세요', title: '셰프와 이동은 저희가 대신 문의합니다.', intro: '전담 셰프나 공항 교통편은 이 페이지에서 바로 예약할 수 없습니다. 날짜와 묵는 곳을 알려 주세요. 숙소에 물어보고 답해 드립니다.', cta: '셰프나 교통편 문의하기' },
  },
  },
  midnightSunPage: {
    facts: [{ value: '32', label: '일간 이어지는 로바니에미의 백야' }, { value: '24시간', label: '하지 무렵 하루 중 밝은 시간' }, { value: '5월 22일~7월 22일', label: '이나리에서 해가 지지 않는 기간' }, { value: '50%', label: '이나리, 가장 북쪽에 있는 지역' }],
    fourReasons: '여름에 와야 하는 네 가지 이유',
    h2: '여름의 라플란드는 별개의 장소입니다.',
    reasons: [
    { title: '밤이 환합니다', body: '유리 지붕 아래에서는 침대에 누워 여름 밤하늘을 볼 수 있습니다. 밝으면 잠을 잘 못 주무신다면 암막 커튼이 있는지 물어보세요. 만약을 위해 수면 안대도 챙기세요.' },
    { title: '호수와 산책로가 열립니다', body: '여름에는 하이킹, 패들링, 낚시를 할 수 있습니다. 이나리 호수에서는 우콘사리섬을 도는 크루즈를 탈 수 있습니다. 한여름에는 모기가 많으니 모기장을 챙기세요.' },
    { title: '여름에 문을 여는 숙소가 있습니다', body: 'Aurora Village는 일 년 내내 문을 엽니다. Levin Iglut은 4월 초부터 8월 말까지 문을 닫습니다. Saaga에서는 6월에 아파트를 빌릴 수 있지만 스파와 식당은 쉽니다.' },
    { title: '하루가 온전히 내 시간입니다', body: '늦은 시간에도 환해서 저녁을 먹고 나서도 나설 수 있습니다. 한밤중에 펠에 올라도 됩니다.' },
  ],
    summerCollection: {
    eyebrow: '여름 숙소', h2: '네 가지 빌라 캐릭터, 여름빛 속에서.',
    lede: '어떤 곳에 묵고 싶은지 고르는 데 도움이 되는 네 가지 예입니다. 원하는 날짜에 어떤 곳이 비어 있는지 문의하세요.',
    cards: [
      { title: '유리 지붕 캐빈', copy: '침대가 유리 지붕 아래에 있고 주위는 푸른 숲입니다. 둘이 묵기 좋습니다.' },
      { title: '호숫가 통나무 빌라', copy: '사우나를 하고 전용 물가에서 수영할 수 있습니다. 가족이나 친구들과 함께하기 좋습니다.' },
      { title: '펠 기슭의 아파트', copy: '가까운 곳에서 하이킹 코스가 시작되고, 주방이 있어 비용을 아낄 수 있습니다. 매일 야외로 나갈 계획이라면 좋은 선택입니다.' },
      { title: '숲속 스위트', copy: '큰 창이 숲을 향하고 호텔 서비스도 가깝습니다. 직접 요리하고 싶지 않은 분께 맞습니다.' },
    ],
  },
    planning: { h2: '백야 여행 계획에 대한 짧은 메모.', p1: '먼저 날짜를 정하세요. 백야는 로바니에미에서 약 한 달, 이나리에서 두 달 이어집니다. 그다음 숙소가 그때 문을 여는지 확인하세요.', p2: '여름 일정은 연초에 문의하시는 편이 좋습니다. 빈 날짜가 생길 수 있으니 나중에 문의해도 괜찮습니다.', quoting: '지금 {year}년 여름 일정을 문의할 수 있습니다' },
    inquiryTitle: '백야 여행 문의하기.',
    inquiryBody: '날짜와 인원, 원하는 점을 알려 주세요. 그때 문을 여는 숙소를 영업일 기준 하루 안에 알려 드립니다.',
  },
  inquiryPage: {
    eyebrow: '문의 양식',
    h2: '그리고 계신 모습을 말씀해 주세요.',
    intro: '자세히 알려 주실수록 더 잘 추천해 드릴 수 있습니다. 이름은 필요 없습니다. 답장할 수 있도록 이메일 주소를 남겨 주세요.',
    fields: {
    headcount: '인원', tripIntent: '여행 유형', budget: '1박 예산',
    datesLabel: '날짜', datesHint: '예를 들어 2월 14일~21일, 또는 3월 초 5박', datesPlaceholder: '선택 사항',
    messageLabel: '그 밖의 요청', messageHint: '예를 들어 전담 셰프, 장애인 편의, 특별 식단, 사진 촬영 등',
    nameLabel: '이름 (선택)', namePlaceholder: '비워 두셔도 됩니다', emailLabel: '이메일 주소', emailHint: '이 주소로 답장합니다. 주소가 없으면 답장할 수 없습니다.', emailPlaceholder: 'name@example.kr',
  },
    options: {
    headcount: ['1–2명', '3–4명', '5–6명', '7–10명', '더 큰 그룹'],
    intent: ['오로라, 라플란드는 처음입니다', '오로라, 라플란드에 가 본 적이 있습니다', '여름의 백야', '크리스마스 또는 새해', '가족 여행', '기념일이나 파티', '신혼여행 또는 둘만의 여행', '기타, 아래에 적겠습니다'],
    budget: ['€1,000 / 박 미만', '€1,000 – €2,500 / 박', '€2,500 – €5,000 / 박', '€5,000+ / 박', '우리 일행이 숙소 전체 사용', '말씀하지 않겠습니다'],
  },
    submit: '메시지 보내기',
    sending: '전송 중…',
    successH2: '감사합니다. 메시지를 잘 받았습니다',
    successBody: '영업일 기준 하루 안에 답장합니다. 다음 주소로 직접 보내셔도 됩니다',
    successFollowUp: '.',
    errorFallback: '메시지를 보내지 못했습니다. 다음 주소로 연락해 주세요',
    fallbackNotice: '양식이 작동하지 않았습니다. 메시지를 보낼 수 있도록 이메일을 열어 드립니다.',
    fineprint: '메시지는 암호화되어 핀란드의 메일함 한 곳으로만 전달됩니다. 광고에 쓰지 않습니다.',
    trustStrip: [
    { title: '이름은 필요 없습니다', body: '답장할 수 있는 주소만 있으면 됩니다.' },
    { title: 'private@laplandvibes.com', body: '메시지는 월요일부터 금요일까지 읽습니다. 사람이 영업일 기준 하루 안에 직접 답장합니다.' },
    { title: '정보는 저희만 보관합니다', body: '허락 없이 연락처를 숙소에 전달하지 않습니다.' },
  ],
  },
  aboutPage: {
    sections: [
    { title: '이 컬렉션이 존재하는 이유', paragraphs: [
      '라플란드에는 호텔과 오두막이 많고 요금 차이도 큽니다. 하룻밤에 수백 유로가 든다면 그 돈으로 무엇을 누리는지 미리 알고 싶기 마련입니다.',
      '그래서 빌라와 스위트를 추린 짧은 목록을 운영합니다. 몇 명에게 맞는지, 무엇이 있는지, 어떻게 가는지 알려 드립니다.',
    ]},
    { title: '이 사이트가 하지 않는 일', paragraphs: [
      '저희는 빌라를 소유하지 않으며 예약도 결제도 받지 않습니다. 라플란드의 모든 숙소를 싣는 것도 아닙니다. 전체 숙소는 저희 사이트 laplandstays.com에서 볼 수 있습니다.',
      '일부 예약 링크에서 소액의 수수료를 받습니다. 고객님의 요금이나 추천 내용에는 영향을 주지 않습니다. 유료 광고에는 항상 광고라고 표시합니다.',
    ]},
    { title: '누가 운영하나', paragraphs: [
      { type: 'link', pre: '이 사이트는 핀란드 라플란드의 LaPeso Oy가 운영합니다. 같은 작은 팀이 ', label: 'LaplandVibes', href: 'https://laplandvibes.com', post: ' 및 라플란드의 다른 여행 사이트도 만듭니다.' },
      '메시지는 사람이 읽고 사람이 답합니다. 목록에 맞는 숙소가 없으면 솔직하게 말씀드리고 다른 곳을 추천합니다.',
    ]},
    { title: '받지 않는 두 가지 여행', paragraphs: [
      '하객이 30명을 넘는 결혼식이나 리조트 전체가 필요한 기업 행사는 도와드리지 않습니다. 대신 맡아 줄 곳을 기꺼이 알려 드립니다.',
    ]},
  ],
  },
  villaDetailPage: {
    backLink: '컬렉션',
    bedroom: '침실',
    bedrooms: '침실',
    sleeps: '인원',
    fromPerNight: '시작가 / 1박',
    nightlyHint: '요금은 숙소의 공식 페이지에서 가져온 것입니다. 최종 요금은 날짜, 숙박 일수, 포함 사항에 따라 달라집니다.',
    rate: '요금',
    onRequest: '요금 문의',
    reserveHint: '이 숙소의 요금은 온라인에 없습니다. 숙소에 문의하세요.',
    beginInquiry: '이 숙소 문의하기',
    viewRates: '요금과 가능한 날짜 보기',
    orSendInquiry: '또는 저희에게 문의하세요',
    signatureEyebrow: '숙소 정보',
    signatureH2: '도착 시 확인 가능한 여섯 가지.',
    destinationEyebrow: '위치',
    readProfile: (name: string) => `${name} 자세히 보기`,
    inquiryTitle: (dest: string) => `${dest} 문의 시작하기.`,
    inquiryBody: '날짜와 인원, 원하는 점을 알려 주세요. 요금을 어디서 볼 수 있는지, 또 어떤 곳을 살펴볼 만한지 영업일 기준 하루 안에 알려 드립니다.',
    alsoEyebrow: '함께 보기',
    alsoH2: '검토할 가치가 있는 세 개의 빌라.',
  },
  notFound: {
    eyebrow: '페이지를 찾을 수 없습니다',
    body: '페이지가 삭제되었거나 주소가 잘못되었습니다. 아래에서 빌라나 지역 페이지로 이동하세요.',
    home: '홈',
    collection: '컬렉션',
  },
  contactPage: {
    seoTitle: '문의',
    seoDescription: '단일 프라이빗 메일함: private@laplandvibes.com. 핀란드 라플란드의 LaPeso Oy가 운영합니다. 언론·제휴·직접 거래 문의처는 아래에 있습니다.',
    eyebrow: '문의',
    h1: '하나의 메일함, 하나의 운영자.',
    cards: {
      private: {
        eyebrow: '여행 계획',
        body: '숙소, 날짜, 요금에 대해 물어보세요. 영업일 기준 하루 안에 답장합니다.',
      },
      press: {
        eyebrow: '언론 및 파트너',
        body: '함께 일하고 싶은 기자와 기업을 위한 연락처입니다.',
      },
      deals: {
        eyebrow: '숙소 소유주',
        body: '라플란드에 빌라를 소유하거나 임대하고 계신가요? 알려 주세요. 제안받은 곳 가운데 일부만 목록에 올립니다.',
      },
      general: {
        eyebrow: '기타 문의',
        body: '의견, 오류 제보, 그 밖의 질문. 답장까지 며칠 걸릴 수 있습니다.',
      },
    },
    privateCta: '추천 요청하기',
    operatorEyebrow: '사이트 운영사',
    location: '핀란드 라플란드. 핀란드에 등록된 회사입니다.',
    aboutPre: '자세한 내용은 다음 페이지에서 볼 수 있습니다 ',
    aboutLabel: '회사 소개',
    aboutPost: '.',
  },
  footerNote:
    '숙소 정보는 2026년 12월에 각 숙소의 공식 사이트에서 읽었습니다. 일부 예약 링크에서 소액의 수수료를 받습니다. 추천 내용에는 영향을 주지 않습니다.',
  footerPillars: [
    { name: '빌라', href: '/villas' },
    { name: '스위트', href: '/suites' },
    { name: '여행지', href: '/destinations' },
    { name: '프라이빗 투어', href: '/experiences' },
    { name: '백야', href: '/midnight-sun' },
    { name: '추천 요청하기', href: '/private-inquiry' },
  ],
}


export default ko
