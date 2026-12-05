import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Loader2,
  ShieldAlert,
  Sparkles,
  Square,
  Volume2,
} from 'lucide-react';
import type { AnalysisResult } from '../utils/scamAnalyzer';

interface VerdictCardProps {
  result: AnalysisResult;
  easyRead: boolean;
  isSpeaking: boolean;
  speechSupported: boolean;
  onToggleSpeak: () => void;
  copied: boolean;
  onCopyWarning: () => void;
  aiAvailable: boolean;
  aiLoading: boolean;
  aiError: string | null;
  onRequestAi: () => void;
}

export function VerdictCard({
  result,
  easyRead,
  isSpeaking,
  speechSupported,
  onToggleSpeak,
  copied,
  onCopyWarning,
  aiAvailable,
  aiLoading,
  aiError,
  onRequestAi,
}: VerdictCardProps) {
  const [showAllReasons, setShowAllReasons] = useState(false);

  useEffect(() => {
    setShowAllReasons(false);
  }, [result.input, easyRead]);

  const maxVisible = easyRead ? 3 : 4;
  const hiddenCount = Math.max(0, result.reasons.length - maxVisible);
  const visibleReasons = showAllReasons
    ? result.reasons
    : result.reasons.slice(0, maxVisible);

  const theme =
    result.verdict === 'HIGH_RISK'
      ? {
          headerBg: 'bg-red-50 border-b border-red-200',
          badgeBg: 'bg-red-700 text-white',
          scoreText: 'text-red-800',
          barFill: 'bg-red-700',
          barTrack: 'bg-red-200',
          icon: ShieldAlert,
          riskLabel: 'High risk',
        }
      : result.verdict === 'SUSPICIOUS'
      ? {
          headerBg: 'bg-amber-50 border-b border-amber-200',
          badgeBg: 'bg-amber-700 text-white',
          scoreText: 'text-amber-900',
          barFill: 'bg-amber-600',
          barTrack: 'bg-amber-200',
          icon: AlertTriangle,
          riskLabel: 'Caution advised',
        }
      : {
          headerBg: 'bg-emerald-50 border-b border-emerald-200',
          badgeBg: 'bg-emerald-700 text-white',
          scoreText: 'text-emerald-900',
          barFill: 'bg-emerald-600',
          barTrack: 'bg-emerald-200',
          icon: CheckCircle2,
          riskLabel: 'Low risk',
        };

  const VerdictIcon = theme.icon;

  return (
    <article
      aria-live="polite"
      aria-label={`Safety verdict: ${result.verdictLabel}`}
      data-testid="verdict-card"
      data-verdict={result.verdict}
      className={`bg-white rounded-xl border overflow-hidden ${
        easyRead ? 'border-slate-900 border-2' : 'border-slate-200'
      }`}
    >
      {/* Prominent Verdict Header */}
      <div className={`${theme.headerBg} ${easyRead ? 'p-6 sm:p-7' : 'p-5 sm:p-6'}`}>
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1">
            <div
              className={`inline-flex items-center gap-2 rounded-md font-display font-bold tracking-wide ${
                theme.badgeBg
              } ${easyRead ? 'px-3.5 py-2 text-base' : 'px-3 py-1.5 text-xs'}`}
            >
              <VerdictIcon className={easyRead ? 'w-5 h-5' : 'w-4 h-4'} aria-hidden="true" />
              <span>{result.verdictLabel}</span>
            </div>

            <div
              className={`mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-slate-700 ${
                easyRead ? 'text-base font-medium' : 'text-xs'
              }`}
            >
              <span className="font-semibold text-slate-900">{result.category}</span>
              <span aria-hidden="true">·</span>
              <span>
                {result.urls.length === 0
                  ? 'Text check'
                  : result.urls.length === 1
                  ? '1 link inspected'
                  : `${result.urls.length} links inspected`}
              </span>
              <span aria-hidden="true">·</span>
              <span>{result.aiInsight ? 'Instant + AI check' : 'Instant check'}</span>
            </div>
          </div>

          <div className="text-right shrink-0">
            <div
              className={`font-mono font-semibold tabular-nums leading-none ${theme.scoreText} ${
                easyRead ? 'text-4xl' : 'text-3xl'
              }`}
            >
              {result.score}
              <span className="text-sm font-normal text-slate-600">/100</span>
            </div>
            <div className="mt-1 text-xs text-slate-600">Risk score</div>
          </div>
        </div>

        {/* Simple Risk Bar */}
        <div
          className={`mt-4 h-2 w-full rounded-full overflow-hidden ${theme.barTrack}`}
          role="progressbar"
          aria-valuenow={result.score}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label={`Risk score ${result.score} out of 100`}
        >
          <div
            className={`h-full rounded-full transition-all duration-300 ${theme.barFill}`}
            style={{ width: `${Math.max(4, result.score)}%` }}
          />
        </div>

        <p
          className={`mt-4 text-slate-950 font-medium leading-relaxed ${
            easyRead ? 'text-xl' : 'text-[15px]'
          }`}
        >
          {easyRead ? result.easySummary : result.summary}
        </p>

        {/* Action Toolbar: Read Aloud + Copy Warning */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {speechSupported && (
            <button
              type="button"
              onClick={onToggleSpeak}
              aria-pressed={isSpeaking}
              className={`inline-flex items-center gap-1.5 rounded-lg border font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 cursor-pointer ${
                isSpeaking
                  ? 'bg-slate-950 text-white border-slate-950'
                  : 'bg-white text-slate-900 border-slate-300 hover:bg-slate-100'
              } ${easyRead ? 'px-4 py-2.5 text-base min-h-[48px]' : 'px-3 py-2 text-[13px] min-h-[40px]'}`}
            >
              {isSpeaking ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" aria-hidden="true" />
                  <span>Stop Reading</span>
                </>
              ) : (
                <>
                  <Volume2 className="w-4 h-4" aria-hidden="true" />
                  <span>Read Aloud</span>
                </>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onCopyWarning}
            className={`inline-flex items-center gap-1.5 rounded-lg bg-white text-slate-900 border border-slate-300 font-medium hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 cursor-pointer ${
              easyRead ? 'px-4 py-2.5 text-base min-h-[48px]' : 'px-3 py-2 text-[13px] min-h-[40px]'
            }`}
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                <span>Warning Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-slate-600" aria-hidden="true" />
                <span>Copy Warning Summary</span>
              </>
            )}
          </button>

          {aiAvailable && !result.aiInsight && (
            <button
              type="button"
              onClick={onRequestAi}
              disabled={aiLoading}
              className={`inline-flex items-center gap-1.5 rounded-lg bg-white text-slate-800 border border-slate-300 font-medium hover:bg-slate-100 disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 cursor-pointer ${
                easyRead ? 'px-4 py-2.5 text-base min-h-[48px]' : 'px-3 py-2 text-[13px] min-h-[40px]'
              }`}
            >
              {aiLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                  <span>Checking AI...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-slate-600" aria-hidden="true" />
                  <span>AI Second Opinion</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Verdict Body */}
      <div className={`${easyRead ? 'p-6 sm:p-7 space-y-7' : 'p-5 sm:p-6 space-y-6'}`}>
        {/* Optional AI Second Opinion Block */}
        {aiLoading && !result.aiInsight && (
          <div className="pb-5 border-b border-slate-200 flex items-center gap-3 text-sm text-slate-600">
            <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
            <span>Getting an optional Gemini AI second opinion...</span>
          </div>
        )}

        {aiError && !result.aiInsight && (
          <div className="pb-5 border-b border-slate-200 text-sm text-slate-600">
            {aiError}
          </div>
        )}

        {result.aiInsight && (
          <section
            aria-label="AI second opinion"
            className="pb-5 border-b border-slate-200"
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <h3
                className={`font-display font-semibold text-slate-950 ${
                  easyRead ? 'text-xl' : 'text-sm'
                }`}
              >
                AI Second Opinion
              </h3>
              <span className="text-xs text-slate-500">Gemini contextual review</span>
            </div>
            <p
              className={`text-slate-800 leading-relaxed ${
                easyRead ? 'text-lg' : 'text-sm'
              }`}
            >
              {easyRead ? result.aiInsight.easyExplanation : result.aiInsight.explanation}
            </p>
            {result.aiInsight.watchOutFor && (
              <p
                className={`mt-2 text-slate-600 leading-relaxed ${
                  easyRead ? 'text-base' : 'text-xs'
                }`}
              >
                <span className="font-semibold text-slate-800">Watch out for: </span>
                {result.aiInsight.watchOutFor}
              </p>
            )}
          </section>
        )}

        {/* Why It Looks Risky / Findings */}
        <section aria-labelledby="findings-heading">
          <h3
            id="findings-heading"
            className={`font-display font-bold text-slate-950 mb-3 ${
              easyRead ? 'text-xl' : 'text-base'
            }`}
          >
            {result.verdict === 'LIKELY_SAFE' ? 'What We Checked' : 'Why It Looks Risky'}
          </h3>
          <ul className={easyRead ? 'space-y-4' : 'space-y-3'}>
            {visibleReasons.map((reason) => {
              const markerColor =
                reason.severity === 'high'
                  ? 'text-red-700'
                  : reason.severity === 'medium'
                  ? 'text-amber-700'
                  : 'text-emerald-700';
              const severityText =
                reason.severity === 'high'
                  ? 'Major red flag'
                  : reason.severity === 'medium'
                  ? 'Caution'
                  : 'Verified note';

              return (
                <li
                  key={reason.id}
                  className="pb-3 border-b border-slate-100 last:border-b-0 last:pb-0"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <p
                      className={`font-semibold text-slate-950 leading-snug ${
                        easyRead ? 'text-lg' : 'text-sm'
                      }`}
                    >
                      {easyRead ? reason.easyDetail : reason.title}
                    </p>
                    <span
                      className={`text-xs font-medium whitespace-nowrap shrink-0 ${markerColor}`}
                    >
                      {severityText}
                    </span>
                  </div>
                  {!easyRead && (
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      {reason.detail}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
          {hiddenCount > 0 && (
            <button
              type="button"
              onClick={() => setShowAllReasons((prev) => !prev)}
              aria-expanded={showAllReasons}
              className="mt-3 text-xs font-semibold text-slate-700 hover:text-slate-950 underline underline-offset-4 cursor-pointer"
            >
              {showAllReasons
                ? 'Show fewer findings'
                : `Show ${hiddenCount} more ${hiddenCount === 1 ? 'finding' : 'findings'}`}
            </button>
          )}
        </section>

        {/* Real Domain Anatomy */}
        {result.urls.length > 0 && (
          <section
            aria-labelledby="domain-heading"
            className="pt-5 border-t border-slate-200"
          >
            <h3
              id="domain-heading"
              className={`font-display font-bold text-slate-950 mb-2.5 ${
                easyRead ? 'text-xl' : 'text-sm'
              }`}
            >
              {easyRead ? 'Who Really Owns This Link' : 'Real Website Owner Breakdown'}
            </h3>
            <div className="space-y-2.5">
              {result.urls.map((u) => (
                <div
                  key={u.raw}
                  className="rounded-lg bg-slate-50 border border-slate-200 px-3.5 py-3"
                >
                  <div
                    className={`font-mono break-all leading-relaxed ${
                      easyRead ? 'text-base' : 'text-xs'
                    }`}
                  >
                    <span className="text-slate-400">{u.protocol}://</span>
                    {u.subdomain && (
                      <span className="text-slate-500">{u.subdomain}.</span>
                    )}
                    <span
                      className={`font-semibold underline underline-offset-2 ${
                        u.isOfficial ? 'text-emerald-800' : 'text-red-800'
                      }`}
                    >
                      {u.registeredDomain}
                    </span>
                    {u.path && <span className="text-slate-400">{u.path}</span>}
                  </div>
                  <div
                    className={`mt-1.5 text-slate-600 flex flex-wrap items-center gap-x-2 gap-y-0.5 ${
                      easyRead ? 'text-base' : 'text-xs'
                    }`}
                  >
                    <span>
                      Real owner:{' '}
                      <strong className="font-mono text-slate-900">
                        {u.registeredDomain}
                      </strong>
                    </span>
                    {u.officialBrand && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-emerald-800 font-medium">
                          {u.officialBrand}
                        </span>
                      </>
                    )}
                    {u.impersonatedBrand && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-red-700 font-medium">
                          Not official {u.impersonatedBrand}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* What To Do Next */}
        <section
          aria-labelledby="steps-heading"
          className="pt-5 border-t border-slate-200"
        >
          <h3
            id="steps-heading"
            className={`font-display font-bold text-slate-950 mb-3 ${
              easyRead ? 'text-xl' : 'text-base'
            }`}
          >
            What To Do Next
          </h3>
          <ol className={easyRead ? 'space-y-3.5' : 'space-y-2.5'}>
            {result.nextSteps.map((step, index) => (
              <li key={index} className="flex items-start gap-3">
                <span
                  className={`font-mono font-semibold text-slate-500 tabular-nums shrink-0 ${
                    easyRead ? 'text-lg pt-0.5' : 'text-sm pt-0.5'
                  }`}
                >
                  {index + 1}.
                </span>
                <p
                  className={`text-slate-900 leading-relaxed ${
                    easyRead ? 'text-lg font-medium' : 'text-sm'
                  }`}
                >
                  {easyRead ? step.easyText : step.text}
                </p>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </article>
  );
}
