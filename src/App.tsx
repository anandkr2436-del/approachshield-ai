import { useCallback, useEffect, useRef, useState } from 'react';
import { Eye } from 'lucide-react';
import { Header } from './components/Header';
import { ScannerPanel } from './components/ScannerPanel';
import { VerdictCard } from './components/VerdictCard';
import { EmptyGuide } from './components/EmptyGuide';
import { EducationAndHelp } from './components/EducationAndHelp';
import { SettingsModal, type AppSettings } from './components/SettingsModal';
import type { SamplePreset } from './data/presets';
import {
  analyzeMessage,
  type AiSecondOpinion,
  type AnalysisResult,
} from './utils/scamAnalyzer';

const STORAGE_KEY = 'approachshield_settings_v1';

const DEFAULT_SETTINGS: AppSettings = {
  easyRead: false,
  speechRate: 0.98,
  autoScanPresets: true,
  autoAiSecondOpinion: false,
};

function loadSettings(): AppSettings {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    const parsed = JSON.parse(raw);
    return {
      easyRead: Boolean(parsed.easyRead),
      speechRate:
        typeof parsed.speechRate === 'number' && parsed.speechRate >= 0.6 && parsed.speechRate <= 1.5
          ? parsed.speechRate
          : DEFAULT_SETTINGS.speechRate,
      autoScanPresets:
        typeof parsed.autoScanPresets === 'boolean'
          ? parsed.autoScanPresets
          : DEFAULT_SETTINGS.autoScanPresets,
      autoAiSecondOpinion: Boolean(parsed.autoAiSecondOpinion),
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export default function App() {
  const [settings, setSettings] = useState<AppSettings>(loadSettings);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const [input, setInput] = useState('');
  const [activePresetId, setActivePresetId] = useState<string | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [pasteNotice, setPasteNotice] = useState<string | null>(null);

  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [history, setHistory] = useState<AnalysisResult[]>([]);

  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const [aiAvailable, setAiAvailable] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const activeRequestId = useRef(0);
  const speechSupported =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage quota errors
    }
  }, [settings]);

  // Check if server-side Gemini endpoint is available (fails silently on static hosts)
  useEffect(() => {
    let cancelled = false;
    fetch('/api/health')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.aiConfigured) {
          setAiAvailable(true);
        }
      })
      .catch(() => {
        // Static deployment or offline: keep instant built-in analyzer active
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const stopSpeech = useCallback(() => {
    if (speechSupported) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, [speechSupported]);

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const updateSettings = (patch: Partial<AppSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }));
  };

  const fetchAiSecondOpinion = useCallback(
    async (targetResult: AnalysisResult, requestId: number) => {
      setAiLoading(true);
      setAiError(null);
      try {
        const res = await fetch('/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            text: targetResult.input,
            localVerdict: targetResult.verdictLabel,
            localCategory: targetResult.category,
          }),
        });
        const data = await res.json();
        if (requestId !== activeRequestId.current) return;
        if (!res.ok) {
          setAiError(data?.error || 'AI second opinion unavailable right now.');
          return;
        }
        const insight: AiSecondOpinion = {
          explanation: data.explanation,
          easyExplanation: data.easyExplanation,
          watchOutFor: data.watchOutFor,
          adjustedTone: data.adjustedTone,
        };
        setResult((prev) =>
          prev && prev.input === targetResult.input
            ? { ...prev, aiInsight: insight }
            : prev
        );
      } catch {
        if (requestId !== activeRequestId.current) return;
        setAiError('Could not reach AI second opinion. Your instant check above is still active.');
      } finally {
        if (requestId === activeRequestId.current) {
          setAiLoading(false);
        }
      }
    },
    []
  );

  const runAnalysis = useCallback(
    (textToCheck: string) => {
      stopSpeech();
      setCopied(false);
      setPasteNotice(null);
      setAiError(null);

      const trimmed = textToCheck.trim();
      if (!trimmed) {
        setValidationError('Please paste a link or message, or tap one of the sample examples below.');
        return;
      }

      setValidationError(null);
      const nextResult = analyzeMessage(trimmed);
      setResult(nextResult);
      setHistory((prev) => {
        const deduped = prev.filter((item) => item.input !== nextResult.input);
        return [nextResult, ...deduped].slice(0, 4);
      });

      activeRequestId.current += 1;
      const reqId = activeRequestId.current;
      if (aiAvailable && settings.autoAiSecondOpinion) {
        void fetchAiSecondOpinion(nextResult, reqId);
      } else {
        setAiLoading(false);
      }
    },
    [aiAvailable, fetchAiSecondOpinion, settings.autoAiSecondOpinion, stopSpeech]
  );

  const handleSelectPreset = (preset: SamplePreset) => {
    setInput(preset.content);
    setActivePresetId(preset.id);
    setValidationError(null);
    setPasteNotice(null);
    if (settings.autoScanPresets) {
      runAnalysis(preset.content);
    }
  };

  const handleClear = () => {
    stopSpeech();
    activeRequestId.current += 1;
    setInput('');
    setActivePresetId(null);
    setValidationError(null);
    setPasteNotice(null);
    setResult(null);
    setAiLoading(false);
    setAiError(null);
    setCopied(false);
  };

  const handleToggleSpeak = () => {
    if (!speechSupported || !result) return;
    if (isSpeaking) {
      stopSpeech();
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(
      settings.easyRead ? result.easyReadAloudText : result.readAloudText
    );
    utterance.lang = 'en-IN';
    utterance.rate = settings.speechRate;
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    setIsSpeaking(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleCopyWarning = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.warningMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Fallback copy via temporary textarea for restricted iframes
      const ta = document.createElement('textarea');
      ta.value = result.warningMessage;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try {
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2600);
      } finally {
        document.body.removeChild(ta);
      }
    }
  };

  const easyRead = settings.easyRead;

  return (
    <div
      data-easy-read={easyRead ? 'true' : 'false'}
      className={`min-h-screen ${easyRead ? 'bg-white text-slate-950' : 'bg-slate-50 text-slate-900'}`}
    >
      <Header onOpenSettings={() => setSettingsOpen(true)} />

      <main id="scanner" className="max-w-[1200px] mx-auto px-4 sm:px-6 pt-7 sm:pt-8 pb-8">
        {/* Hero Intro + Easy Read Control */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-6">
          <div className="max-w-3xl">
            <p className="text-xs font-medium text-slate-600 mb-1.5">
              Stage 01 · The Approach · Free Scam Check
            </p>
            <h1
              className={`font-display font-bold tracking-tight text-slate-950 text-balance leading-[1.1] ${
                easyRead
                  ? 'text-3xl sm:text-5xl'
                  : 'text-[clamp(2rem,3.4vw,2.75rem)]'
              }`}
            >
              Pause before you tap a suspicious link.
            </h1>
            <p
              className={`mt-2.5 text-slate-600 leading-relaxed max-w-[68ch] ${
                easyRead ? 'text-xl text-slate-900' : 'text-[15px]'
              }`}
            >
              {easyRead
                ? 'Paste any WhatsApp message, SMS, email, or link below. We tell you in plain words if it looks fake — before you lose money.'
                : 'Check any SMS, WhatsApp forward, email, or URL in seconds. ApproachShield highlights fake lookalike domains and panic tricks before any money or data is lost.'}
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => updateSettings({ easyRead: !easyRead })}
              aria-pressed={easyRead}
              className={`inline-flex items-center gap-2.5 rounded-lg border font-medium transition-colors whitespace-nowrap shrink-0 min-h-[44px] px-4 py-2.5 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950 cursor-pointer ${
                easyRead
                  ? 'bg-slate-950 text-white border-slate-950'
                  : 'bg-white text-slate-900 border-slate-300 hover:bg-slate-100'
              }`}
            >
              <Eye className="w-4 h-4" aria-hidden="true" />
              <span>Easy Read Mode: {easyRead ? 'On' : 'Off'}</span>
            </button>
          </div>
        </div>

        {/* Main 2-Column Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-6 space-y-5">
            <ScannerPanel
              value={input}
              onChange={(val) => {
                setInput(val);
                setActivePresetId(null);
                if (validationError) setValidationError(null);
              }}
              onAnalyze={() => runAnalysis(input)}
              onSelectPreset={handleSelectPreset}
              onClear={handleClear}
              activePresetId={activePresetId}
              validationError={validationError}
              easyRead={easyRead}
              pasteNotice={pasteNotice}
              onPasteNotice={(msg) => setPasteNotice(msg)}
            />

            {history.length > 0 && (
              <section
                aria-label="Recent checks"
                className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5"
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <h2 className="font-display text-sm font-semibold text-slate-900">
                    Recent checks this session
                  </h2>
                  <button
                    type="button"
                    onClick={() => setHistory([])}
                    className="text-xs text-slate-500 hover:text-slate-900 underline underline-offset-2 cursor-pointer"
                  >
                    Clear list
                  </button>
                </div>
                <ul className="divide-y divide-slate-100">
                  {history.map((item) => {
                    const labelColor =
                      item.verdict === 'HIGH_RISK'
                        ? 'text-red-700'
                        : item.verdict === 'SUSPICIOUS'
                        ? 'text-amber-700'
                        : 'text-emerald-700';
                    return (
                      <li key={item.input} className="py-2 first:pt-1 last:pb-0">
                        <button
                          type="button"
                          onClick={() => {
                            stopSpeech();
                            setInput(item.input);
                            setResult(item);
                            setValidationError(null);
                          }}
                          className="w-full text-left flex items-center justify-between gap-3 py-1 rounded hover:bg-slate-50 transition-colors cursor-pointer"
                        >
                          <span className="text-sm text-slate-800 truncate">
                            {item.urls[0]?.registeredDomain || item.input.slice(0, 48)}
                          </span>
                          <span
                            className={`text-xs font-mono font-medium tabular-nums whitespace-nowrap shrink-0 ${labelColor}`}
                          >
                            {item.score}/100 · {item.verdictLabel}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}
          </div>

          <div className="lg:col-span-6">
            {result ? (
              <VerdictCard
                result={result}
                easyRead={easyRead}
                isSpeaking={isSpeaking}
                speechSupported={speechSupported}
                onToggleSpeak={handleToggleSpeak}
                copied={copied}
                onCopyWarning={handleCopyWarning}
                aiAvailable={aiAvailable}
                aiLoading={aiLoading}
                aiError={aiError}
                onRequestAi={() => {
                  activeRequestId.current += 1;
                  void fetchAiSecondOpinion(result, activeRequestId.current);
                }}
              />
            ) : (
              <EmptyGuide easyRead={easyRead} />
            )}
          </div>
        </div>

        <EducationAndHelp easyRead={easyRead} />
      </main>

      <SettingsModal
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={settings}
        onUpdate={updateSettings}
        aiAvailable={aiAvailable}
      />
    </div>
  );
}
