import React from 'react';
import { BellRing, CheckCircle2, RotateCcw, Unlock, VolumeX } from 'lucide-react';
import { CompletionSummary, LockedAppId, RingtoneId } from '../types';
import { formatHMS, TranslationSchema } from '../i18n/translations';
import { LockedAppIcon } from './AppIcons';

interface AlarmRingingViewProps {
  ringtone: RingtoneId;
  t: TranslationSchema;
  onStopAlarm: () => void;
}

export const AlarmRingingView: React.FC<AlarmRingingViewProps> = ({
  ringtone,
  t,
  onStopAlarm,
}) => {
  return (
    <div className="mx-auto flex min-h-[75dvh] w-full max-w-xl items-center justify-center px-4 py-10">
      <div className="w-full rounded-3xl border border-slate-200/90 bg-white p-7 text-center shadow-lg sm:p-10 dark:border-slate-800 dark:bg-[#131E34]">
        {/* Animated acoustic alarm beacon */}
        <div className="relative mx-auto mb-6 flex h-28 w-28 items-center justify-center">
          <span
            aria-hidden="true"
            className="animate-alarm-ring absolute inset-0 rounded-full bg-[#2563EB]/25 dark:bg-[#60A5FA]/25"
          />
          <span
            aria-hidden="true"
            className="animate-alarm-ring absolute inset-3 rounded-full bg-[#2563EB]/30 dark:bg-[#60A5FA]/30"
          />
          <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-[#0F1D36] text-white shadow-md dark:bg-[#2563EB]">
            <BellRing className="h-9 w-9" />
          </div>
        </div>

        <div
          dir="ltr"
          className="font-mono-tabular text-5xl font-bold tracking-tight text-[#0F1D36] dark:text-white"
        >
          00:00:00
        </div>

        <h1 className="mt-3 text-2xl font-bold text-[#0F1D36] dark:text-white">
          {t.completion.alarmTitle}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {t.completion.alarmSubtitle}
        </p>

        <div className="mt-4 text-xs font-medium text-slate-500 dark:text-slate-400">
          <span>{t.completion.ringtoneLabel}: </span>
          <span className="font-semibold text-[#2563EB] dark:text-[#60A5FA]">
            {t.ringtones[ringtone].name}
          </span>
        </div>

        <button
          type="button"
          onClick={onStopAlarm}
          className="mt-7 flex min-h-[58px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[#15805E] px-6 py-4 text-base font-bold text-white shadow-md shadow-emerald-900/15 transition-all hover:bg-[#116B4E] active:scale-[0.98] dark:bg-[#10B981] dark:text-[#06281E] dark:hover:bg-[#34D399]"
        >
          <VolumeX className="h-5 w-5 shrink-0" />
          <span>{t.completion.stopRingtoneCta}</span>
        </button>
      </div>
    </div>
  );
};

interface UnlockedSummaryViewProps {
  summary: CompletionSummary;
  t: TranslationSchema;
  onStartNewSession: () => void;
}

const ALL_UNLOCKED_APPS: LockedAppId[] = [
  'tiktok',
  'instagram',
  'youtube',
  'brawlstars',
  'roblox',
  'snapchat',
  'discord',
  'x',
];

export const UnlockedSummaryView: React.FC<UnlockedSummaryViewProps> = ({
  summary,
  t,
  onStartNewSession,
}) => {
  return (
    <div className="mx-auto w-full max-w-4xl px-4 py-6 pb-12 sm:px-6 sm:py-10">
      <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-[#131E34]">
        {/* Rewarding Completion Header */}
        <div className="flex flex-col items-center text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-[#15805E] dark:bg-emerald-950/60 dark:text-[#34D399]">
            <CheckCircle2 className="h-9 w-9" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F1D36] sm:text-3xl dark:text-white">
            {t.completion.unlockedTitle}
          </h1>
          <p className="mt-2 max-w-lg text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
            {summary.unlockReason === 'photo'
              ? t.completion.unlockedByPhoto
              : t.completion.unlockedByTimer}
          </p>
          {summary.verifiedNote && (
            <p className="mt-2 max-w-lg text-xs font-medium text-[#15805E] dark:text-[#34D399]">
              {summary.verifiedNote}
            </p>
          )}
        </div>

        {/* Clean 3-Metric Summary Row */}
        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 text-center dark:border-slate-800 dark:bg-[#0B1324]">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.completion.statStudyTime}
            </div>
            <div
              dir="ltr"
              className="font-mono-tabular mt-1.5 text-2xl font-bold text-[#0F1D36] dark:text-white"
            >
              {formatHMS(summary.actualStudySeconds)}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 text-center dark:border-slate-800 dark:bg-[#0B1324]">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.completion.statExercises}
            </div>
            <div
              dir="ltr"
              className="font-mono-tabular mt-1.5 text-2xl font-bold text-[#15805E] dark:text-[#34D399]"
            >
              {summary.exercisesCompleted} / {summary.exerciseGoal}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-4 text-center dark:border-slate-800 dark:bg-[#0B1324]">
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.completion.statUnlockMethod}
            </div>
            <div className="mt-2 text-base font-bold text-[#2563EB] dark:text-[#60A5FA]">
              {summary.unlockReason === 'photo'
                ? t.completion.methodPhoto
                : t.completion.methodTimer}
            </div>
          </div>
        </div>

        {/* Unlocked Apps Confirmation Grid */}
        <div className="mt-7 border-t border-slate-100 pt-6 dark:border-slate-800">
          <div className="mb-4 flex items-center justify-between gap-2">
            <div>
              <h2 className="flex items-center gap-2 text-base font-semibold text-[#0F1D36] dark:text-white">
                <Unlock className="h-4.5 w-4.5 text-[#15805E] dark:text-[#34D399]" />
                <span>{t.completion.allAppsOpenTitle}</span>
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {t.completion.allAppsOpenDesc}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
            {ALL_UNLOCKED_APPS.map((id) => (
              <div key={id} className="flex flex-col items-center gap-1.5">
                <LockedAppIcon id={id} unlocked={true} />
                <span className="max-w-full truncate text-[11px] font-medium text-slate-600 dark:text-slate-300">
                  {t.lockedApps[id]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Start New Session CTA */}
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={onStartNewSession}
            className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[#0F1D36] px-8 py-3.5 text-base font-semibold text-white shadow-md shadow-slate-900/10 transition-all hover:bg-[#1B2F52] active:scale-[0.98] sm:w-auto dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]"
          >
            <RotateCcw className="h-5 w-5 shrink-0" />
            <span>{t.completion.startNewSessionCta}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
