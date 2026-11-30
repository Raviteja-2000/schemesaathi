import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Info,
  Mic,
  MicOff,
  Send,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  LanguageCode,
  Scheme,
  SpeechLocale,
  VoiceTranscriptEntry,
} from '../types/scheme';
import {
  LANG_BY_SPEECH_LOCALE,
  SPEECH_LOCALE_BY_LANG,
  UITranslations,
} from '../data/translations';
import {
  isSpeechSynthesisSupported,
  processVoiceQuery,
  speakText,
  stopSpeaking,
} from '../utils/matching';

interface VoiceAssistantPanelProps {
  lang: LanguageCode;
  onChangeLang: (lang: LanguageCode) => void;
  schemes: Scheme[];
  onOpenScheme: (scheme: Scheme) => void;
  t: UITranslations;
  compact?: boolean;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
  isFinal: boolean;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionInstanceLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
}

type SpeechRecognitionConstructor = new () => SpeechRecognitionInstanceLike;

function getSpeechRecognitionCtor(): SpeechRecognitionConstructor | null {
  if (typeof window === 'undefined') return null;
  const w = window as unknown as {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
  };
  return w.SpeechRecognition || w.webkitSpeechRecognition || null;
}

const VOICE_LOCALES: Array<{ locale: SpeechLocale; label: string }> = [
  { locale: 'te-IN', label: 'తెలుగు (te-IN)' },
  { locale: 'hi-IN', label: 'हिन्दी (hi-IN)' },
  { locale: 'en-IN', label: 'English (en-IN)' },
];

export const VoiceAssistantPanel: React.FC<VoiceAssistantPanelProps> = ({
  lang,
  onChangeLang,
  schemes,
  onOpenScheme,
  t,
  compact = false,
}) => {
  const [voiceState, setVoiceState] = useState<'idle' | 'listening' | 'speaking'>(
    'idle'
  );
  const [queryText, setQueryText] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [activeSpeakingId, setActiveSpeakingId] = useState<string | null>(null);
  const [transcript, setTranscript] = useState<VoiceTranscriptEntry[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: t.voice.welcomeMessage,
      locale: SPEECH_LOCALE_BY_LANG[lang],
      timestamp: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
    },
  ]);

  const recognitionRef = useRef<SpeechRecognitionInstanceLike | null>(null);
  const transcriptEndRef = useRef<HTMLDivElement | null>(null);
  const speechSupported = Boolean(getSpeechRecognitionCtor());
  const currentLocale = SPEECH_LOCALE_BY_LANG[lang];

  // Keep welcome entry updated when language switches and no user turns yet
  useEffect(() => {
    setTranscript((prev) => {
      if (prev.length === 1 && prev[0].id === 'welcome') {
        return [
          {
            ...prev[0],
            text: t.voice.welcomeMessage,
            locale: SPEECH_LOCALE_BY_LANG[lang],
          },
        ];
      }
      return prev;
    });
  }, [lang, t.voice.welcomeMessage]);

  useEffect(() => {
    transcriptEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }, [transcript]);

  useEffect(() => {
    return () => {
      recognitionRef.current?.stop();
      stopSpeaking();
    };
  }, []);

  const handleSubmitQuery = (rawInput: string, shouldSpeak = true) => {
    const trimmed = rawInput.trim();
    if (!trimmed) {
      setErrorMsg(t.voice.emptyInputError);
      return;
    }

    setErrorMsg(null);
    const now = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    const userEntry: VoiceTranscriptEntry = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
      locale: currentLocale,
      timestamp: now,
    };

    const { reply, matchedSchemes } = processVoiceQuery(trimmed, schemes, lang);
    const assistantId = `assistant-${Date.now() + 1}`;
    const assistantEntry: VoiceTranscriptEntry = {
      id: assistantId,
      role: 'assistant',
      text: reply,
      locale: currentLocale,
      timestamp: now,
      recommendedSchemeIds: matchedSchemes.map((s) => s.id),
    };

    setTranscript((prev) => [...prev, userEntry, assistantEntry]);
    setQueryText('');

    if (shouldSpeak && isSpeechSynthesisSupported()) {
      setActiveSpeakingId(assistantId);
      speakText(
        reply,
        currentLocale,
        () => setVoiceState('speaking'),
        () => {
          setVoiceState('idle');
          setActiveSpeakingId(null);
        }
      );
    }
  };

  const toggleMic = () => {
    setErrorMsg(null);

    if (voiceState === 'speaking') {
      stopSpeaking();
      setVoiceState('idle');
      setActiveSpeakingId(null);
      return;
    }

    if (voiceState === 'listening') {
      recognitionRef.current?.stop();
      setVoiceState('idle');
      return;
    }

    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setErrorMsg(t.voice.micUnsupported);
      return;
    }

    try {
      stopSpeaking();
      const recognition = new Ctor();
      recognition.lang = currentLocale;
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;
      recognition.continuous = false;

      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        const spoken = event.results?.[0]?.[0]?.transcript || '';
        setVoiceState('idle');
        if (spoken.trim()) {
          handleSubmitQuery(spoken, true);
        } else {
          setErrorMsg(t.voice.speechErrorFallback);
        }
      };

      recognition.onerror = (event: { error?: string }) => {
        setVoiceState('idle');
        if (
          event.error === 'not-allowed' ||
          event.error === 'service-not-allowed'
        ) {
          setErrorMsg(t.voice.micPermissionDenied);
        } else if (event.error === 'no-speech') {
          setErrorMsg(t.voice.micNoSpeech);
        } else if (event.error === 'audio-capture') {
          setErrorMsg(t.voice.micAudioError);
        } else {
          setErrorMsg(t.voice.speechErrorFallback);
        }
      };

      recognition.onend = () => {
        setVoiceState((prev) => (prev === 'listening' ? 'idle' : prev));
      };

      recognitionRef.current = recognition;
      setVoiceState('listening');
      recognition.start();
    } catch {
      setVoiceState('idle');
      setErrorMsg(t.voice.speechErrorFallback);
    }
  };

  const handleLocaleChange = (locale: SpeechLocale) => {
    const nextLang = LANG_BY_SPEECH_LOCALE[locale];
    onChangeLang(nextLang);
  };

  const handleToggleReadEntry = (entry: VoiceTranscriptEntry) => {
    if (activeSpeakingId === entry.id) {
      stopSpeaking();
      setVoiceState('idle');
      setActiveSpeakingId(null);
      return;
    }

    if (!isSpeechSynthesisSupported()) {
      setErrorMsg(t.voice.ttsUnsupported);
      return;
    }

    setErrorMsg(null);
    setActiveSpeakingId(entry.id);
    const started = speakText(
      entry.text,
      entry.locale,
      () => setVoiceState('speaking'),
      () => {
        setVoiceState('idle');
        setActiveSpeakingId(null);
      }
    );
    if (!started) {
      setActiveSpeakingId(null);
      setErrorMsg(t.voice.ttsUnsupported);
    }
  };

  const handleClear = () => {
    stopSpeaking();
    setVoiceState('idle');
    setActiveSpeakingId(null);
    setErrorMsg(null);
    setTranscript([
      {
        id: 'welcome',
        role: 'assistant',
        text: t.voice.welcomeMessage,
        locale: currentLocale,
        timestamp: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
    ]);
  };

  return (
    <div className="rounded-2xl border border-stone-200 bg-white shadow-xs overflow-hidden">
      {/* Header strip inside Voice Assistant */}
      <div className="border-b border-stone-200 bg-stone-50/70 px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-lg sm:text-xl font-bold text-stone-900">
            {t.voice.heading}
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 mt-0.5">
            {t.voice.subheading}
          </p>
        </div>

        {/* Voice Language Selector (te-IN / hi-IN / en-IN) */}
        <div className="flex items-center gap-2">
          <label
            htmlFor={compact ? 'voice-lang-compact' : 'voice-lang-full'}
            className="text-xs font-medium text-stone-600 sr-only"
          >
            {t.voice.voiceLanguageLabel}
          </label>
          <select
            id={compact ? 'voice-lang-compact' : 'voice-lang-full'}
            value={currentLocale}
            onChange={(e) => handleLocaleChange(e.target.value as SpeechLocale)}
            className="min-h-[40px] rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs sm:text-sm font-medium text-stone-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D]"
          >
            {VOICE_LOCALES.map((item) => (
              <option key={item.locale} value={item.locale}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Non-blocking Offline / Demo Mode Status Notice */}
      <div
        role="status"
        className="border-b border-amber-200/80 bg-amber-50/80 px-5 py-2.5 flex items-center gap-2.5 text-xs text-amber-950"
      >
        <Info className="h-4 w-4 shrink-0 text-amber-700" aria-hidden="true" />
        <span>{t.voice.offlineNotice}</span>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        {/* Large Accessible Microphone Control */}
        <div className="flex flex-col items-center justify-center rounded-xl border border-stone-200 bg-[#F7F6F2] px-4 py-6 text-center">
          <div className="relative flex items-center justify-center">
            {voiceState === 'listening' && (
              <span
                aria-hidden="true"
                className="absolute h-24 w-24 rounded-full bg-[#C2410C]/20 animate-ping"
              />
            )}
            <button
              type="button"
              onClick={toggleMic}
              aria-label={
                voiceState === 'listening'
                  ? t.voice.micListening
                  : voiceState === 'speaking'
                    ? t.voice.micSpeaking
                    : t.voice.micStart
              }
              className={`relative z-10 flex h-20 w-20 items-center justify-center rounded-full text-white shadow-md transition-transform duration-150 active:scale-95 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#14213D]/40 ${
                voiceState === 'listening'
                  ? 'bg-[#C2410C] ring-4 ring-[#C2410C]/30'
                  : voiceState === 'speaking'
                    ? 'bg-[#14213D] ring-4 ring-[#14213D]/25'
                    : 'bg-[#C2410C] hover:bg-[#9A3412]'
              }`}
            >
              {voiceState === 'listening' ? (
                <MicOff className="h-8 w-8" />
              ) : voiceState === 'speaking' ? (
                <Volume2 className="h-8 w-8" />
              ) : (
                <Mic className="h-8 w-8" />
              )}
            </button>
          </div>

          <div className="mt-3.5 flex flex-col items-center gap-1.5">
            <span className="text-sm sm:text-base font-semibold text-stone-900">
              {voiceState === 'listening'
                ? t.voice.micListening
                : voiceState === 'speaking'
                  ? t.voice.micSpeaking
                  : t.voice.micStart}
            </span>

            {/* Animated waveform bars strictly when actively listening or speaking */}
            {voiceState !== 'idle' && (
              <div
                aria-hidden="true"
                className="flex items-center gap-1 h-5 mt-0.5"
              >
                {[0, 120, 240, 160, 80].map((delay, idx) => (
                  <span
                    key={idx}
                    style={{ animationDelay: `${delay}ms` }}
                    className={`w-1 h-4 rounded-full animate-voice-bar ${
                      voiceState === 'listening'
                        ? 'bg-[#C2410C]'
                        : 'bg-[#14213D]'
                    }`}
                  />
                ))}
              </div>
            )}

            {!speechSupported && (
              <p className="text-xs text-stone-600 max-w-md mt-1">
                {t.voice.micUnsupported}
              </p>
            )}
          </div>
        </div>

        {/* Error / Fallback alert */}
        {errorMsg && (
          <div
            role="alert"
            className="rounded-lg border border-stone-300 bg-stone-50 px-3.5 py-2.5 text-xs sm:text-sm text-stone-800"
          >
            {errorMsg}
          </div>
        )}

        {/* Fallback Text-to-Voice / Demo Query Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSubmitQuery(queryText, true);
          }}
          className="flex items-stretch gap-2"
        >
          <input
            type="text"
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder={t.voice.inputPlaceholder}
            aria-label={t.voice.inputPlaceholder}
            className="flex-1 min-h-[44px] rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-sm text-stone-900 placeholder:text-stone-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D]"
          />
          <button
            type="submit"
            className="min-h-[44px] inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#14213D] px-4 py-2 text-sm font-semibold text-white hover:bg-[#1E2F54] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D]"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>{t.voice.sendButton}</span>
          </button>
        </form>

        {/* Quick Sample Prompts */}
        <div className="space-y-2">
          <p className="text-xs font-medium text-stone-500">
            {t.voice.samplePromptsLabel}
          </p>
          <div className="flex flex-wrap gap-2">
            {t.voice.samplePrompts.map((prompt, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleSubmitQuery(prompt, true)}
                className="min-h-[38px] text-left rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-100 hover:border-stone-300 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D]"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Conversational Transcript */}
        <div className="border-t border-stone-200 pt-4">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-stone-500">
              {t.voice.recommendedHeading}
            </span>
            {transcript.length > 1 && (
              <button
                type="button"
                onClick={handleClear}
                className="inline-flex items-center gap-1 text-xs font-medium text-stone-500 hover:text-stone-800 px-2 py-1 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D]"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.voice.clearButton}</span>
              </button>
            )}
          </div>

          <div
            className={`space-y-3 overflow-y-auto pr-1 ${
              compact ? 'max-h-[280px]' : 'max-h-[420px]'
            }`}
          >
            {transcript.map((entry) => {
              const isUser = entry.role === 'user';
              const entrySchemes = (entry.recommendedSchemeIds || [])
                .map((id) => schemes.find((s) => s.id === id))
                .filter((s): s is Scheme => Boolean(s));
              const isSpeakingThis = activeSpeakingId === entry.id;

              return (
                <div
                  key={entry.id}
                  className={`rounded-xl p-3.5 text-sm ${
                    isUser
                      ? 'ml-6 bg-[#14213D] text-white'
                      : 'mr-2 border border-stone-200 bg-[#F7F6F2] text-stone-900'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <p className="leading-relaxed">{entry.text}</p>
                    {!isUser && (
                      <button
                        type="button"
                        onClick={() => handleToggleReadEntry(entry)}
                        aria-label={
                          isSpeakingThis
                            ? t.voice.stopButton
                            : t.voice.listenButton
                        }
                        className="shrink-0 min-h-[34px] inline-flex items-center gap-1 rounded-md border border-stone-300 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 hover:bg-stone-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D]"
                      >
                        {isSpeakingThis ? (
                          <VolumeX className="h-3.5 w-3.5 text-[#C2410C]" />
                        ) : (
                          <Volume2 className="h-3.5 w-3.5" />
                        )}
                        <span>
                          {isSpeakingThis
                            ? t.voice.stopButton
                            : t.voice.listenButton}
                        </span>
                      </button>
                    )}
                  </div>

                  {entrySchemes.length > 0 && (
                    <div className="mt-3 space-y-2 border-t border-stone-200/80 pt-2.5">
                      <p className="text-[11px] font-medium text-stone-500">
                        {t.voice.illustrativeMatchTag}
                      </p>
                      {entrySchemes.map((scheme) => (
                        <button
                          key={scheme.id}
                          type="button"
                          onClick={() => onOpenScheme(scheme)}
                          className="w-full flex items-center justify-between gap-2 rounded-lg border border-stone-200 bg-white px-3 py-2 text-left hover:border-[#14213D] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#14213D]"
                        >
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-stone-900 truncate">
                              {scheme.name[lang]}
                            </p>
                            <p className="text-[11px] text-[#C2410C] font-medium truncate">
                              {scheme.benefitHighlight[lang]}
                            </p>
                          </div>
                          <ArrowRight className="h-4 w-4 shrink-0 text-stone-400" />
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
            <div ref={transcriptEndRef} />
          </div>
        </div>
      </div>
    </div>
  );
};
