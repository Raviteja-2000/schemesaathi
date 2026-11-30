import React from 'react';
import {
  ArrowUpRight,
  Bookmark,
  CheckCircle2,
  Trash2,
} from 'lucide-react';
import {
  DocChecklistMap,
  LanguageCode,
  Scheme,
} from '../types/scheme';
import { UITranslations } from '../data/translations';

interface SavedSchemesViewProps {
  lang: LanguageCode;
  schemes: Scheme[];
  savedIds: string[];
  checklist: DocChecklistMap;
  onToggleSave: (id: string) => void;
  onToggleDoc: (schemeId: string, docIndex: number) => void;
  onOpenScheme: (scheme: Scheme) => void;
  onBrowseSchemes: () => void;
  t: UITranslations;
}

export const SavedSchemesView: React.FC<SavedSchemesViewProps> = ({
  lang,
  schemes,
  savedIds,
  checklist,
  onToggleSave,
  onToggleDoc,
  onOpenScheme,
  onBrowseSchemes,
  t,
}) => {
  const savedSchemes = schemes.filter((s) => savedIds.includes(s.id));

  return (
    <section aria-labelledby="saved-heading" className="space-y-6">
      <div className="max-w-2xl">
        <h2
          id="saved-heading"
          className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-stone-900"
        >
          {t.saved.heading}
        </h2>
        <p className="mt-1.5 text-sm sm:text-base text-stone-600">
          {t.saved.subheading}
        </p>
      </div>

      {savedSchemes.length === 0 ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-stone-100 text-stone-500">
            <Bookmark className="h-6 w-6" />
          </div>
          <h3 className="mt-4 font-display text-lg font-bold text-stone-900">
            {t.saved.emptyTitle}
          </h3>
          <p className="mt-1.5 text-sm text-stone-600 max-w-md mx-auto">
            {t.saved.emptyBody}
          </p>
          <button
            type="button"
            onClick={onBrowseSchemes}
            className="mt-5 min-h-[44px] inline-flex items-center rounded-lg bg-[#14213D] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1E2F54]"
          >
            {t.saved.discoverCta}
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          {savedSchemes.map((scheme) => {
            const docs = scheme.requiredDocuments[lang];
            const checks = checklist[scheme.id] || {};
            const readyCount = docs.filter((_, idx) => Boolean(checks[idx])).length;
            const allReady = docs.length > 0 && readyCount === docs.length;

            return (
              <article
                key={scheme.id}
                className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-7"
              >
                {/* Scheme Header */}
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-200 pb-4">
                  <div>
                    <div className="flex items-center gap-2 text-xs text-stone-500">
                      <span className="font-semibold text-stone-700">
                        {t.categories[scheme.category].label}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#C2410C] tabular-nums">
                        {scheme.benefitHighlight[lang]}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-xl font-bold text-stone-900">
                      {scheme.name[lang]}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onOpenScheme(scheme)}
                      className="min-h-[40px] rounded-lg border border-stone-300 bg-white px-3.5 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-50"
                    >
                      {t.saved.openDetails}
                    </button>
                    <a
                      href={scheme.officialPortal}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[40px] inline-flex items-center gap-1 rounded-lg bg-[#14213D] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1E2F54]"
                    >
                      <span>{t.saved.openPortal}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => onToggleSave(scheme.id)}
                      aria-label={`${t.saved.removeButton} ${scheme.name[lang]}`}
                      className="min-h-[40px] min-w-[40px] flex items-center justify-center rounded-lg border border-stone-200 text-stone-500 hover:text-red-700 hover:border-red-200 hover:bg-red-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Two-Column Readiness Body */}
                <div className="mt-5 grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Interactive Document Readiness Checklist */}
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <h4 className="font-display text-sm font-bold text-stone-900">
                        {t.saved.checklistHeading}
                      </h4>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold tabular-nums ${
                          allReady ? 'text-emerald-700' : 'text-stone-600'
                        }`}
                      >
                        {allReady && <CheckCircle2 className="h-3.5 w-3.5" />}
                        {readyCount}/{docs.length} {t.saved.docsReadyLabel}
                      </span>
                    </div>

                    <div className="space-y-2">
                      {docs.map((doc, idx) => {
                        const checked = Boolean(checks[idx]);
                        return (
                          <label
                            key={idx}
                            className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 cursor-pointer transition-colors ${
                              checked
                                ? 'border-emerald-300 bg-emerald-50/60 text-stone-900'
                                : 'border-stone-200 bg-[#F7F6F2] text-stone-800 hover:bg-stone-100'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={() => onToggleDoc(scheme.id, idx)}
                              className="h-4 w-4 rounded border-stone-300 text-[#14213D] focus:ring-[#14213D]"
                            />
                            <span
                              className={`text-sm ${
                                checked ? 'line-through text-stone-500' : ''
                              }`}
                            >
                              {doc}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Step-by-Step Application Guidance */}
                  <div>
                    <h4 className="font-display text-sm font-bold text-stone-900 mb-3">
                      {t.saved.guidanceHeading}
                    </h4>
                    <ol className="space-y-2.5">
                      {scheme.applicationSteps[lang].map((stepText, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-sm text-stone-700"
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-stone-200 text-xs font-bold text-stone-800 tabular-nums">
                            {idx + 1}
                          </span>
                          <span className="pt-0.5 leading-relaxed">
                            {stepText}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
