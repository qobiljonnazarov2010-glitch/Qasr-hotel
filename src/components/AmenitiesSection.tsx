import type { TranslationDictionary } from '../i18n/translations';

interface AmenitiesSectionProps {
  t: TranslationDictionary;
}

export function AmenitiesSection({ t }: AmenitiesSectionProps) {
  const items = [
    { title: t.amenity1Title, desc: t.amenity1Desc },
    { title: t.amenity2Title, desc: t.amenity2Desc },
    { title: t.amenity3Title, desc: t.amenity3Desc },
    { title: t.amenity4Title, desc: t.amenity4Desc },
    { title: t.amenity5Title, desc: t.amenity5Desc },
    { title: t.amenity6Title, desc: t.amenity6Desc },
  ];

  return (
    <section
      id="amenities"
      className="py-16 lg:py-20 border-y border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 transition-colors"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-2.5 max-w-xl">
              <h2
                className="font-display text-3xl sm:text-4xl font-bold text-zinc-950 dark:text-white tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                {t.amenitiesTitle}
              </h2>
              <p className="text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
                {t.amenitiesSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {items.map((item) => (
                <div
                  key={item.title}
                  className="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950"
                >
                  <h3 className="text-base font-semibold text-red-700 dark:text-red-400 mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-300 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
            <div className="relative min-h-[240px] rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-200 dark:bg-zinc-800">
              <img
                src="/assets/aistudio/image_2cec1532.png"
                alt={t.photoCaptions.receptionDesk}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover lg:absolute lg:inset-0"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
              />
              <p className="absolute bottom-4 left-4 right-4 text-sm font-medium text-white">
                {t.photoCaptions.receptionDesk}
              </p>
            </div>

            <div className="relative min-h-[240px] rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-200 dark:bg-zinc-800">
              <img
                src="/assets/aistudio/image_f93d78df.png"
                alt={t.photoCaptions.entranceFlags}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover lg:absolute lg:inset-0"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"
              />
              <p className="absolute bottom-4 left-4 right-4 text-sm font-medium text-white">
                {t.photoCaptions.entranceFlags}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
