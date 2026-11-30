import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  Briefcase,
  GraduationCap,
  HeartHandshake,
  HeartPulse,
  Search,
  ShieldCheck,
  Sprout,
  X,
} from 'lucide-react';
import {
  GovernmentLevel,
  LanguageCode,
  Scheme,
  SchemeCategory,
} from '../types/scheme';
import { UITranslations } from '../data/translations';

interface SchemeDiscoveryProps {
  lang: LanguageCode;
  schemes: Scheme[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onOpenScheme: (scheme: Scheme) => void;
  t: UITranslations;
}

const CATEGORY_ORDER: SchemeCategory[] = [
  'farmer',
  'student',
  'women',
  'pension',
  'employment',
  'healthcare',
];

const CATEGORY_ICON: Record<
  SchemeCategory,
  React.ComponentType<{ className?: string }>
> = {
  farmer: Sprout,
  student: GraduationCap,
  women: HeartHandshake,
  pension: ShieldCheck,
  employment: Briefcase,
  healthcare: HeartPulse,
};

export const SchemeDiscovery: React.FC<SchemeDiscoveryProps> = ({
  lang,
  schemes,
  savedIds,
  onToggleSave,
  onOpenScheme,
  t,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<
    SchemeCategory | 'all'
  >('all');
  const [selectedLevel, setSelectedLevel] = useState<GovernmentLevel | 'all'>(
    'all'
  );
  const [searchQuery, setSearchQuery] = useState('');

  const filteredSchemes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return schemes.filter((scheme) => {
      if (selectedCategory !== 'all' && scheme.category !== selectedCategory) {
        return false;
      }
      if (selectedLevel !== 'all' && scheme.level !== selectedLevel) {
        return false;
      }
      if (!q) return true;

      const haystack = [
        scheme.name.en,
        scheme.name.te,
        scheme.name.hi,
        scheme.tagline.en,
        scheme.tagline.te,
        scheme.tagline.hi,
        scheme.benefitHighlight[lang],
        scheme.ministry[lang],
        ...scheme.keywords,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(q);
    });
  }, [schemes, selectedCategory, selectedLevel, searchQuery, lang]);

  const categoryCounts = useMemo(() => {
    const counts: Record<SchemeCategory, number> = {
      farmer: 0,
      student: 0,
      women: 0,
      pension: 0,
      employment: 0,
      healthcare: 0,
    };
    for (const s of schemes) {
      counts[s.category] += 1;
    }
    return counts;
  }, [schemes]);

  const hasFilters =
    selectedCategory !== 'all' ||
    selectedLevel !== 'all' ||
    searchQuery.trim().length > 0;

  return (
    <section aria-labelledby="discovery-heading" className="space-y-6">
      {/* Section Header + Search Input */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-stone-200 pb-5">
        <div className="max-w-2xl">
          <h2
            id="discovery-heading"
            className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-stone-900"
          >
            {t.discovery.heading}
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-stone-600">
            {t.discovery.subheading}
          </p>
        </div>

        {/* Instant Keyword Search Bar */}
        <div className="relative w-full lg:w-96 shrink-0">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-stone-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.discovery.searchPlaceholder}
            aria-label={t.discovery.searchPlaceholder}
            className="w-full min-h-[46px] rounded-xl border border-stone-300 bg-white pl-10 pr-10 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label={t.discovery.clearFilters}
              className="absolute right-2 top-1/2 -translate-y-1/2 flex h-8 w-8 items-center justify-center rounded-lg text-stone-400 hover:text-stone-700"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* 6 Category Filter Cards */}
      <div
        role="tablist"
        aria-label={t.discovery.allCategories}
        className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2.5"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'all'}
          onClick={() => setSelectedCategory('all')}
          className={`min-h-[68px] flex flex-col justify-between rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D] ${
            selectedCategory === 'all'
              ? 'border-[#14213D] bg-[#14213D] text-white'
              : 'border-stone-200 bg-white text-stone-800 hover:border-stone-300 hover:bg-stone-50'
          }`}
        >
          <span className="text-xs font-medium opacity-80 tabular-nums">
            {schemes.length}
          </span>
          <span className="text-sm font-semibold leading-tight mt-1">
            {t.discovery.allCategories}
          </span>
        </button>

        {CATEGORY_ORDER.map((cat) => {
          const Icon = CATEGORY_ICON[cat];
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() =>
                setSelectedCategory(active ? 'all' : cat)
              }
              className={`min-h-[68px] flex flex-col justify-between rounded-xl border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D] ${
                active
                  ? 'border-[#14213D] bg-[#14213D] text-white'
                  : 'border-stone-200 bg-white text-stone-800 hover:border-stone-300 hover:bg-stone-50'
              }`}
            >
              <div className="flex items-center justify-between w-full">
                <Icon
                  className={`h-4 w-4 ${
                    active ? 'text-amber-300' : 'text-[#C2410C]'
                  }`}
                />
                <span className="text-xs opacity-75 tabular-nums">
                  {categoryCounts[cat]}
                </span>
              </div>
              <span className="text-sm font-semibold leading-tight mt-2">
                {t.categories[cat].label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Secondary Level Filter + Results Count Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex items-center rounded-lg border border-stone-200 bg-white p-1">
          {(
            [
              { value: 'all', label: t.discovery.allLevels },
              { value: 'central', label: t.discovery.centralLevel },
              { value: 'state', label: t.discovery.stateLevel },
            ] as const
          ).map((lvl) => (
            <button
              key={lvl.value}
              type="button"
              onClick={() => setSelectedLevel(lvl.value)}
              className={`min-h-[36px] px-3 py-1 text-xs font-medium rounded-md whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D] ${
                selectedLevel === lvl.value
                  ? 'bg-stone-900 text-white'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              {lvl.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-sm text-stone-600">
          <span className="text-xs text-stone-500">
            {t.discovery.verifiedSourceTag}
          </span>
          <span aria-hidden="true" className="text-stone-300">
            ·
          </span>
          <span className="tabular-nums font-medium">
            {filteredSchemes.length} {t.discovery.resultsCount}
          </span>
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSelectedLevel('all');
                setSearchQuery('');
              }}
              className="text-xs font-semibold text-[#C2410C] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D] rounded px-1"
            >
              {t.discovery.clearFilters}
            </button>
          )}
        </div>
      </div>

      {/* Scheme Grid or Empty State */}
      {filteredSchemes.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center">
          <h3 className="font-display text-lg font-semibold text-stone-900">
            {t.discovery.noResultsTitle}
          </h3>
          <p className="mt-1.5 text-sm text-stone-600 max-w-md mx-auto">
            {t.discovery.noResultsBody}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('all');
              setSelectedLevel('all');
              setSearchQuery('');
            }}
            className="mt-4 min-h-[44px] inline-flex items-center rounded-lg bg-[#14213D] px-5 py-2 text-sm font-semibold text-white hover:bg-[#1E2F54]"
          >
            {t.discovery.clearFilters}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredSchemes.map((scheme) => {
            const isSaved = savedIds.includes(scheme.id);
            const levelText =
              scheme.level === 'central'
                ? t.discovery.officialBadgeCentral
                : scheme.stateLabel
                  ? scheme.stateLabel[lang]
                  : t.discovery.officialBadgeState;

            return (
              <article
                key={scheme.id}
                className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 sm:p-6 transition-colors hover:border-stone-300"
              >
                <div>
                  {/* Quiet 1-line unboxed kicker metadata (zero-pill discipline) */}
                  <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                    <div className="flex items-center gap-1.5 min-w-0 truncate">
                      <span className="font-semibold text-stone-700">
                        {t.categories[scheme.category].label}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{levelText}</span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleSave(scheme.id)}
                      aria-label={
                        isSaved
                          ? t.discovery.savedScheme
                          : t.discovery.saveScheme
                      }
                      aria-pressed={isSaved}
                      className={`min-h-[40px] min-w-[40px] -mr-2 -mt-2 flex items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D] ${
                        isSaved
                          ? 'text-[#C2410C] bg-orange-50'
                          : 'text-stone-400 hover:text-stone-700 hover:bg-stone-100'
                      }`}
                    >
                      <Bookmark
                        className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`}
                      />
                    </button>
                  </div>

                  {/* Scheme Title */}
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-stone-900">
                    <button
                      type="button"
                      onClick={() => onOpenScheme(scheme)}
                      className="text-left hover:text-[#14213D] focus-visible:outline-none focus-visible:underline"
                    >
                      {scheme.name[lang]}
                    </button>
                  </h3>

                  {/* Key Benefit Highlight */}
                  <p className="mt-2 text-sm font-semibold text-[#C2410C] tabular-nums">
                    {scheme.benefitHighlight[lang]}
                  </p>

                  {/* Short Tagline */}
                  <p className="mt-2 text-sm text-stone-600 leading-relaxed">
                    {scheme.tagline[lang]}
                  </p>
                </div>

                {/* Card Actions */}
                <div className="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onOpenScheme(scheme)}
                    className="min-h-[42px] flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#14213D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E2F54] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D]"
                  >
                    <span>{t.discovery.viewDetails}</span>
                  </button>

                  <a
                    href={scheme.officialPortal}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${scheme.name[lang]} — ${t.modal.officialPortal}`}
                    className="min-h-[42px] min-w-[42px] inline-flex items-center justify-center rounded-lg border border-stone-200 bg-white px-3 text-stone-700 hover:bg-stone-50 hover:border-stone-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D]"
                  >
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
