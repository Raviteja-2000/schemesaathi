import React from 'react';
import { ActiveTab, LanguageCode } from '../types/scheme';
import { UITranslations } from '../data/translations';

interface HeaderProps {
  lang: LanguageCode;
  onChangeLang: (lang: LanguageCode) => void;
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  savedCount: number;
  t: UITranslations;
}

const LANG_OPTIONS: Array<{ code: LanguageCode; label: string; aria: string }> = [
  { code: 'te', label: 'తెలుగు', aria: 'Switch language to Telugu' },
  { code: 'hi', label: 'हिन्दी', aria: 'Switch language to Hindi' },
  { code: 'en', label: 'English', aria: 'Switch language to English' },
];

export const Header: React.FC<HeaderProps> = ({
  lang,
  onChangeLang,
  activeTab,
  onSelectTab,
  savedCount,
  t,
}) => {
  const navItems: Array<{ id: ActiveTab; label: string }> = [
    { id: 'discover', label: t.nav.discover },
    { id: 'voice', label: t.nav.voice },
    { id: 'eligibility', label: t.nav.eligibility },
    {
      id: 'saved',
      label:
        savedCount > 0
          ? `${t.nav.saved} (${savedCount})`
          : t.nav.saved,
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between gap-4 md:gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('discover')}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#14213D] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D] rounded-md px-1"
        >
          {t.brandName}
        </button>

        {/* Zone 2: Clean Single-Line Nav Links (Desktop) */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-6"
        >
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D] rounded-md px-1.5 ${
                  isActive
                    ? 'text-[#14213D] font-semibold'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-1.5 right-1.5 h-0.5 bg-[#C2410C]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Persistent Top-Bar Language Switcher */}
        <div
          role="group"
          aria-label="Language Switcher"
          className="flex items-center rounded-lg border border-stone-200 bg-stone-100 p-0.5 shrink-0"
        >
          {LANG_OPTIONS.map((option) => {
            const selected = lang === option.code;
            return (
              <button
                key={option.code}
                type="button"
                aria-label={option.aria}
                aria-pressed={selected}
                onClick={() => onChangeLang(option.code)}
                className={`min-h-[36px] sm:min-h-[38px] px-2.5 sm:px-3 py-1 text-xs sm:text-sm font-medium rounded-md whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D] ${
                  selected
                    ? 'bg-[#14213D] text-white shadow-xs'
                    : 'text-stone-700 hover:text-stone-950 hover:bg-white/60'
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
