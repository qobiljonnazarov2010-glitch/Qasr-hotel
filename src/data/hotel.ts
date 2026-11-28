export type ThemeMode = 'light' | 'dark';

export type LanguageCode =
  | 'uz'
  | 'ru'
  | 'en'
  | 'tg'
  | 'ky'
  | 'kk'
  | 'es'
  | 'it'
  | 'de'
  | 'hi'
  | 'ja'
  | 'ko'
  | 'ar'
  | 'fa'
  | 'pt'
  | 'tk'
  | 'ur'
  | 'bn';

export interface LanguageOption {
  code: LanguageCode;
  nativeName: string;
  englishName: string;
  rtl?: boolean;
  bookingLang: string;
}

export const LANGUAGES: LanguageOption[] = [
  { code: 'uz', nativeName: 'Oʻzbekcha', englishName: 'Uzbek', bookingLang: 'uz' },
  { code: 'ru', nativeName: 'Русский', englishName: 'Russian', bookingLang: 'ru' },
  { code: 'en', nativeName: 'English', englishName: 'English', bookingLang: 'en' },
  { code: 'tg', nativeName: 'Тоҷикӣ', englishName: 'Tajik', bookingLang: 'ru' },
  { code: 'ky', nativeName: 'Кыргызча', englishName: 'Kyrgyz', bookingLang: 'ru' },
  { code: 'kk', nativeName: 'Қазақша', englishName: 'Kazakh', bookingLang: 'ru' },
  { code: 'es', nativeName: 'Español', englishName: 'Spanish', bookingLang: 'en' },
  { code: 'it', nativeName: 'Italiano', englishName: 'Italian', bookingLang: 'en' },
  { code: 'de', nativeName: 'Deutsch', englishName: 'German', bookingLang: 'en' },
  { code: 'hi', nativeName: 'हिन्दी', englishName: 'Hindi', bookingLang: 'en' },
  { code: 'ja', nativeName: '日本語', englishName: 'Japanese', bookingLang: 'en' },
  { code: 'ko', nativeName: '한국어', englishName: 'Korean', bookingLang: 'en' },
  { code: 'ar', nativeName: 'العربية', englishName: 'Arabic', rtl: true, bookingLang: 'en' },
  { code: 'fa', nativeName: 'فارسی', englishName: 'Persian', rtl: true, bookingLang: 'en' },
  { code: 'pt', nativeName: 'Português', englishName: 'Portuguese', bookingLang: 'en' },
  { code: 'tk', nativeName: 'Türkmençe', englishName: 'Turkmen', bookingLang: 'ru' },
  { code: 'ur', nativeName: 'اردو', englishName: 'Urdu', rtl: true, bookingLang: 'en' },
  { code: 'bn', nativeName: 'বাংলা', englishName: 'Bengali', bookingLang: 'en' },
];

export const HOTEL_INFO = {
  name: 'Qasr Hotel',
  city: 'Kokand',
  region: 'Fergana Region',
  country: 'Oʻzbekiston',
  address: 'Ulitsa Turkistan 28Е, 150700, Kokand, Fergana Region, Oʻzbekiston',
  phoneRaw: '+998901512002',
  phoneFormatted: '+998 90 151 20 02',
  coordinates: {
    lat: 40.544298,
    lng: 70.939464,
  },
  logoImage: '/assets/aistudio/image_08bcf2af.png',
  heroExteriorImage: '/assets/aistudio/image_2c376b7f.png',
  links: {
    officialBookingDefault:
      'https://qasrhotelkokand.uz/booking/?googlesource=mapresults&userdevice=desktop&be-lng=uz&be-cur=UZS&be-adults=2&be-children-age=&access-code-plain=&be-room=5075527&be-offer=10161092&be-package-id=10161092.5075527.0.10185331&be-nights=1&be-date=2026-11-30&utm_source=gha&utm_medium=free',
    myBookingDefault:
      'https://mybooking.uz/en/hotels-landing?hotel_id=11f4af6f-c6ea-42f3-8a9c-669c953d8c36&room_id=8439&package_id=3101&checkin=30.11.2026&checkout=01.12.2026&adults=2&children=0&rooms=1&local=0&source=google&utm_source=google&utm_medium=hotelads&utm_campaign=gha&utm_content=11f4af6f-c6ea-42f3-8a9c-669c953d8c36&device=desktop&currency=UZS',
    googleMaps: 'https://maps.app.goo.gl/i9BfghNYMcZtz2sYA',
    yandexMaps:
      'https://yandex.uz/maps/org/qasr_hotel/242922034160/?ll=70.939464%2C40.544298&z=16',
    telegramManager: 'https://t.me/Qasr_Hotel_HR',
    instagram: 'https://www.instagram.com/qasrhotel_uz/',
  },
};

export interface RoomCategory {
  id: 'deluxe-king' | 'standard-twin' | 'family-triple';
  adultsDefault: number;
  sizeSqm: number;
  bedsCount: number;
  images: string[];
  beRoomId: string;
  myBookingRoomId: string;
}

export const ROOM_CATEGORIES: RoomCategory[] = [
  {
    id: 'deluxe-king',
    adultsDefault: 2,
    sizeSqm: 28,
    bedsCount: 1,
    images: [
      '/assets/aistudio/image_758cacc5.png',
      '/assets/aistudio/image_872c2832.png',
    ],
    beRoomId: '5075527',
    myBookingRoomId: '8439',
  },
  {
    id: 'standard-twin',
    adultsDefault: 2,
    sizeSqm: 26,
    bedsCount: 2,
    images: [
      '/assets/aistudio/image_3b3449e6.png',
      '/assets/aistudio/image_0747143f.png',
      '/assets/aistudio/image_23a54e4d.png',
      '/assets/aistudio/image_94b4e896.png',
    ],
    beRoomId: '5075527',
    myBookingRoomId: '8439',
  },
  {
    id: 'family-triple',
    adultsDefault: 3,
    sizeSqm: 34,
    bedsCount: 3,
    images: [
      '/assets/aistudio/image_dcb082c8.png',
      '/assets/aistudio/image_0747143f.png',
    ],
    beRoomId: '5075527',
    myBookingRoomId: '8439',
  },
];

export type GalleryCategory = 'all' | 'exterior' | 'rooms' | 'reception';

export interface GalleryPhoto {
  id: string;
  src: string;
  category: Exclude<GalleryCategory, 'all'>;
  titleKey:
    | 'facadeMain'
    | 'entranceFlags'
    | 'courtyardParking'
    | 'receptionDesk'
    | 'kingSuite'
    | 'kingLounge'
    | 'tripleSuite'
    | 'twinDeluxe'
    | 'twinDesk'
    | 'twinClassic'
    | 'twinCorner';
}

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'facade-main',
    src: '/assets/aistudio/image_2c376b7f.png',
    category: 'exterior',
    titleKey: 'facadeMain',
  },
  {
    id: 'entrance-flags',
    src: '/assets/aistudio/image_f93d78df.png',
    category: 'exterior',
    titleKey: 'entranceFlags',
  },
  {
    id: 'courtyard-parking',
    src: '/assets/aistudio/image_22a87d1b.png',
    category: 'exterior',
    titleKey: 'courtyardParking',
  },
  {
    id: 'reception-desk',
    src: '/assets/aistudio/image_2cec1532.png',
    category: 'reception',
    titleKey: 'receptionDesk',
  },
  {
    id: 'king-suite',
    src: '/assets/aistudio/image_758cacc5.png',
    category: 'rooms',
    titleKey: 'kingSuite',
  },
  {
    id: 'king-lounge',
    src: '/assets/aistudio/image_872c2832.png',
    category: 'rooms',
    titleKey: 'kingLounge',
  },
  {
    id: 'triple-suite',
    src: '/assets/aistudio/image_dcb082c8.png',
    category: 'rooms',
    titleKey: 'tripleSuite',
  },
  {
    id: 'twin-deluxe',
    src: '/assets/aistudio/image_3b3449e6.png',
    category: 'rooms',
    titleKey: 'twinDeluxe',
  },
  {
    id: 'twin-desk',
    src: '/assets/aistudio/image_0747143f.png',
    category: 'rooms',
    titleKey: 'twinDesk',
  },
  {
    id: 'twin-classic',
    src: '/assets/aistudio/image_23a54e4d.png',
    category: 'rooms',
    titleKey: 'twinClassic',
  },
  {
    id: 'twin-corner',
    src: '/assets/aistudio/image_94b4e896.png',
    category: 'rooms',
    titleKey: 'twinCorner',
  },
];
