import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  RotateCcw,
  SlidersHorizontal,
} from 'lucide-react';
import {
  AgeBracket,
  AreaOption,
  EligibilityAnswers,
  GenderOption,
  IncomeBracket,
  LanguageCode,
  OccupationOption,
  RegionOption,
  Scheme,
} from '../types/scheme';
import { UITranslations } from '../data/translations';
import { evaluateEligibility } from '../utils/matching';

interface EligibilityCheckerProps {
  lang: LanguageCode;
  schemes: Scheme[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onOpenScheme: (scheme: Scheme) => void;
  t: UITranslations;
}

const INITIAL_ANSWERS: EligibilityAnswers = {
  occupation: '',
  age: '',
  income: '',
  gender: '',
  area: 'rural',
  region: 'all',
};

const TOTAL_STEPS = 5;

export const EligibilityChecker: React.FC<EligibilityCheckerProps> = ({
  lang,
  schemes,
  savedIds,
  onToggleSave,
  onOpenScheme,
  t,
}) => {
  const [step, setStep] = useState<number>(1);
  const [showResults, setShowResults] = useState<boolean>(false);
  const [answers, setAnswers] = useState<EligibilityAnswers>(INITIAL_ANSWERS);

  const matches = useMemo(() => {
    if (!showResults) return [];
    return evaluateEligibility(answers, schemes, lang);
  }, [showResults, answers, schemes, lang]);

  const canAdvance = (): boolean => {
    if (step === 1) return Boolean(answers.occupation);
    if (step === 2) return Boolean(answers.age);
    if (step === 3) return Boolean(answers.income);
    if (step === 4) return Boolean(answers.gender);
    if (step === 5) return Boolean(answers.area);
    return false;
  };

  const handleNext = () => {
    if (step < TOTAL_STEPS) {
      setStep((s) => s + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleReset = () => {
    setAnswers(INITIAL_ANSWERS);
    setStep(1);
    setShowResults(false);
  };

  const handleRefine = () => {
    setShowResults(false);
    setStep(1);
  };

  const progressPercent = showResults
    ? 100
    : Math.round((step / TOTAL_STEPS) * 100);

  return (
    <section aria-labelledby="eligibility-heading" className="space-y-6">
      <div className="max-w-2xl">
        <h2
          id="eligibility-heading"
          className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-stone-900"
        >
          {t.eligibility.heading}
        </h2>
        <p className="mt-1.5 text-sm sm:text-base text-stone-600">
          {t.eligibility.subheading}
        </p>
      </div>

      {!showResults ? (
        <div className="rounded-2xl border border-stone-200 bg-white p-5 sm:p-8 max-w-3xl">
          {/* Progress Bar */}
          <div className="mb-6">
            <div className="flex items-center justify-between text-xs font-semibold text-stone-600 mb-2 tabular-nums">
              <span>
                {t.eligibility.stepOf} {step} / {TOTAL_STEPS}
              </span>
              <span>{progressPercent}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-stone-100 overflow-hidden">
              <div
                className="h-full bg-[#C2410C] transition-all duration-200"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Step 1: Occupation */}
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-stone-900">
                  {t.eligibility.steps.occupation.question}
                </h3>
                <p className="mt-1 text-sm text-stone-600">
                  {t.eligibility.steps.occupation.helper}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(
                  Object.keys(
                    t.eligibility.steps.occupation.options
                  ) as OccupationOption[]
                ).map((opt) => {
                  const selected = answers.occupation === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, occupation: opt }))
                      }
                      className={`min-h-[56px] flex items-center justify-between gap-3 rounded-xl border p-4 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D] ${
                        selected
                          ? 'border-[#14213D] bg-[#14213D] text-white'
                          : 'border-stone-200 bg-white text-stone-800 hover:bg-stone-50 hover:border-stone-300'
                      }`}
                    >
                      <span>{t.eligibility.steps.occupation.options[opt]}</span>
                      {selected && <Check className="h-4 w-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 2: Age Group */}
          {step === 2 && (
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-stone-900">
                  {t.eligibility.steps.age.question}
                </h3>
                <p className="mt-1 text-sm text-stone-600">
                  {t.eligibility.steps.age.helper}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(
                  Object.keys(t.eligibility.steps.age.options) as AgeBracket[]
                ).map((opt) => {
                  const selected = answers.age === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, age: opt }))
                      }
                      className={`min-h-[54px] flex items-center justify-between gap-3 rounded-xl border p-4 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D] ${
                        selected
                          ? 'border-[#14213D] bg-[#14213D] text-white'
                          : 'border-stone-200 bg-white text-stone-800 hover:bg-stone-50 hover:border-stone-300'
                      }`}
                    >
                      <span>{t.eligibility.steps.age.options[opt]}</span>
                      {selected && <Check className="h-4 w-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 3: Annual Household Income */}
          {step === 3 && (
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-stone-900">
                  {t.eligibility.steps.income.question}
                </h3>
                <p className="mt-1 text-sm text-stone-600">
                  {t.eligibility.steps.income.helper}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(
                  Object.keys(
                    t.eligibility.steps.income.options
                  ) as IncomeBracket[]
                ).map((opt) => {
                  const selected = answers.income === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, income: opt }))
                      }
                      className={`min-h-[54px] flex items-center justify-between gap-3 rounded-xl border p-4 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D] ${
                        selected
                          ? 'border-[#14213D] bg-[#14213D] text-white'
                          : 'border-stone-200 bg-white text-stone-800 hover:bg-stone-50 hover:border-stone-300'
                      }`}
                    >
                      <span>{t.eligibility.steps.income.options[opt]}</span>
                      {selected && <Check className="h-4 w-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 4: Gender */}
          {step === 4 && (
            <div className="space-y-4">
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-stone-900">
                  {t.eligibility.steps.gender.question}
                </h3>
                <p className="mt-1 text-sm text-stone-600">
                  {t.eligibility.steps.gender.helper}
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(
                  Object.keys(
                    t.eligibility.steps.gender.options
                  ) as GenderOption[]
                ).map((opt) => {
                  const selected = answers.gender === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() =>
                        setAnswers((prev) => ({ ...prev, gender: opt }))
                      }
                      className={`min-h-[54px] flex items-center justify-between gap-3 rounded-xl border p-4 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D] ${
                        selected
                          ? 'border-[#14213D] bg-[#14213D] text-white'
                          : 'border-stone-200 bg-white text-stone-800 hover:bg-stone-50 hover:border-stone-300'
                      }`}
                    >
                      <span>{t.eligibility.steps.gender.options[opt]}</span>
                      {selected && <Check className="h-4 w-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Step 5: Residence Area & Region */}
          {step === 5 && (
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-lg sm:text-xl font-bold text-stone-900">
                  {t.eligibility.steps.location.question}
                </h3>
                <p className="mt-1 text-sm text-stone-600">
                  {t.eligibility.steps.location.helper}
                </p>
              </div>

              <div className="space-y-2">
                <span className="block text-xs font-semibold text-stone-600">
                  {t.eligibility.steps.location.areaLabel}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(
                    Object.keys(
                      t.eligibility.steps.location.areas
                    ) as AreaOption[]
                  ).map((areaOpt) => {
                    const selected = answers.area === areaOpt;
                    return (
                      <button
                        key={areaOpt}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, area: areaOpt }))
                        }
                        className={`min-h-[52px] flex items-center justify-between gap-3 rounded-xl border p-4 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D] ${
                          selected
                            ? 'border-[#14213D] bg-[#14213D] text-white'
                            : 'border-stone-200 bg-white text-stone-800 hover:bg-stone-50'
                        }`}
                      >
                        <span>
                          {t.eligibility.steps.location.areas[areaOpt]}
                        </span>
                        {selected && <Check className="h-4 w-4 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <span className="block text-xs font-semibold text-stone-600">
                  {t.eligibility.steps.location.regionLabel}
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {(
                    Object.keys(
                      t.eligibility.steps.location.regions
                    ) as RegionOption[]
                  ).map((regOpt) => {
                    const selected = answers.region === regOpt;
                    return (
                      <button
                        key={regOpt}
                        type="button"
                        onClick={() =>
                          setAnswers((prev) => ({ ...prev, region: regOpt }))
                        }
                        className={`min-h-[52px] flex items-center justify-between gap-3 rounded-xl border p-4 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D] ${
                          selected
                            ? 'border-[#14213D] bg-[#14213D] text-white'
                            : 'border-stone-200 bg-white text-stone-800 hover:bg-stone-50'
                        }`}
                      >
                        <span>
                          {t.eligibility.steps.location.regions[regOpt]}
                        </span>
                        {selected && <Check className="h-4 w-4 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Step Navigation Footer */}
          <div className="mt-8 pt-5 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {step > 1 && (
                <button
                  type="button"
                  onClick={() => setStep((s) => s - 1)}
                  className="min-h-[44px] inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D]"
                >
                  <ArrowLeft className="h-4 w-4" />
                  <span>{t.eligibility.back}</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleReset}
                className="min-h-[44px] inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-stone-500 hover:text-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D]"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{t.eligibility.reset}</span>
              </button>
            </div>

            <button
              type="button"
              disabled={!canAdvance()}
              onClick={handleNext}
              className="min-h-[44px] inline-flex items-center gap-2 rounded-lg bg-[#C2410C] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#9A3412] disabled:opacity-40 disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D]"
            >
              <span>
                {step === TOTAL_STEPS
                  ? t.eligibility.seeResults
                  : t.eligibility.next}
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : (
        /* Dynamic Matching Results */
        <div className="space-y-5">
          <div className="rounded-2xl border border-stone-200 bg-white p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#C2410C]">
                  {t.eligibility.illustrativeNotice}
                </p>
                <h3 className="font-display text-lg sm:text-xl font-bold text-stone-900 mt-0.5">
                  {t.eligibility.resultsHeading} ({matches.length})
                </h3>
                <p className="text-sm text-stone-600 mt-0.5">
                  {t.eligibility.resultsSubheading}
                </p>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleRefine}
                  className="min-h-[42px] inline-flex items-center gap-1.5 rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-800 hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D]"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  <span>{t.eligibility.refine}</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="min-h-[42px] inline-flex items-center gap-1.5 rounded-lg bg-[#14213D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E2F54] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D]"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>{t.eligibility.reset}</span>
                </button>
              </div>
            </div>

            <div
              role="note"
              className="rounded-xl border border-amber-200 bg-amber-50/80 px-4 py-2.5 text-xs sm:text-sm font-medium text-amber-950"
            >
              {t.eligibility.officialDisclaimer}
            </div>
          </div>

          {matches.length === 0 ? (
            <div className="rounded-2xl border border-stone-200 bg-white p-8 text-center">
              <h4 className="font-display text-lg font-semibold text-stone-900">
                {t.eligibility.noMatchesTitle}
              </h4>
              <p className="mt-1.5 text-sm text-stone-600 max-w-md mx-auto">
                {t.eligibility.noMatchesBody}
              </p>
              <button
                type="button"
                onClick={handleRefine}
                className="mt-4 min-h-[44px] inline-flex items-center rounded-lg bg-[#14213D] px-5 py-2 text-sm font-semibold text-white"
              >
                {t.eligibility.refine}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
              {matches.map(({ scheme, reasons }) => {
                const isSaved = savedIds.includes(scheme.id);
                return (
                  <article
                    key={scheme.id}
                    className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 sm:p-6"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
                        <span className="font-semibold text-stone-700">
                          {t.categories[scheme.category].label}
                        </span>
                        <button
                          type="button"
                          onClick={() => onToggleSave(scheme.id)}
                          aria-pressed={isSaved}
                          aria-label={
                            isSaved
                              ? t.discovery.savedScheme
                              : t.discovery.saveScheme
                          }
                          className={`min-h-[40px] min-w-[40px] -mr-2 -mt-2 flex items-center justify-center rounded-lg transition-colors ${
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

                      <h4 className="mt-1.5 font-display text-lg font-bold text-stone-900">
                        {scheme.name[lang]}
                      </h4>
                      <p className="mt-1 text-sm font-semibold text-[#C2410C] tabular-nums">
                        {scheme.benefitHighlight[lang]}
                      </p>

                      {/* Why you qualify */}
                      <div className="mt-4 rounded-xl bg-emerald-50/80 border border-emerald-200/80 p-3.5">
                        <p className="text-xs font-semibold text-emerald-900">
                          {t.eligibility.whyYouQualify}:
                        </p>
                        <ul className="mt-2 space-y-1.5">
                          {reasons.map((reason, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-xs sm:text-sm text-emerald-950"
                            >
                              <Check className="h-4 w-4 shrink-0 text-emerald-700 mt-0.5" />
                              <span>{reason}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="mt-5 pt-4 border-t border-stone-100 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onOpenScheme(scheme)}
                        className="min-h-[42px] flex-1 rounded-lg bg-[#14213D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E2F54]"
                      >
                        {t.discovery.viewDetails}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      )}
    </section>
  );
};
