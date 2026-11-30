import React from 'react';
import { Bookmark, CheckCircle2, Compass, Mic } from 'lucide-react';
import { ActiveTab } from '../types/scheme';
import { UITranslations } from '../data/translations';

interface MobileBottomNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  savedCount: number;
  t: UITranslations;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  onSelectTab,
  savedCount,
  t,
}) => {
  const tabs: Array<{
    id: ActiveTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
  }> = [
    { id: 'discover', label: t.nav.discover, icon: Compass },
    { id: 'voice', label: t.nav.voice, icon: Mic },
    { id: 'eligibility', label: t.nav.eligibility, icon: CheckCircle2 },
    {
      id: 'saved',
      label: t.nav.saved,
      icon: Bookmark,
      badge: savedCount > 0 ? savedCount : undefined,
    },
  ];

  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden border-t border-stone-200 bg-white/95 backdrop-blur-md"
    >
      <div className="grid grid-cols-4 h-14 items-center">
        {tabs.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              className={`relative flex flex-col items-center justify-center h-full min-h-[44px] px-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#14213D] ${
                isActive ? 'text-[#C2410C]' : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              <div className="relative">
                <Icon className="h-5 w-5" />
                {item.badge !== undefined && (
                  <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-[#14213D] text-white text-[10px] font-semibold flex items-center justify-center tabular-nums">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="mt-0.5 text-[11px] font-medium leading-none truncate max-w-[76px]">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
