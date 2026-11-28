import { useEffect, useMemo, useState } from 'react';
import { AmenitiesSection } from './components/AmenitiesSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { UtilityBar } from './components/UtilityBar';
import { LANGUAGES, type LanguageCode, type ThemeMode } from './data/hotel';
import { TRANSLATIONS } from './i18n/translations';
import { buildMyBookingUrl, buildOfficialBookingUrl } from './utils/booking';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [language, setLanguage] = useState<LanguageCode>('uz');
  const [isLogoLit, setIsLogoLit] = useState<boolean>(false);

  const t = TRANSLATIONS[language];
  const currentLangOption = LANGUAGES.find((l) => l.code === language);
  const isRtl = Boolean(currentLangOption?.rtl);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = language;
    root.dir = isRtl ? 'rtl' : 'ltr';
  }, [language, isRtl]);

  const officialBookingUrl = useMemo(
    () =>
      buildOfficialBookingUrl({
        checkIn: '2026-11-30',
        checkOut: '2026-12-01',
        adults: 2,
        children: 0,
        lang: language,
      }),
    [language]
  );

  const myBookingUrl = useMemo(
    () =>
      buildMyBookingUrl({
        checkIn: '2026-11-30',
        checkOut: '2026-12-01',
        adults: 2,
        children: 0,
        lang: language,
      }),
    [language]
  );

  const toggleLogoLit = () => setIsLogoLit((prev) => !prev);

  return (
    <div
      className="min-h-screen flex flex-col bg-white dark:bg-zinc-950 text-zinc-950 dark:text-zinc-50 transition-colors"
      data-theme={theme}
    >
      <Header
        t={t}
        isLit={isLogoLit}
        onToggleLit={toggleLogoLit}
        officialBookingUrl={officialBookingUrl}
      />

      <main className="flex-1">
        <UtilityBar
          theme={theme}
          onThemeChange={setTheme}
          language={language}
          onLanguageChange={setLanguage}
          t={t}
        />

        <HeroSection
          t={t}
          isLit={isLogoLit}
          onToggleLit={toggleLogoLit}
          officialBookingUrl={officialBookingUrl}
          myBookingUrl={myBookingUrl}
        />

        <AmenitiesSection t={t} />

        <GallerySection t={t} />

        <LocationSection t={t} />
      </main>

      <Footer
        t={t}
        officialBookingUrl={officialBookingUrl}
        myBookingUrl={myBookingUrl}
      />
    </div>
  );
}
