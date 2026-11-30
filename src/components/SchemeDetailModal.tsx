import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Bookmark,
  Check,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  DocChecklistMap,
  LanguageCode,
  Scheme,
} from '../types/scheme';
import { SPEECH_LOCALE_BY_LANG, UITranslations } from '../data/translations';
import {
  isSpeechSynthesisSupported,
  speakText,
  stopSpeaking,
} from '../utils/matching';

interface SchemeDetailModalProps {
  scheme: Scheme | null;
  lang: LanguageCode;
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  checklist: DocChecklistMap;
  onToggleDoc: (schemeId: string, docIndex: number) => void;
  onClose: () => void;
  t: UITranslations;
}

export const SchemeDetailModal: React.FC<SchemeDetailModalProps> = ({
  scheme,
  lang,
  isSaved,
  onToggleSave,
  checklist,
  onToggleDoc,
  onClose,
  t,
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [ttsError, setTtsError] = useState<string | null>(null);

  useEffect(() => {
    setIsSpeaking(false);
    setTtsError(null);
    stopSpeaking();
  }, [scheme]);

  useEffect(() => {
    if (!scheme) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        stopSpeaking();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [scheme, onClose]);

  if (!scheme) return null;

  const docChecks = checklist[scheme.id] || {};
  const levelLabel =
    scheme.level === 'central'
      ? t.discovery.officialBadgeCentral
      : scheme.stateLabel
        ? scheme.stateLabel[lang]
        : t.discovery.officialBadgeState;

  const handleToggleSpeech = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }

    if (!isSpeechSynthesisSupported()) {
      setTtsError(t.modal.ttsUnsupported);
      return;
    }

    setTtsError(null);
    const summaryScript = `${scheme.name[lang]}. ${scheme.benefitHighlight[lang]}. ${scheme.benefitsSummary[lang]}`;
    const started = speakText(
      summaryScript,
      SPEECH_LOCALE_BY_LANG[lang],
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
    if (!started) {
      setTtsError(t.modal.ttsUnsupported);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-scheme-title"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-stone-950/60 backdrop-blur-xs p-0 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          stopSpeaking();
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-3xl max-h-[92vh] flex flex-col rounded-t-3xl sm:rounded-2xl bg-white border border-stone-200 shadow-xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-stone-200 px-5 sm:px-7 py-4 sm:py-5 bg-stone-50/80">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
              <span className="font-semibold text-emerald-800">
                {t.modal.verifiedTag}
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-stone-700">
                {t.categories[scheme.category].label}
              </span>
              <span aria-hidden="true">·</span>
              <span>{levelLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{scheme.ministry[lang]}</span>
            </div>
            <h2
              id="modal-scheme-title"
              className="mt-1.5 font-display text-xl sm:text-2xl font-bold text-stone-900 leading-snug"
            >
              {scheme.name[lang]}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              onClose();
            }}
            aria-label={t.modal.close}
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-xl border border-stone-200 bg-white text-stone-600 hover:bg-stone-100 hover:text-stone-900 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-5 sm:py-6 space-y-6">
          {/* Benefit Highlight Strip */}
          <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold text-orange-900">
                {t.modal.benefitsHeading}
              </p>
              <p className="text-lg font-bold text-[#C2410C] tabular-nums mt-0.5">
                {scheme.benefitHighlight[lang]}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleToggleSpeech}
                className="min-h-[40px] inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-800 hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D]"
              >
                {isSpeaking ? (
                  <VolumeX className="h-4 w-4 text-[#C2410C]" />
                ) : (
                  <Volume2 className="h-4 w-4 text-[#14213D]" />
                )}
                <span>
                  {isSpeaking ? t.modal.stopReading : t.modal.readAloud}
                </span>
              </button>

              <button
                type="button"
                onClick={() => onToggleSave(scheme.id)}
                aria-pressed={isSaved}
                className={`min-h-[40px] inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D] ${
                  isSaved
                    ? 'border-[#C2410C] bg-[#C2410C] text-white'
                    : 'border-stone-300 bg-white text-stone-800 hover:bg-stone-50'
                }`}
              >
                <Bookmark
                  className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`}
                />
                <span>{isSaved ? t.modal.saved : t.modal.save}</span>
              </button>
            </div>
          </div>

          {/* TTS Fallback Notice if Unavailable */}
          {ttsError && (
            <p
              role="status"
              className="rounded-lg border border-stone-200 bg-stone-50 px-3.5 py-2 text-xs text-stone-700"
            >
              {ttsError}
            </p>
          )}

          {/* Benefits Summary */}
          <div>
            <h3 className="font-display text-base font-bold text-stone-900">
              {t.modal.benefitsHeading}
            </h3>
            <p className="mt-2 text-sm sm:text-base text-stone-700 leading-relaxed">
              {scheme.benefitsSummary[lang]}
            </p>
          </div>

          {/* Eligibility Criteria */}
          <div className="border-t border-stone-200 pt-5">
            <h3 className="font-display text-base font-bold text-stone-900">
              {t.modal.eligibilityHeading}
            </h3>
            <ul className="mt-2.5 space-y-2">
              {scheme.eligibilityCriteria[lang].map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-stone-700"
                >
                  <Check className="h-4 w-4 shrink-0 text-emerald-700 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Required Documents Checklist */}
          <div className="border-t border-stone-200 pt-5">
            <h3 className="font-display text-base font-bold text-stone-900">
              {t.modal.documentsHeading}
            </h3>
            <p className="mt-0.5 text-xs text-stone-500">
              {t.modal.documentsNote}
            </p>
            <div className="mt-3 space-y-2">
              {scheme.requiredDocuments[lang].map((doc, idx) => {
                const checked = Boolean(docChecks[idx]);
                return (
                  <label
                    key={idx}
                    className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 cursor-pointer transition-colors ${
                      checked
                        ? 'border-emerald-300 bg-emerald-50/60 text-stone-900'
                        : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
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
          <div className="border-t border-stone-200 pt-5">
            <h3 className="font-display text-base font-bold text-stone-900">
              {t.modal.stepsHeading}
            </h3>
            <ol className="mt-3 space-y-2.5">
              {scheme.applicationSteps[lang].map((stepText, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 text-sm text-stone-700"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#14213D] text-xs font-semibold text-white tabular-nums">
                    {idx + 1}
                  </span>
                  <span className="pt-0.5 leading-relaxed">{stepText}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Sticky Modal Footer CTA */}
        <div className="border-t border-stone-200 bg-stone-50 px-5 sm:px-7 py-4 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              onClose();
            }}
            className="min-h-[44px] rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100"
          >
            {t.modal.close}
          </button>

          <a
            href={scheme.officialPortal}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#9A3412] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D]"
          >
            <span>{t.modal.officialPortal}</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
