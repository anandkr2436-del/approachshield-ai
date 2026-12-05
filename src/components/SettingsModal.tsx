import { useEffect } from 'react';
import { X } from 'lucide-react';

export interface AppSettings {
  easyRead: boolean;
  speechRate: number;
  autoScanPresets: boolean;
  autoAiSecondOpinion: boolean;
}

interface SettingsModalProps {
  open: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdate: (next: Partial<AppSettings>) => void;
  aiAvailable: boolean;
}

const SPEED_OPTIONS = [
  { label: 'Slow', value: 0.8 },
  { label: 'Normal', value: 0.98 },
  { label: 'Crisp', value: 1.15 },
];

export function SettingsModal({
  open,
  onClose,
  settings,
  onUpdate,
  aiAvailable,
}: SettingsModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="settings-title"
        className="w-full max-w-md bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <h2 id="settings-title" className="font-display text-lg font-bold text-slate-950">
            Scanner Settings
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close settings"
            className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-slate-500 hover:text-slate-950 hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          {/* Easy Read */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <label
                htmlFor="setting-easy-read"
                className="font-medium text-sm text-slate-950 block"
              >
                Easy Read Mode
              </label>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                Larger text, higher contrast borders, and shorter plain-English advice.
              </p>
            </div>
            <input
              id="setting-easy-read"
              type="checkbox"
              checked={settings.easyRead}
              onChange={(e) => onUpdate({ easyRead: e.target.checked })}
              className="mt-1 h-5 w-5 accent-slate-950 rounded cursor-pointer shrink-0"
            />
          </div>

          {/* Auto-scan presets */}
          <div className="pt-4 border-t border-slate-200 flex items-start justify-between gap-4">
            <div>
              <label
                htmlFor="setting-auto-preset"
                className="font-medium text-sm text-slate-950 block"
              >
                Auto-check sample examples
              </label>
              <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                Show the verdict immediately when clicking one of the 5 sample presets.
              </p>
            </div>
            <input
              id="setting-auto-preset"
              type="checkbox"
              checked={settings.autoScanPresets}
              onChange={(e) => onUpdate({ autoScanPresets: e.target.checked })}
              className="mt-1 h-5 w-5 accent-slate-950 rounded cursor-pointer shrink-0"
            />
          </div>

          {/* Read Aloud Speed */}
          <div className="pt-4 border-t border-slate-200">
            <div className="font-medium text-sm text-slate-950 mb-2">
              Read Aloud voice speed
            </div>
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-slate-100 rounded-lg">
              {SPEED_OPTIONS.map((opt) => {
                const active = Math.abs(settings.speechRate - opt.value) < 0.05;
                return (
                  <button
                    key={opt.label}
                    type="button"
                    onClick={() => onUpdate({ speechRate: opt.value })}
                    className={`py-2 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                      active
                        ? 'bg-white text-slate-950 shadow-sm'
                        : 'text-slate-600 hover:text-slate-950'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Optional Server Gemini Second Opinion */}
          <div className="pt-4 border-t border-slate-200">
            <div className="flex items-start justify-between gap-4">
              <div>
                <label
                  htmlFor="setting-auto-ai"
                  className="font-medium text-sm text-slate-950 block"
                >
                  Auto-run AI Second Opinion
                </label>
                <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                  {aiAvailable
                    ? 'Uses the server-side Gemini model after every instant offline check for extra context.'
                    : 'Currently running in offline-ready mode. The built-in URL and text forensics engine runs automatically with zero setup.'}
                </p>
              </div>
              <input
                id="setting-auto-ai"
                type="checkbox"
                disabled={!aiAvailable}
                checked={aiAvailable && settings.autoAiSecondOpinion}
                onChange={(e) => onUpdate({ autoAiSecondOpinion: e.target.checked })}
                className="mt-1 h-5 w-5 accent-slate-950 rounded cursor-pointer disabled:opacity-40 shrink-0"
              />
            </div>
          </div>
        </div>

        <div className="px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 min-h-[40px] rounded-lg bg-slate-950 text-white text-sm font-medium hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
