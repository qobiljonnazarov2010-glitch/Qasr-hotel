import { Lightbulb } from 'lucide-react';
import { useEffect, useState } from 'react';
import { HOTEL_INFO } from '../data/hotel';
import { processQasrLogoToTransparent } from '../utils/transparentLogo';

interface QasrLogoBeaconProps {
  isLit: boolean;
  onToggleLit: () => void;
  hintText: string;
  litLabel: string;
  variant?: 'hero' | 'compact';
}

let cachedLogoPromise: Promise<string> | null = null;

function useTransparentQasrLogo(): string {
  const [logoSrc, setLogoSrc] = useState<string>(HOTEL_INFO.logoImage);

  useEffect(() => {
    let active = true;
    if (!cachedLogoPromise) {
      cachedLogoPromise = processQasrLogoToTransparent(HOTEL_INFO.logoImage);
    }
    cachedLogoPromise.then((result) => {
      if (active) {
        setLogoSrc(result);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return logoSrc;
}

export function QasrLogoBeacon({
  isLit,
  onToggleLit,
  hintText,
  litLabel,
  variant = 'hero',
}: QasrLogoBeaconProps) {
  const logoSrc = useTransparentQasrLogo();

  if (variant === 'compact') {
    return (
      <button
        type="button"
        onClick={onToggleLit}
        data-lit={isLit ? 'true' : 'false'}
        aria-pressed={isLit}
        aria-label={hintText}
        title={hintText}
        className={`qasr-logo-stage group relative flex items-center justify-center w-9 h-11 rounded-lg border bg-white dark:bg-zinc-900 overflow-hidden cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
          isLit
            ? 'border-red-500 shadow-[0_0_20px_rgba(220,38,38,0.7)]'
            : 'border-zinc-200 dark:border-zinc-800 hover:border-red-500 hover:shadow-[0_0_20px_rgba(220,38,38,0.65)]'
        }`}
      >
        <span
          aria-hidden="true"
          className="qasr-logo-aura pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.34),transparent_72%)]"
        />
        <img
          src={logoSrc}
          alt="Qasr Hotel"
          referrerPolicy="no-referrer"
          className="qasr-logo-img relative z-10 h-9 w-auto object-contain"
        />
      </button>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3 shrink-0">
      <button
        type="button"
        onClick={onToggleLit}
        data-lit={isLit ? 'true' : 'false'}
        data-testid="qasr-hero-logo-beacon"
        aria-pressed={isLit}
        aria-label={hintText}
        className={`qasr-logo-stage group relative flex flex-col items-center justify-center w-36 sm:w-40 py-5 px-3 rounded-2xl border bg-zinc-50 dark:bg-zinc-900/95 cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
          isLit
            ? 'border-red-600 shadow-[0_0_52px_rgba(220,38,38,0.62),inset_0_0_28px_rgba(239,68,68,0.22)]'
            : 'border-zinc-200 dark:border-zinc-800 shadow-sm hover:border-red-500 hover:shadow-[0_0_52px_rgba(220,38,38,0.58),inset_0_0_24px_rgba(239,68,68,0.18)]'
        }`}
      >
        <span
          aria-hidden="true"
          className="qasr-logo-aura pointer-events-none absolute inset-0 rounded-2xl bg-[radial-gradient(circle_at_center,rgba(239,68,68,0.30)_0%,rgba(220,38,38,0.10)_55%,transparent_82%)]"
        />
        <img
          src={logoSrc}
          alt="Qasr Hotel Neon Emblem"
          referrerPolicy="no-referrer"
          className="qasr-logo-img relative z-10 w-28 sm:w-32 h-auto object-contain"
        />
        <span
          className={`relative z-10 mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wide transition-colors ${
            isLit
              ? 'text-red-600 dark:text-red-400'
              : 'text-zinc-500 dark:text-zinc-400 group-hover:text-red-600 dark:group-hover:text-red-400'
          }`}
        >
          <Lightbulb className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{isLit ? litLabel : 'QASR'}</span>
        </span>
      </button>
      <p className="text-xs text-center max-w-[14rem] text-zinc-600 dark:text-zinc-400 leading-snug">
        {hintText}
      </p>
    </div>
  );
}
