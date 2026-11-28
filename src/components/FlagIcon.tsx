import type { LanguageCode } from '../data/hotel';

interface FlagIconProps {
  code: LanguageCode;
  className?: string;
}

export function FlagIcon({ code, className = 'w-5 h-3.5 rounded-[2px] shrink-0 overflow-hidden' }: FlagIconProps) {
  switch (code) {
    case 'uz':
      return (
        <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
          <rect width="30" height="6.3" fill="#0099B5" />
          <rect y="6.3" width="30" height="0.7" fill="#CE1126" />
          <rect y="7" width="30" height="6" fill="#FFFFFF" />
          <rect y="13" width="30" height="0.7" fill="#CE1126" />
          <rect y="13.7" width="30" height="6.3" fill="#1EB53A" />
          <circle cx="5.5" cy="3.2" r="1.8" fill="#FFFFFF" />
          <circle cx="6.2" cy="3.2" r="1.5" fill="#0099B5" />
        </svg>
      );
    case 'ru':
      return (
        <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
          <rect width="30" height="6.7" fill="#FFFFFF" />
          <rect y="6.7" width="30" height="6.7" fill="#0039A6" />
          <rect y="13.4" width="30" height="6.6" fill="#D52B1E" />
        </svg>
      );
    case 'en':
      return (
        <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
          <rect width="30" height="20" fill="#012169" />
          <path d="M0 0 L30 20 M30 0 L0 20" stroke="#FFFFFF" strokeWidth="3.5" />
          <path d="M0 0 L30 20 M30 0 L0 20" stroke="#C8102E" strokeWidth="1.8" />
          <path d="M15 0 V20 M0 10 H30" stroke="#FFFFFF" strokeWidth="5.5" />
          <path d="M15 0 V20 M0 10 H30" stroke="#C8102E" strokeWidth="3.2" />
        </svg>
      );
    case 'tg':
      return (
        <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
          <rect width="30" height="6" fill="#CC0000" />
          <rect y="6" width="30" height="8" fill="#FFFFFF" />
          <rect y="14" width="30" height="6" fill="#006600" />
          <circle cx="15" cy="10" r="1.7" fill="#F8C300" />
        </svg>
      );
    case 'ky':
      return (
        <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
          <rect width="30" height="20" fill="#E8112D" />
          <circle cx="15" cy="10" r="4.2" fill="#FFEF00" />
          <circle cx="15" cy="10" r="2.7" fill="#E8112D" />
        </svg>
      );
    case 'kk':
      return (
        <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
          <rect width="30" height="20" fill="#00AFCA" />
          <circle cx="15" cy="10" r="3.6" fill="#FEC50C" />
          <rect x="2" y="2" width="2" height="16" fill="#FEC50C" />
        </svg>
      );
    case 'es':
      return (
        <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
          <rect width="30" height="5" fill="#AA151B" />
          <rect y="5" width="30" height="10" fill="#F1BF00" />
          <rect y="15" width="30" height="5" fill="#AA151B" />
        </svg>
      );
    case 'it':
      return (
        <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
          <rect width="10" height="20" fill="#009246" />
          <rect x="10" width="10" height="20" fill="#FFFFFF" />
          <rect x="20" width="10" height="20" fill="#CE2B37" />
        </svg>
      );
    case 'de':
      return (
        <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
          <rect width="30" height="6.7" fill="#000000" />
          <rect y="6.7" width="30" height="6.7" fill="#DD0000" />
          <rect y="13.4" width="30" height="6.6" fill="#FFCE00" />
        </svg>
      );
    case 'hi':
      return (
        <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
          <rect width="30" height="6.7" fill="#FF9933" />
          <rect y="6.7" width="30" height="6.7" fill="#FFFFFF" />
          <rect y="13.4" width="30" height="6.6" fill="#138808" />
          <circle cx="15" cy="10" r="2.1" fill="none" stroke="#000080" strokeWidth="0.9" />
        </svg>
      );
    case 'ja':
      return (
        <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
          <rect width="30" height="20" fill="#FFFFFF" />
          <circle cx="15" cy="10" r="5" fill="#BC002D" />
        </svg>
      );
    case 'ko':
      return (
        <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
          <rect width="30" height="20" fill="#FFFFFF" />
          <circle cx="15" cy="10" r="4.5" fill="#CD2E3A" />
          <path d="M10.5 10 A4.5 4.5 0 0 0 19.5 10 Z" fill="#0047A0" />
        </svg>
      );
    case 'ar':
      return (
        <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
          <rect width="30" height="20" fill="#006C35" />
          <rect x="7" y="8.5" width="16" height="1.8" rx="0.9" fill="#FFFFFF" />
          <rect x="9" y="12" width="12" height="1.2" rx="0.6" fill="#FFFFFF" />
        </svg>
      );
    case 'fa':
      return (
        <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
          <rect width="30" height="6.7" fill="#239F40" />
          <rect y="6.7" width="30" height="6.7" fill="#FFFFFF" />
          <rect y="13.4" width="30" height="6.6" fill="#DA0000" />
          <circle cx="15" cy="10" r="1.5" fill="#DA0000" />
        </svg>
      );
    case 'pt':
      return (
        <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
          <rect width="12" height="20" fill="#006600" />
          <rect x="12" width="18" height="20" fill="#FF0000" />
          <circle cx="12" cy="10" r="3.4" fill="#FFCC00" />
        </svg>
      );
    case 'tk':
      return (
        <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
          <rect width="30" height="20" fill="#00843D" />
          <rect x="4" width="4" height="20" fill="#D22630" />
          <circle cx="13" cy="6" r="2.2" fill="#FFFFFF" />
        </svg>
      );
    case 'ur':
      return (
        <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
          <rect width="8" height="20" fill="#FFFFFF" />
          <rect x="8" width="22" height="20" fill="#01411C" />
          <circle cx="19" cy="10" r="4" fill="#FFFFFF" />
          <circle cx="20.2" cy="9.2" r="3.2" fill="#01411C" />
        </svg>
      );
    case 'bn':
      return (
        <svg viewBox="0 0 30 20" className={className} aria-hidden="true">
          <rect width="30" height="20" fill="#006A4E" />
          <circle cx="13.5" cy="10" r="5" fill="#F42A41" />
        </svg>
      );
  }
}
