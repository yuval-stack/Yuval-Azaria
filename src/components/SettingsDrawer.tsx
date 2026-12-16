import React, { useEffect, useState } from 'react';
import {
  Check,
  Globe,
  Monitor,
  Moon,
  ShieldAlert,
  Sun,
  Volume2,
  VolumeX,
  X,
  RotateCcw,
} from 'lucide-react';
import { Language, RingtoneId, ThemeMode } from '../types';
import { TranslationSchema } from '../i18n/translations';
import { alarmAudio, RINGTONE_IDS } from '../utils/alarmAudio';

interface SettingsDrawerProps {
  open: boolean;
  onClose: () => void;
  focusRingtoneSection?: boolean;
  language: Language;
  onLanguageChange: (lang: Language) => void;
  themeMode: ThemeMode;
  onThemeChange: (mode: ThemeMode) => void;
  ringtone: RingtoneId;
  onRingtoneChange: (id: RingtoneId) => void;
  strictPenaltyMode: boolean;
  onStrictPenaltyChange: (enabled: boolean) => void;
  t: TranslationSchema;
  isSessionActive: boolean;
  onCancelSession?: () => void;
}

export const SettingsDrawer: React.FC<SettingsDrawerProps> = ({
  open,
  onClose,
  focusRingtoneSection = false,
  language,
  onLanguageChange,
  themeMode,
  onThemeChange,
  ringtone,
  onRingtoneChange,
  strictPenaltyMode,
  onStrictPenaltyChange,
  t,
  isSessionActive,
  onCancelSession,
}) => {
  const [previewingId, setPreviewingId] = useState<RingtoneId | null>(null);

  useEffect(() => {
    if (!open) {
      alarmAudio.stop();
      setPreviewingId(null);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSelectRingtone = (id: RingtoneId) => {
    onRingtoneChange(id);
    if (previewingId === id) {
      alarmAudio.stop();
      setPreviewingId(null);
      return;
    }
    setPreviewingId(id);
    alarmAudio.preview(id, () => {
      setPreviewingId((current) => (current === id ? null : current));
    });
  };

  const handleStopPreview = () => {
    alarmAudio.stop();
    setPreviewingId(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/50 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t.settings.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-white text-[#0F1D36] shadow-2xl sm:max-w-lg sm:rounded-3xl dark:bg-[#131E34] dark:text-[#F1F5F9]">
        {/* Drag handle for mobile bottom sheet feel */}
        <div className="mx-auto mt-3 h-1.5 w-10 rounded-full bg-slate-300 sm:hidden dark:bg-slate-600" />

        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200/80 px-5 py-4 dark:border-slate-700/80">
          <h2 className="text-lg font-semibold tracking-tight">{t.settings.title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.settings.closeBtn}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
          {/* Language Switcher */}
          <section className={focusRingtoneSection ? 'order-2' : ''}>
            <div className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
              <Globe className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" />
              <span>{t.settings.languageSection}</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-100 p-1.5 dark:bg-[#0B1324]">
              {(
                [
                  { id: 'he', label: 'עברית' },
                  { id: 'ar', label: 'العربية' },
                  { id: 'en', label: 'English' },
                ] as { id: Language; label: string }[]
              ).map((item) => {
                const active = language === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onLanguageChange(item.id)}
                    className={`min-h-[44px] rounded-xl px-3 py-2 text-sm font-medium whitespace-nowrap transition-all ${
                      active
                        ? 'bg-white text-[#0F1D36] shadow-sm dark:bg-[#1E2E4E] dark:text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Theme Switcher */}
          <section>
            <div className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
              <Sun className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" />
              <span>{t.settings.themeSection}</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-100 p-1.5 dark:bg-[#0B1324]">
              {(
                [
                  { id: 'system', label: t.settings.themeSystem, Icon: Monitor },
                  { id: 'light', label: t.settings.themeLight, Icon: Sun },
                  { id: 'dark', label: t.settings.themeDark, Icon: Moon },
                ] as { id: ThemeMode; label: string; Icon: React.ComponentType<{ className?: string }> }[]
              ).map(({ id, label, Icon }) => {
                const active = themeMode === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onThemeChange(id)}
                    className={`flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl px-2.5 py-2 text-sm font-medium whitespace-nowrap transition-all ${
                      active
                        ? 'bg-white text-[#0F1D36] shadow-sm dark:bg-[#1E2E4E] dark:text-white'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Strict Mode Penalty Toggle (+5 min on leave) */}
          <section>
            <div className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
              <ShieldAlert className="h-4 w-4 text-red-600 dark:text-red-400" />
              <span>{t.settings.strictModeSection}</span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={strictPenaltyMode}
              onClick={() => onStrictPenaltyChange(!strictPenaltyMode)}
              className={`flex min-h-[64px] w-full items-center justify-between gap-4 rounded-2xl border p-4 text-start transition-colors ${
                strictPenaltyMode
                  ? 'border-red-300 bg-red-50/75 dark:border-red-900/70 dark:bg-red-950/30'
                  : 'border-slate-200 bg-slate-50/70 hover:bg-slate-100/80 dark:border-slate-700/80 dark:bg-[#0B1324] dark:hover:bg-slate-800/60'
              }`}
            >
              <div className="min-w-0 flex-1 space-y-1">
                <div className="text-sm font-semibold text-[#0F1D36] dark:text-white">
                  {t.settings.strictModeTitle}
                </div>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {t.settings.strictModeDesc}
                </p>
              </div>
              <span
                aria-hidden="true"
                className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${
                  strictPenaltyMode
                    ? 'bg-red-600 dark:bg-red-500'
                    : 'bg-slate-300 dark:bg-slate-700'
                }`}
              >
                <span
                  className={`inline-block h-5 w-5 rounded-full bg-white shadow-sm transition-transform ${
                    strictPenaltyMode
                      ? t.dir === 'rtl'
                        ? '-translate-x-6'
                        : 'translate-x-6'
                      : t.dir === 'rtl'
                        ? '-translate-x-1'
                        : 'translate-x-1'
                  }`}
                />
              </span>
            </button>
          </section>

          {/* iPhone Clock-Style Alarm Ringtone Picker */}
          <section>
            <div className="mb-1 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-200">
                <Volume2 className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" />
                <span>{t.settings.ringtoneSection}</span>
              </div>
              {previewingId && (
                <button
                  type="button"
                  onClick={handleStopPreview}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-medium text-[#2563EB] hover:bg-blue-50 dark:text-[#60A5FA] dark:hover:bg-blue-950/50"
                >
                  <VolumeX className="h-3.5 w-3.5" />
                  <span>{t.settings.stopPreview}</span>
                </button>
              )}
            </div>
            <p className="mb-3 text-xs text-slate-500 dark:text-slate-400">
              {t.settings.ringtoneHint}
            </p>

            {/* iOS Clock Grouped List */}
            <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-slate-50/70 divide-y divide-slate-200/80 dark:border-slate-700/80 dark:bg-[#0E172A] dark:divide-slate-800">
              {RINGTONE_IDS.map((id) => {
                const selected = ringtone === id;
                const playing = previewingId === id;
                const info = t.ringtones[id];

                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => handleSelectRingtone(id)}
                    className={`flex min-h-[56px] w-full items-center justify-between gap-3 px-4 py-3 text-start transition-colors ${
                      selected
                        ? 'bg-blue-50/80 dark:bg-blue-950/35'
                        : 'hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full ${
                          selected
                            ? 'text-[#2563EB] dark:text-[#60A5FA]'
                            : 'text-transparent'
                        }`}
                      >
                        <Check className="h-4.5 w-4.5 stroke-[2.5]" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#0F1D36] dark:text-white truncate">
                          {info.name}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                          {info.desc}
                        </div>
                      </div>
                    </div>

                    <div className="shrink-0">
                      {playing ? (
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#15805E] dark:text-[#34D399]">
                          <Volume2 className="h-4 w-4" />
                          <span>{t.settings.playingLabel}</span>
                        </span>
                      ) : (
                        <Volume2 className="h-4 w-4 text-slate-400 dark:text-slate-500" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Prototype Reset Shortcut when Active */}
          {isSessionActive && onCancelSession && (
            <section className="border-t border-slate-200/80 pt-4 dark:border-slate-700/80">
              <button
                type="button"
                onClick={() => {
                  onCancelSession();
                  onClose();
                }}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
                <span>{t.settings.endActiveSession}</span>
              </button>
              <p className="mt-1.5 text-center text-xs text-slate-500 dark:text-slate-400">
                {t.settings.endActiveConfirm}
              </p>
            </section>
          )}
        </div>

        {/* Footer CTA */}
        <div className="border-t border-slate-200/80 px-5 py-3.5 dark:border-slate-700/80">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[48px] w-full rounded-xl bg-[#0F1D36] px-4 py-2.5 text-sm font-semibold text-white transition-transform active:scale-[0.98] hover:bg-[#1A2D4F] dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]"
          >
            {t.settings.closeBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
