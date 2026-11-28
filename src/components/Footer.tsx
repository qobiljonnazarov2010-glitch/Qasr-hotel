import { HOTEL_INFO } from '../data/hotel';
import type { TranslationDictionary } from '../i18n/translations';

interface FooterProps {
  t: TranslationDictionary;
  officialBookingUrl: string;
  myBookingUrl: string;
}

export function Footer({ t, officialBookingUrl, myBookingUrl }: FooterProps) {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-600 dark:text-zinc-400 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="space-y-1.5">
          <a
            href="#top"
            className="font-display text-2xl font-bold text-zinc-950 dark:text-white"
          >
            Qasr <span className="text-red-600 dark:text-red-500">Hotel</span>
          </a>
          <p className="text-xs sm:text-sm">{t.footerNote}</p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm">
          <a
            href={officialBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-red-600 dark:text-red-400 hover:underline underline-offset-4"
          >
            {t.bookOfficial}
          </a>
          <a
            href={myBookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-red-600 dark:hover:text-red-400 transition-colors"
          >
            MyBooking.uz
          </a>
          <a
            href={HOTEL_INFO.links.googleMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-red-600 dark:hover:text-red-400 transition-colors"
          >
            Google Maps
          </a>
          <a
            href={HOTEL_INFO.links.yandexMaps}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-red-600 dark:hover:text-red-400 transition-colors"
          >
            Yandex Maps
          </a>
          <a
            href={HOTEL_INFO.links.telegramManager}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-red-600 dark:hover:text-red-400 transition-colors"
          >
            Telegram
          </a>
          <a
            href={HOTEL_INFO.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-red-600 dark:hover:text-red-400 transition-colors"
          >
            Instagram
          </a>
          <a
            href={`tel:${HOTEL_INFO.phoneRaw}`}
            className="font-mono-tabular hover:text-red-600 dark:hover:text-red-400 transition-colors"
          >
            {HOTEL_INFO.phoneFormatted}
          </a>
        </div>
      </div>
    </footer>
  );
}
