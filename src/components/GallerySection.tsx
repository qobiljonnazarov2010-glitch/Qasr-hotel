import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { GALLERY_PHOTOS, type GalleryCategory, type GalleryPhoto } from '../data/hotel';
import type { TranslationDictionary } from '../i18n/translations';

interface GallerySectionProps {
  t: TranslationDictionary;
}

export function GallerySection({ t }: GallerySectionProps) {
  const [filter, setFilter] = useState<GalleryCategory>('all');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const visiblePhotos =
    filter === 'all'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === filter);

  const activePhoto: GalleryPhoto | null =
    activeIndex !== null ? visiblePhotos[activeIndex] ?? null : null;

  useEffect(() => {
    if (activeIndex === null) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setActiveIndex(null);
      } else if (event.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visiblePhotos.length
        );
      } else if (event.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + visiblePhotos.length) % visiblePhotos.length
        );
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, visiblePhotos.length]);

  const filterButtons: { id: GalleryCategory; label: string }[] = [
    { id: 'all', label: t.filterAll },
    { id: 'exterior', label: t.filterExterior },
    { id: 'rooms', label: t.filterRooms },
    { id: 'reception', label: t.filterReception },
  ];

  return (
    <section id="gallery" className="py-16 lg:py-20 bg-white dark:bg-zinc-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="max-w-xl space-y-2.5">
            <h2
              className="font-display text-3xl sm:text-4xl font-bold text-zinc-950 dark:text-white tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {t.galleryTitle}
            </h2>
            <p className="text-base text-zinc-600 dark:text-zinc-300 leading-relaxed">
              {t.gallerySubtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Gallery category filters"
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900"
          >
            {filterButtons.map((btn) => {
              const selected = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    setFilter(btn.id);
                    setActiveIndex(null);
                  }}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-red-600 text-white'
                      : 'text-zinc-700 dark:text-zinc-300 hover:text-red-600 dark:hover:text-red-400'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visiblePhotos.map((photo, index) => {
            const caption = t.photoCaptions[photo.titleKey];
            const isLead = index === 0 && filter === 'all';
            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`group relative rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-900 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                  isLead ? 'sm:col-span-2 sm:row-span-2 aspect-[4/3]' : 'aspect-[4/3]'
                }`}
              >
                <img
                  src={photo.src}
                  alt={caption}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity"
                />
                <span className="absolute bottom-3 left-3.5 right-3.5 text-sm font-medium text-white truncate">
                  {caption}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activePhoto && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t.photoCaptions[activePhoto.titleKey]}
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative max-w-4xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full flex items-center justify-between text-white">
              <p className="text-sm sm:text-base font-medium">
                {t.photoCaptions[activePhoto.titleKey]}
              </p>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close photo viewer"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-red-600 text-white transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative w-full max-h-[75vh] aspect-[4/3] rounded-xl overflow-hidden bg-zinc-950 flex items-center justify-center">
              <img
                src={activePhoto.src}
                alt={t.photoCaptions[activePhoto.titleKey]}
                referrerPolicy="no-referrer"
                className="max-w-full max-h-full object-contain"
              />
            </div>

            {visiblePhotos.length > 1 && (
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    setActiveIndex(
                      (activeIndex - 1 + visiblePhotos.length) % visiblePhotos.length
                    )
                  }
                  aria-label="Previous photo"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-red-600 text-white transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="font-mono-tabular text-xs text-zinc-300">
                  {activeIndex + 1} / {visiblePhotos.length}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIndex((activeIndex + 1) % visiblePhotos.length)}
                  aria-label="Next photo"
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/10 hover:bg-red-600 text-white transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
