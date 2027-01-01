export interface ParentInfo {
  name: string;
  phone: string;
  deceased?: boolean;
}

export interface PersonInfo {
  familyName: string;
  givenName: string;
  fullName: string;
  englishName: string;
  orderLabel: string; // 예: 장남, 차녀
  phone: string;
  father: ParentInfo;
  mother: ParentInfo;
  profilePhoto: string;
  profileCaption: string;
}

export interface TimelineItem {
  id: string;
  tag: string; // 예: 봄, 여름, 2024.03
  title: string;
  description: string;
  image: string;
}

export interface TransportItem {
  title: string;
  lines: string[];
}

export interface BankAccount {
  role: string;
  holder: string;
  bank: string;
  number: string;
  kakaoPayUrl?: string;
}

export interface AccountGroup {
  side: 'groom' | 'bride';
  title: string;
  accounts: BankAccount[];
}

export interface GuestbookEntry {
  id: string;
  writer: string;
  message: string;
  color: 'cream' | 'blush' | 'sage' | 'butter';
  created_at: string;
}

export interface RsvpPayload {
  side: 'groom' | 'bride';
  attendance: 'yes' | 'no';
  name: string;
  phone: string;
  companions: number;
  meal: 'yes' | 'no' | 'undecided';
  memo: string;
}

export interface WeddingConfig {
  meta: {
    siteUrl: string;
    title: string;
    description: string;
    ogImage: string;
  };
  opening: {
    enabled: boolean;
    subtitle: string;
    message: string;
    images: string[];
  };
  cover: {
    topArcText: string;
    bottomArcText: string;
    mainPhoto: string;
    weekdayEnglish: string;
    dateDot: string;
    accentColor: string;
  };
  groom: PersonInfo;
  bride: PersonInfo;
  weddingDate: {
    iso: string; // YYYY-MM-DDTHH:mm:ss+09:00
    year: number;
    month: number; // 1-12
    day: number;
    weekdayKo: string;
    timeKo: string; // 예: 낮 12시 30분
    ddayPrefix: string;
  };
  intro: {
    enLabel: string;
    title: string;
    /** 각 줄에서 첫 글자를 강조(삼행시/사행시 느낌)할지 여부 */
    highlightFirstCharLines: number[];
    lines: string[];
    photo: string;
  };
  middlePhotos: string[];
  timeline: {
    enLabel: string;
    title: string;
    subtitle: string;
    coverImage: string;
    items: TimelineItem[];
  };
  location: {
    enLabel: string;
    title: string;
    hallName: string;
    floorName: string;
    address: string;
    tel: string;
    lat: number;
    lng: number;
    sketchMapUrl?: string;
    transports: TransportItem[];
  };
  rsvp: {
    enLabel: string;
    title: string;
    description: string;
    buttonLabel: string;
    showOpeningPopup: boolean;
    popupDescription: string;
  };
  gallery: {
    enLabel: string;
    title: string;
    initialRows: number;
    images: { src: string; alt: string }[];
  };
  accounts: {
    enLabel: string;
    title: string;
    description: string;
    groups: AccountGroup[];
  };
  guestbook: {
    enLabel: string;
    title: string;
    subtitle: string;
    sampleEntries: GuestbookEntry[];
  };
  snap: {
    enLabel: string;
    title: string;
    description: string;
    bullets: string[];
    rewardText: string;
    previewImages: string[];
    uploadEnabled: boolean;
  };
  ending: {
    scriptTitle: string;
    image: string;
    letterLines: string[];
    signature: string;
  };
  bgm: {
    enabled: boolean;
    title: string;
    /** public/audio/bgm.mp3 를 넣으면 자동 사용됩니다. 미설정 시 잔잔한 내장 오르골 피아노 신스로 재생됩니다. */
    audioSrc?: string;
  };
}
