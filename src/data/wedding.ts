import type { WeddingConfig } from '../types/wedding';

/**
 * =========================================================================
 * 모바일 청첩장 설정 파일 (김명조 ♥ 박선혜)
 * -------------------------------------------------------------------------
 * 미확정 정보(예식 날짜·시간·예식장·연락처·계좌번호·사진)는 공란('')으로
 * 비워둔 템플릿 상태입니다.
 *
 * 확정되는 항목만 이 파일에 채우거나, `public/images/` 폴더에 사진을 넣고
 * 경로('/images/main.jpg' 등)를 입력하면 자동으로 화면에 반영됩니다.
 * =========================================================================
 */

export const WEDDING: WeddingConfig = {
  meta: {
    siteUrl: 'https://jaykim9197.github.io/wedding-myungjo-sunhye/',
    title: '김명조 ♥ 박선혜 결혼합니다.',
    description: '두 사람의 새로운 시작에 소중한 분들을 초대합니다.',
    ogImage: './og-thumbnail.png',
  },

  opening: {
    enabled: true,
    subtitle: 'OUR WEDDING DAY',
    message: '저희 두 사람, 이제 하나의 계절이 됩니다.',
    images: [],
  },

  cover: {
    topArcText: 'MAKING IT',
    bottomArcText: 'OFFICIAL',
    mainPhoto: '',
    weekdayEnglish: 'WEDDING DAY',
    dateDot: 'YYYY.MM.DD',
    accentColor: '#c9a32a',
  },

  groom: {
    familyName: '김',
    givenName: '명조',
    fullName: '김명조',
    englishName: 'MYUNGJO KIM',
    orderLabel: '차남',
    phone: '',
    father: { name: '김감빈', phone: '' },
    mother: { name: '이재수', phone: '' },
    profilePhoto: '',
    profileCaption:
      '큰 꿈과 따뜻한 마음을 가진 사람\n어떤 내일도 함께라면 든든한\n나의 자랑스러운 남편입니다.',
  },

  bride: {
    familyName: '박',
    givenName: '선혜',
    fullName: '박선혜',
    englishName: 'SUNHYE PARK',
    orderLabel: '장녀',
    phone: '',
    father: { name: '박현규', phone: '' },
    mother: { name: '장성희', phone: '' },
    profilePhoto: '',
    profileCaption:
      '웃음도 많고 꿈도 많은 사람\n언제나 함께하는 내일이 기대되는\n나의 사랑스러운 아내입니다.',
  },

  weddingDate: {
    // 예식 확정 시 예: iso: '2027-05-22T12:30:00+09:00', year: 2027, month: 5, day: 22
    iso: '',
    year: 0,
    month: 0,
    day: 0,
    weekdayKo: '',
    timeKo: '',
    ddayPrefix: '명조 ♥ 선혜의 결혼식이',
  },

  intro: {
    enLabel: 'INVITATION',
    title: '저희는 서로의 봄이 되려 합니다.',
    highlightFirstCharLines: [0, 1, 2, 3],
    lines: [
      '명확히 다가온 운명 같은 인연으로',
      '조용히 서로의 계절을 채워온 두 사람,',
      '선물처럼 찾아온 따뜻한 사랑 속에서',
      '혜성처럼 빛나는 평생을 약속하려 합니다.',
      '',
      '소중한 분들을 모시고',
      '그 따스한 시작의 첫걸음을 내딛습니다.',
    ],
    photo: '',
  },

  middlePhotos: ['', ''],

  timeline: {
    enLabel: 'TIMELINE',
    title: '만남에서 사랑으로',
    subtitle: '우리를 만든 순간들',
    coverImage: '',
    items: [
      {
        id: 't1',
        tag: '봄',
        title: '설렘이 피어나고',
        description:
          '서로에게 조금씩 마음이 기울던 순간.\n언제부턴가 서로의 하루가 궁금해졌습니다.',
        image: '',
      },
      {
        id: 't2',
        tag: '여름',
        title: '사랑이 시작되고',
        description: '각자의 하루가\n서로의 일상이 되었습니다.',
        image: '',
      },
      {
        id: 't3',
        tag: '가을',
        title: '서로에게 물들고',
        description:
          '함께하는 시간이 자연스러워지고,\n평범한 순간마저 소중한 추억이 되었습니다.',
        image: '',
      },
      {
        id: 't4',
        tag: '겨울',
        title: '마음은 더욱 따뜻해지고',
        description:
          '차가운 바람 속에서도 서로의 온기가 좋았고,\n앞으로의 모든 계절도 함께하고 싶어졌습니다.',
        image: '',
      },
      {
        id: 't5',
        tag: '그리고, 지금',
        title: '우리의 새로운 시작',
        description:
          '함께 지나온 계절을 추억하며,\n이제는 부부라는 이름으로\n우리의 평생을 시작합니다.',
        image: '',
      },
    ],
  },

  location: {
    enLabel: 'LOCATION',
    title: '오시는 길',
    hallName: '',
    floorName: '',
    address: '',
    tel: '',
    lat: 0,
    lng: 0,
    transports: [
      {
        title: '지하철 이용 시',
        lines: ['예식장 확정 후 안내 예정입니다.'],
      },
      {
        title: '버스 이용 시',
        lines: ['예식장 확정 후 안내 예정입니다.'],
      },
      {
        title: '자가용 및 주차 안내',
        lines: ['예식장 확정 후 안내 예정입니다.'],
      },
    ],
  },

  rsvp: {
    enLabel: 'R.S.V.P',
    title: '참석 의사 전달',
    description:
      '축하의 마음으로 참석해주시는 모든 분들을\n한 분 한 분 더욱 귀하게 모실 수 있도록\n참석 여부를 미리 알려주시면 감사하겠습니다.',
    buttonLabel: '참석의사 전달하기',
    showOpeningPopup: false,
    popupDescription:
      '특별한 날 축하의 마음으로 참석해주시는 모든 분들을 한 분 한 분 더욱 귀하게 모실 수 있도록, 아래 버튼으로 신랑 & 신부에게 참석 여부를 전달해 주세요.',
  },

  gallery: {
    enLabel: 'GALLERY',
    title: '웨딩 갤러리',
    initialRows: 3,
    images: Array.from({ length: 9 }, (_, i) => ({
      src: '',
      alt: `웨딩 사진 ${i + 1}`,
    })),
  },

  accounts: {
    enLabel: 'ACCOUNT',
    title: '마음 전하실 곳',
    description:
      '참석이 어려우신 분들을 위해 기재하였습니다.\n너그러운 마음으로 양해 부탁드립니다.',
    groups: [
      {
        side: 'groom',
        title: '신랑측 계좌번호',
        accounts: [
          { role: '신랑', holder: '김명조', bank: '', number: '' },
          { role: '신랑 아버지', holder: '김감빈', bank: '', number: '' },
          { role: '신랑 어머니', holder: '이재수', bank: '', number: '' },
        ],
      },
      {
        side: 'bride',
        title: '신부측 계좌번호',
        accounts: [
          { role: '신부', holder: '박선혜', bank: '', number: '' },
          { role: '신부 아버지', holder: '박현규', bank: '', number: '' },
          { role: '신부 어머니', holder: '장성희', bank: '', number: '' },
        ],
      },
    ],
  },

  guestbook: {
    enLabel: 'GUESTBOOK',
    title: '방명록',
    subtitle: '두 사람의 앞날을 따뜻한 마음으로 축복해 주세요.',
    sampleEntries: [
      {
        id: 'sample-1',
        writer: '축하 메시지 예시',
        message: '명조 ♥ 선혜 두 사람의 결혼을 진심으로 축하합니다! 아래 버튼을 눌러 첫 방명록을 남겨주세요.',
        color: 'cream',
        created_at: '2027-01-01T09:00:00Z',
      },
    ],
  },

  snap: {
    enLabel: 'WEDDING SNAP',
    title: '우리의 순간을 담아주세요',
    description:
      '예식 당일 여러분의 시선으로 담아주신\n따뜻한 사진과 영상을 공유해 주세요.',
    bullets: [
      '설렘 가득한 신랑·신부의 모습',
      '두 사람의 빛나는 입장 & 행진 순간',
      '가족, 친구들과 함께한 행복한 찰나',
    ],
    rewardText:
      '가장 멋진 순간을 공유해주신 분께는\n신랑·신부가 감사의 마음을 담아 작은 선물을 드립니다.',
    previewImages: ['', '', ''],
    uploadEnabled: true,
  },

  ending: {
    scriptTitle: 'Wedding invitation',
    image: '',
    letterLines: [
      '고마워 선혜야, 내게 와줘서.',
      '너와 함께하는 앞으로의 모든 시간을 쉼 없이 사랑할게.',
      '우리가 마주했던 모든 이야기들이 이루어지는 날까지,',
      '끊임없이 사랑할게.',
    ],
    signature: '신랑 김명조의 편지 중',
  },

  bgm: {
    enabled: true,
    title: 'Spring Waltz',
  },
};
