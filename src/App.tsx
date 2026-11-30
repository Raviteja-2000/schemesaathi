import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import { SCHEMES } from './data/schemes';
import { TRANSLATIONS } from './data/translations';
import {
  ActiveTab,
  DocChecklistMap,
  LanguageCode,
  Scheme,
} from './types/scheme';
import { Header } from './components/Header';
import { MobileBottomNav } from './components/MobileBottomNav';
import { VoiceAssistantPanel } from './components/VoiceAssistantPanel';
import { SchemeDiscovery } from './components/SchemeDiscovery';
import { EligibilityChecker } from './components/EligibilityChecker';
import { SavedSchemesView } from './components/SavedSchemesView';
import { SchemeDetailModal } from './components/SchemeDetailModal';

const STORAGE_LANG_KEY = 'schemesaathi_lang';
const STORAGE_SAVED_KEY = 'schemesaathi_saved_schemes';
const STORAGE_DOCS_KEY = 'schemesaathi_doc_checklist';

function readStoredLang(): LanguageCode {
  try {
    const raw = localStorage.getItem(STORAGE_LANG_KEY);
    if (raw === 'en' || raw === 'te' || raw === 'hi') {
      return raw;
    }
  } catch {
    // Ignore storage errors
  }
  return 'en';
}

function readStoredSavedIds(): string[] {
  try {
    const raw = localStorage.getItem(STORAGE_SAVED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string')
      : [];
  } catch {
    return [];
  }
}

function readStoredChecklist(): DocChecklistMap {
  try {
    const raw = localStorage.getItem(STORAGE_DOCS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export default function App() {
  const [lang, setLang] = useState<LanguageCode>(readStoredLang);
  const [activeTab, setActiveTab] = useState<ActiveTab>('discover');
  const [savedIds, setSavedIds] = useState<string[]>(readStoredSavedIds);
  const [docChecklist, setDocChecklist] =
    useState<DocChecklistMap>(readStoredChecklist);
  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);

  const discoveryRef = useRef<HTMLDivElement | null>(null);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedIds));
    } catch {
      // Ignore storage errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_DOCS_KEY, JSON.stringify(docChecklist));
    } catch {
      // Ignore storage errors
    }
  }, [docChecklist]);

  const handleToggleSave = (schemeId: string) => {
    setSavedIds((prev) =>
      prev.includes(schemeId)
        ? prev.filter((id) => id !== schemeId)
        : [...prev, schemeId]
    );
  };

  const handleToggleDoc = (schemeId: string, docIndex: number) => {
    setDocChecklist((prev) => {
      const current = prev[schemeId] || {};
      return {
        ...prev,
        [schemeId]: {
          ...current,
          [docIndex]: !current[docIndex],
        },
      };
    });
  };

  const handleBrowseJump = () => {
    setActiveTab('discover');
    requestAnimationFrame(() => {
      discoveryRef.current?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-stone-900 pb-16 md:pb-0">
      <Header
        lang={lang}
        onChangeLang={setLang}
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        savedCount={savedIds.length}
        t={t}
      />

      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-12">
        {activeTab === 'discover' && (
          <>
            {/* Civic Hero + Main Screen Accessible Voice Assistant */}
            <section
              aria-label="Overview and Voice Assistant"
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start"
            >
              {/* Left Editorial Hero Column */}
              <div className="lg:col-span-6 space-y-6 pt-1 sm:pt-4">
                <p className="text-xs sm:text-sm font-semibold text-stone-600">
                  {t.hero.kicker}
                </p>

                <h1 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#14213D] leading-[1.18] [text-wrap:balance]">
                  {t.hero.title}
                </h1>

                <p className="text-base sm:text-lg text-stone-700 leading-relaxed max-w-xl">
                  {t.hero.subtitle}
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setActiveTab('eligibility')}
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#C2410C] px-6 py-3 text-sm sm:text-base font-semibold text-white hover:bg-[#9A3412] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D]"
                  >
                    <span>{t.hero.ctaEligibility}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={handleBrowseJump}
                    className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-5 py-3 text-sm sm:text-base font-semibold text-stone-800 hover:bg-stone-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D]"
                  >
                    <Compass className="h-4 w-4" aria-hidden="true" />
                    <span>{t.hero.ctaBrowse}</span>
                  </button>
                </div>

                {/* Clean Institutional Summary Strip */}
                <div className="grid grid-cols-3 gap-4 border-t border-stone-200 pt-5 max-w-lg">
                  <div>
                    <p className="font-display text-lg sm:text-xl font-bold text-[#14213D] tabular-nums">
                      18
                    </p>
                    <p className="text-xs text-stone-600 mt-0.5">
                      {t.hero.statSchemes}
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-lg sm:text-xl font-bold text-[#14213D] tabular-nums">
                      6
                    </p>
                    <p className="text-xs text-stone-600 mt-0.5">
                      {t.hero.statCategories}
                    </p>
                  </div>
                  <div>
                    <p className="font-display text-lg sm:text-xl font-bold text-[#14213D] tabular-nums">
                      3
                    </p>
                    <p className="text-xs text-stone-600 mt-0.5">
                      {t.hero.statLanguages}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Focal Anchor: Accessible Voice Assistant */}
              <div className="lg:col-span-6">
                <VoiceAssistantPanel
                  lang={lang}
                  onChangeLang={setLang}
                  schemes={SCHEMES}
                  onOpenScheme={setSelectedScheme}
                  t={t}
                  compact
                />
              </div>
            </section>

            {/* Full Scheme Discovery Section */}
            <div ref={discoveryRef}>
              <SchemeDiscovery
                lang={lang}
                schemes={SCHEMES}
                savedIds={savedIds}
                onToggleSave={handleToggleSave}
                onOpenScheme={setSelectedScheme}
                t={t}
              />
            </div>
          </>
        )}

        {activeTab === 'voice' && (
          <div className="max-w-3xl mx-auto">
            <VoiceAssistantPanel
              lang={lang}
              onChangeLang={setLang}
              schemes={SCHEMES}
              onOpenScheme={setSelectedScheme}
              t={t}
            />
          </div>
        )}

        {activeTab === 'eligibility' && (
          <EligibilityChecker
            lang={lang}
            schemes={SCHEMES}
            savedIds={savedIds}
            onToggleSave={handleToggleSave}
            onOpenScheme={setSelectedScheme}
            t={t}
          />
        )}

        {activeTab === 'saved' && (
          <SavedSchemesView
            lang={lang}
            schemes={SCHEMES}
            savedIds={savedIds}
            checklist={docChecklist}
            onToggleSave={handleToggleSave}
            onToggleDoc={handleToggleDoc}
            onOpenScheme={setSelectedScheme}
            onBrowseSchemes={() => setActiveTab('discover')}
            t={t}
          />
        )}
      </main>

      {/* Quiet Civic Footer */}
      <footer className="border-t border-stone-200 bg-white mt-auto">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-stone-500">
          <p>{t.footer.disclaimer}</p>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <span className="font-medium text-stone-600">{t.footer.note}</span>
            <a
              href="/schemesaathi-source.zip"
              download="schemesaathi-source.zip"
              className="font-semibold text-[#14213D] hover:underline"
            >
              {t.footer.downloadZip}
            </a>
          </div>
        </div>
      </footer>

      <MobileBottomNav
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        savedCount={savedIds.length}
        t={t}
      />

      <SchemeDetailModal
        scheme={selectedScheme}
        lang={lang}
        isSaved={selectedScheme ? savedIds.includes(selectedScheme.id) : false}
        onToggleSave={handleToggleSave}
        checklist={docChecklist}
        onToggleDoc={handleToggleDoc}
        onClose={() => setSelectedScheme(null)}
        t={t}
      />
    </div>
  );
}
