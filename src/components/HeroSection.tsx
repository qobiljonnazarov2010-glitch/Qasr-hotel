import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { HOTEL_INFO } from '../data/hotel';
import type { TranslationDictionary } from '../i18n/translations';
import { QasrLogoBeacon } from './QasrLogoBeacon';

interface HeroSectionProps {
  t: TranslationDictionary;
  isLit: boolean;
  onToggleLit: () => void;
  officialBookingUrl: string;
  myBookingUrl: string;
}

export function HeroSection({
  t,
  isLit,
  onToggleLit,
  officialBookingUrl,
  myBookingUrl,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Left architectural copy & interactive glowing logo */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <div className="flex items-center gap-2 text-xs sm:text-sm font-medium text-red-600 dark:text-red-400">
                <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.heroLocationLine}</span>
              </div>

              <h1
                className="font-display font-bold tracking-tight text-zinc-950 dark:text-white leading-[1.08]"
                style={{ fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)', textWrap: 'balance' }}
              >
                {t.heroTitle}
              </h1>

              <p className="text-base sm:text-lg text-zinc-600 dark:text-zinc-300 leading-relaxed max-w-xl">
                {t.heroSubtitle}
              </p>
            </div>

            {/* Interactive Neon QASR Sign + Booking Actions */}
            <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6 pt-2">
              <QasrLogoBeacon
                isLit={isLit}
                onToggleLit={onToggleLit}
                hintText={t.logoHint}
                litLabel={t.logoLitLabel}
                variant="hero"
              />

              <div className="flex-1 w-full flex flex-col gap-3">
                <a
                  href={officialBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-3 w-full px-5 py-3.5 text-sm sm:text-base font-semibold text-white bg-red-600 hover:bg-red-700 rounded-xl transition-colors shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                >
                  <span>{t.bookOfficial}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <a
                  href={myBookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-3 w-full px-5 py-3 text-sm font-semibold text-red-700 dark:text-red-400 bg-red-50/70 dark:bg-red-950/30 border border-red-200 dark:border-red-900/70 hover:bg-red-100 dark:hover:bg-red-950/60 rounded-xl transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
                >
                  <span>{t.bookMyBooking}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </a>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 text-xs sm:text-sm text-zinc-600 dark:text-zinc-400">
                  <a
                    href={`tel:${HOTEL_INFO.phoneRaw}`}
                    className="inline-flex items-center gap-1.5 tabular-nums font-medium hover:text-red-600 dark:hover:text-red-400 transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-red-600" aria-hidden="true" />
                    <span>{HOTEL_INFO.phoneFormatted}</span>
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href={HOTEL_INFO.links.googleMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-red-600 dark:hover:text-red-400 underline underline-offset-4 transition-colors"
                  >
                    Google Maps
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href={HOTEL_INFO.links.yandexMaps}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-red-600 dark:hover:text-red-400 underline underline-offset-4 transition-colors"
                  >
                    Yandex Maps
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right column: 1st exterior photo of Qasr Hotel */}
          <div className="lg:col-span-6 flex">
            <div className="relative w-full min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900">
              <img
                src={HOTEL_INFO.heroExteriorImage}
                alt="Qasr Hotel Kokand Exterior"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover lg:absolute lg:inset-0"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
              />
              <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                <div>
                  <p className="font-display text-xl sm:text-2xl font-semibold text-white">
                    Qasr Hotel
                  </p>
                  <p className="text-xs sm:text-sm text-zinc-200">
                    {HOTEL_INFO.address}
                  </p>
                </div>
                <span className="font-mono-tabular text-xs font-medium text-white bg-red-600/95 px-3 py-1.5 rounded-lg whitespace-nowrap shrink-0">
                  24/7
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
