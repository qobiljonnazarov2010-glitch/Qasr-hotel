import { ExternalLink, Instagram, MapPin, Navigation, Phone, Send } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotel';
import type { TranslationDictionary } from '../i18n/translations';

interface LocationSectionProps {
  t: TranslationDictionary;
}

export function LocationSection({ t }: LocationSectionProps) {
  return (
    <section
      id="location"
      className="py-16 lg:py-20 border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 space-y-2.5">
          <h2
            className="font-display text-3xl sm:text-4xl font-bold text-zinc-950 dark:text-white tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            {t.locationTitle}
          </h2>
          <p className="text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
            {t.locationSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Address, Phone, Maps & Social Direct Links */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6 p-6 sm:p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950">
            <div className="space-y-5">
              <div>
                <p className="text-xs font-semibold text-red-600 dark:text-red-400 mb-1">
                  {t.addressLabel}
                </p>
                <p className="text-base font-medium text-zinc-950 dark:text-white leading-snug">
                  {HOTEL_INFO.address}
                </p>
                <p className="mt-1 font-mono-tabular text-xs text-zinc-500 dark:text-zinc-400">
                  {HOTEL_INFO.coordinates.lat}° N, {HOTEL_INFO.coordinates.lng}° E
                </p>
              </div>

              <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800">
                <p className="text-xs font-semibold text-red-600 dark:text-red-400 mb-1.5">
                  {t.phoneLabel}
                </p>
                <a
                  href={`tel:${HOTEL_INFO.phoneRaw}`}
                  className="inline-flex items-center gap-2.5 font-mono-tabular text-lg font-semibold text-zinc-950 dark:text-white hover:text-red-600 dark:hover:text-red-400 transition-colors"
                >
                  <Phone className="w-5 h-5 text-red-600 shrink-0" aria-hidden="true" />
                  <span>{HOTEL_INFO.phoneFormatted}</span>
                </a>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-zinc-100 dark:border-zinc-800">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={HOTEL_INFO.links.googleMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 px-4 py-3 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors"
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{t.openGoogleMaps}</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={HOTEL_INFO.links.yandexMaps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 px-4 py-3 text-sm font-semibold text-zinc-950 dark:text-white bg-zinc-100 dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 hover:border-red-600 rounded-xl transition-colors"
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    <Navigation className="w-4 h-4 text-red-600 shrink-0" aria-hidden="true" />
                    <span className="truncate">{t.openYandexMaps}</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0 text-red-600" aria-hidden="true" />
                </a>
              </div>

              <a
                href={`tel:${HOTEL_INFO.phoneRaw}`}
                className="flex items-center justify-between gap-3 w-full px-4 py-3 text-sm font-semibold text-red-700 dark:text-red-400 bg-red-50/70 dark:bg-red-950/30 border border-red-200 dark:border-red-900/70 hover:bg-red-100 dark:hover:bg-red-950/50 rounded-xl transition-colors"
              >
                <span className="inline-flex items-center gap-2.5 truncate">
                  <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span className="truncate">{t.callHotel}</span>
                </span>
              </a>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={HOTEL_INFO.links.telegramManager}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 hover:border-red-600 rounded-xl transition-colors"
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    <Send className="w-4 h-4 text-red-600 shrink-0" aria-hidden="true" />
                    <span className="truncate">{t.telegramManager}</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={HOTEL_INFO.links.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-zinc-800 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 hover:border-red-600 rounded-xl transition-colors"
                >
                  <span className="inline-flex items-center gap-2 truncate">
                    <Instagram className="w-4 h-4 text-red-600 shrink-0" aria-hidden="true" />
                    <span className="truncate">{t.instagramPage}</span>
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right: Visual Map Pin Card + Hotel Exterior Parking View */}
          <div className="lg:col-span-7 relative min-h-[340px] rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-900">
            <img
              src="/assets/aistudio/image_22a87d1b.png"
              alt={t.photoCaptions.courtyardParking}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover lg:absolute lg:inset-0 opacity-85"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-black/20"
            />

            {/* Interactive SVG Pin Banner */}
            <div className="relative lg:absolute lg:inset-0 p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="flex items-start justify-between gap-4">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-black/75 border border-red-500/50 text-white backdrop-blur-sm">
                  <MapPin className="w-4 h-4 text-red-500 shrink-0" aria-hidden="true" />
                  <span className="text-xs sm:text-sm font-medium">
                    Ulitsa Turkistan 28Е, Kokand
                  </span>
                </div>
                <span className="font-mono-tabular text-xs text-zinc-200 bg-black/70 px-3 py-1.5 rounded-lg">
                  40.5443, 70.9395
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-28 lg:pt-0">
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-white">
                    Qasr Hotel
                  </p>
                  <p className="text-sm text-zinc-200">
                    {HOTEL_INFO.address}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <a
                    href={HOTEL_INFO.links.googleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={HOTEL_INFO.links.yandexMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-zinc-950 bg-white hover:bg-zinc-100 rounded-lg transition-colors"
                  >
                    <span>Yandex Maps</span>
                    <ExternalLink className="w-3.5 h-3.5 text-red-600" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
