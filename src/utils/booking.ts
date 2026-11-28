import { LANGUAGES, type LanguageCode } from '../data/hotel';

export interface BookingParams {
  checkIn: string; // YYYY-MM-DD
  checkOut: string; // YYYY-MM-DD
  adults: number;
  children: number;
  lang: LanguageCode;
  roomId?: string;
}

export function calculateNights(checkIn: string, checkOut: string): number {
  const start = Date.parse(`${checkIn}T00:00:00Z`);
  const end = Date.parse(`${checkOut}T00:00:00Z`);
  if (Number.isNaN(start) || Number.isNaN(end) || end <= start) {
    return 1;
  }
  const diffDays = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return Math.max(1, Math.min(30, diffDays));
}

export function addDaysIso(isoDate: string, days: number): string {
  const parsed = Date.parse(`${isoDate}T00:00:00Z`);
  if (Number.isNaN(parsed)) {
    return '2026-12-01';
  }
  const next = new Date(parsed + days * 24 * 60 * 60 * 1000);
  return next.toISOString().slice(0, 10);
}

export function formatDotDate(isoDate: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
  if (!match) {
    return '30.11.2026';
  }
  return `${match[3]}.${match[2]}.${match[1]}`;
}

export function resolveBookingLang(lang: LanguageCode): string {
  const found = LANGUAGES.find((item) => item.code === lang);
  return found ? found.bookingLang : 'uz';
}

export function buildOfficialBookingUrl(params: BookingParams): string {
  const nights = calculateNights(params.checkIn, params.checkOut);
  const adults = Math.max(1, Math.min(6, Math.round(params.adults)));
  const childrenCount = Math.max(0, Math.min(4, Math.round(params.children)));
  const childrenAge = childrenCount > 0 ? Array(childrenCount).fill('8').join(',') : '';
  const beLng = resolveBookingLang(params.lang);
  const roomId = params.roomId || '5075527';

  const query = [
    'googlesource=mapresults',
    'userdevice=desktop',
    `be-lng=${encodeURIComponent(beLng)}`,
    'be-cur=UZS',
    `be-adults=${adults}`,
    `be-children-age=${encodeURIComponent(childrenAge)}`,
    'access-code-plain=',
    `be-room=${encodeURIComponent(roomId)}`,
    'be-offer=10161092',
    `be-package-id=10161092.${encodeURIComponent(roomId)}.0.10185331`,
    `be-nights=${nights}`,
    `be-date=${encodeURIComponent(params.checkIn)}`,
    'utm_source=gha',
    'utm_medium=free',
  ].join('&');

  return `https://qasrhotelkokand.uz/booking/?${query}`;
}

export function buildMyBookingUrl(params: BookingParams): string {
  const nights = calculateNights(params.checkIn, params.checkOut);
  const effectiveCheckout =
    Date.parse(`${params.checkOut}T00:00:00Z`) > Date.parse(`${params.checkIn}T00:00:00Z`)
      ? params.checkOut
      : addDaysIso(params.checkIn, nights);

  const adults = Math.max(1, Math.min(6, Math.round(params.adults)));
  const children = Math.max(0, Math.min(4, Math.round(params.children)));
  const myLang = params.lang === 'ru' ? 'ru' : params.lang === 'uz' ? 'uz' : 'en';

  const query = [
    'hotel_id=11f4af6f-c6ea-42f3-8a9c-669c953d8c36',
    'room_id=8439',
    'package_id=3101',
    `checkin=${encodeURIComponent(formatDotDate(params.checkIn))}`,
    `checkout=${encodeURIComponent(formatDotDate(effectiveCheckout))}`,
    `adults=${adults}`,
    `children=${children}`,
    'rooms=1',
    'local=0',
    'source=google',
    'utm_source=google',
    'utm_medium=hotelads',
    'utm_campaign=gha',
    'utm_content=11f4af6f-c6ea-42f3-8a9c-669c953d8c36',
    'device=desktop',
    'currency=UZS',
  ].join('&');

  return `https://mybooking.uz/${myLang}/hotels-landing?${query}`;
}
