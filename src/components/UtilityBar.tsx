import { ChevronDown, Globe, Moon, Phone, Sun } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { HOTEL_INFO, LANGUAGES, type LanguageCode, type ThemeMode } from '../data/hotel';
import type { TranslationDictionary } from '../i18n/translations';
import { FlagIcon } from './FlagIcon';

interface UtilityBarProps {
  theme: ThemeMode;
  onThemeChange: (nextTheme: ThemeMode) => void;
  language: LanguageCode;
  onLanguageChange: (nextLang: LanguageCode) => void;
  t: TranslationDictionary;
}

export function UtilityBar({
  theme,
  onThemeChange,
  language,
  onLanguageChange,
  t,
}: UtilityBarProps) {
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLang = LANGUAGES.find((l) => l.code === language) ?? LANGUAGES[0];

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setLangMenuOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setLangMenuOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, []);

  return (
    <div className="border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/90 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Direct phone & location summary */}
        <div className="flex items-center gap-4 text-xs sm:text-sm text-zinc-700 dark:text-zinc-300">
          <a
            href={`tel:${HOTEL_INFO.phoneRaw}`}
            className="inline-flex items-center gap-1.5 tabular-nums font-semibold text-red-700 dark:text-red-400 hover:text-red-600 whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{HOTEL_INFO.phoneFormatted}</span>
          </a>
          <span className="hidden sm:inline text-zinc-300 dark:text-zinc-700" aria-hidden="true">
            ·
          </span>
          <span className="hidden sm:inline text-zinc-600 dark:text-zinc-400 truncate max-w-md">
            {HOTEL_INFO.address}
          </span>
        </div>

        {/* Theme Switcher (White & Red / Black & Red) + 18-Language Switcher with Flags */}
        <div className="flex items-center gap-2.5 flex-wrap">
          <div
            role="group"
            aria-label="Theme color switcher"
            className="inline-flex items-center p-0.5 rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950"
          >
            <button
              type="button"
              onClick={() => onThemeChange('light')}
              aria-pressed={theme === 'light'}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                theme === 'light'
                  ? 'bg-red-600 text-white'
                  : 'text-zinc-700 dark:text-zinc-300 hover:text-red-600 dark:hover:text-red-400'
              }`}
            >
              <Sun className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t.themeWhiteRed}</span>
            </button>
            <button
              type="button"
              onClick={() => onThemeChange('dark')}
              aria-pressed={theme === 'dark'}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                theme === 'dark'
                  ? 'bg-red-600 text-white'
                  : 'text-zinc-700 dark:text-zinc-300 hover:text-red-600 dark:hover:text-red-400'
              }`}
            >
              <Moon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t.themeBlackRed}</span>
            </button>
          </div>

          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setLangMenuOpen((prev) => !prev)}
              aria-expanded={langMenuOpen}
              aria-haspopup="listbox"
              data-testid="language-selector-trigger"
              className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium rounded-lg border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 hover:border-red-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FlagIcon code={currentLang.code} />
              <span>{currentLang.nativeName}</span>
              <ChevronDown className="w-3.5 h-3.5 text-zinc-500" aria-hidden="true" />
            </button>

            {langMenuOpen && (
              <div
                role="listbox"
                aria-label={t.languageLabel}
                data-testid="language-selector-menu"
                className="absolute right-0 rtl:right-auto rtl:left-0 mt-2 w-[310px] sm:w-[440px] max-h-[70vh] overflow-y-auto rounded-xl border border-zinc-200 dark:border-zinc-700 bg-white dark:bg-zinc-950 shadow-xl p-3 z-50"
              >
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-zinc-200 dark:border-zinc-800 px-1">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                    <Globe className="w-3.5 h-3.5 text-red-600" aria-hidden="true" />
                    <span>{t.languageLabel} (18)</span>
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                  {LANGUAGES.map((item) => {
                    const active = item.code === language;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        role="option"
                        aria-selected={active}
                        data-lang-code={item.code}
                        onClick={() => {
                          onLanguageChange(item.code);
                          setLangMenuOpen(false);
                        }}
                        className={`flex items-center gap-2 px-2.5 py-2 rounded-lg text-left text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? 'bg-red-600 text-white'
                            : 'text-zinc-800 dark:text-zinc-200 hover:bg-red-50 dark:hover:bg-red-950/50 hover:text-red-700 dark:hover:text-red-300'
                        }`}
                      >
                        <FlagIcon code={item.code} />
                        <span className="truncate">{item.nativeName}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
