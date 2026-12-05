import { ClipboardPaste, RotateCcw, SearchCheck } from 'lucide-react';
import { SAMPLE_PRESETS, type SamplePreset } from '../data/presets';

interface ScannerPanelProps {
  value: string;
  onChange: (value: string) => void;
  onAnalyze: () => void;
  onSelectPreset: (preset: SamplePreset) => void;
  onClear: () => void;
  activePresetId: string | null;
  validationError: string | null;
  easyRead: boolean;
  onPasteNotice?: (msg: string) => void;
  pasteNotice: string | null;
}

export function ScannerPanel({
  value,
  onChange,
  onAnalyze,
  onSelectPreset,
  onClear,
  activePresetId,
  validationError,
  easyRead,
  onPasteNotice,
  pasteNotice,
}: ScannerPanelProps) {
  const handlePaste = async () => {
    try {
      const clip = await navigator.clipboard.readText();
      if (clip.trim()) {
        onChange(clip);
        onPasteNotice?.('Pasted from clipboard.');
      } else {
        onPasteNotice?.('Your clipboard is empty.');
      }
    } catch {
      onPasteNotice?.('Clipboard access blocked. Long-press or press Ctrl+V / Cmd+V inside the box.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAnalyze();
  };

  return (
    <section
      aria-labelledby="scanner-heading"
      className={`bg-white rounded-xl border ${
        easyRead ? 'border-slate-900 border-2 p-6 sm:p-7' : 'border-slate-200 p-5 sm:p-6'
      }`}
    >
      <form onSubmit={handleSubmit} noValidate>
        <div className="flex items-baseline justify-between gap-4 mb-3">
          <label
            id="scanner-heading"
            htmlFor="scam-input"
            className={`font-display font-semibold text-slate-950 ${
              easyRead ? 'text-xl' : 'text-base'
            }`}
          >
            {easyRead
              ? 'Step 1: Paste the message or link here'
              : 'Paste a link or full message'}
          </label>
          <span className="text-xs text-slate-500 tabular-nums whitespace-nowrap shrink-0">
            {value.length} / 4000
          </span>
        </div>

        <textarea
          id="scam-input"
          name="scam-input"
          rows={easyRead ? 6 : 5}
          maxLength={4000}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={
            easyRead
              ? 'Paste the WhatsApp message, SMS, email, or web link here. Do not click it first.'
              : 'Example: "Dear SBI customer, your KYC has expired. Update within 2 hours: http://sbi-kyc-update24.xyz"'
          }
          aria-invalid={Boolean(validationError)}
          aria-describedby={validationError ? 'scanner-error' : 'scanner-hint'}
          className={`w-full rounded-lg border bg-slate-50 text-slate-950 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-slate-900 transition-colors resize-y ${
            validationError ? 'border-red-600 ring-1 ring-red-600' : 'border-slate-300'
          } ${easyRead ? 'p-4 text-lg leading-relaxed' : 'p-3.5 text-[15px] leading-relaxed'}`}
        />

        {validationError ? (
          <p
            id="scanner-error"
            role="alert"
            className={`mt-2 font-medium text-red-700 ${easyRead ? 'text-base' : 'text-sm'}`}
          >
            {validationError}
          </p>
        ) : (
          <p
            id="scanner-hint"
            className={`mt-2 text-slate-600 ${easyRead ? 'text-base' : 'text-xs'}`}
          >
            {pasteNotice
              ? pasteNotice
              : easyRead
              ? 'Safe to paste: we never open the link.'
              : 'Checked privately on your device first. Pasting here never opens the link.'}
          </p>
        )}

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="submit"
            className={`inline-flex items-center justify-center gap-2 rounded-lg bg-slate-950 text-white font-semibold hover:bg-slate-800 active:scale-[0.99] transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-950 cursor-pointer ${
              easyRead ? 'px-6 py-3.5 text-lg min-h-[52px]' : 'px-5 py-2.5 text-sm min-h-[44px]'
            }`}
          >
            <SearchCheck className={easyRead ? 'w-5 h-5' : 'w-4 h-4'} aria-hidden="true" />
            <span>{easyRead ? 'Check If Safe' : 'Check Safety'}</span>
          </button>

          <button
            type="button"
            onClick={handlePaste}
            className={`inline-flex items-center justify-center gap-2 rounded-lg bg-white text-slate-800 border border-slate-300 font-medium hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 cursor-pointer ${
              easyRead ? 'px-4 py-3.5 text-base min-h-[52px]' : 'px-4 py-2.5 text-sm min-h-[44px]'
            }`}
          >
            <ClipboardPaste className="w-4 h-4 text-slate-600" aria-hidden="true" />
            <span>Paste</span>
          </button>

          {value.length > 0 && (
            <button
              type="button"
              onClick={onClear}
              className={`inline-flex items-center justify-center gap-1.5 rounded-lg text-slate-600 font-medium hover:text-slate-950 hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 cursor-pointer ${
                easyRead ? 'px-4 py-3.5 text-base min-h-[52px]' : 'px-3 py-2.5 text-sm min-h-[44px]'
              }`}
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </form>

      <div className="mt-6 pt-5 border-t border-slate-200">
        <div className="flex items-baseline justify-between gap-2 mb-3">
          <h2
            className={`font-display font-semibold text-slate-900 ${
              easyRead ? 'text-lg' : 'text-sm'
            }`}
          >
            {easyRead ? 'Or try a sample message:' : 'Try a realistic example'}
          </h2>
          <span className="text-xs text-slate-500">One-click test</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {SAMPLE_PRESETS.map((preset, index) => {
            const isActive = activePresetId === preset.id;
            const isSafe = preset.tag === 'Safe Example';
            const isFullWidth =
              SAMPLE_PRESETS.length % 2 === 1 && index === SAMPLE_PRESETS.length - 1;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onSelectPreset(preset)}
                className={`text-left rounded-lg border px-3.5 py-2.5 min-h-[44px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 cursor-pointer ${
                  isFullWidth
                    ? 'sm:col-span-2 sm:flex sm:items-center sm:justify-between sm:gap-4'
                    : ''
                } ${
                  isActive
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-slate-50 text-slate-900 border-slate-200 hover:bg-slate-100 hover:border-slate-300'
                }`}
              >
                <div
                  className={`font-medium leading-snug ${
                    easyRead ? 'text-base' : 'text-sm'
                  }`}
                >
                  {preset.label}
                </div>
                <div
                  className={`${isFullWidth ? 'mt-0.5 sm:mt-0' : 'mt-0.5'} text-xs flex items-center gap-1.5 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-slate-300'
                      : isSafe
                      ? 'text-emerald-700 font-medium'
                      : 'text-slate-500'
                  }`}
                >
                  <span>{preset.channel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{preset.tag}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
