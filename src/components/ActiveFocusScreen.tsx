import React from 'react';
import {
  AlertTriangle,
  Bell,
  Camera,
  CheckCircle2,
  Lock,
  Maximize2,
  Minus,
  Plus,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react';
import { AllowedAppId, LockedAppId, RingtoneId, SessionConfig } from '../types';
import { formatHMS, TranslationSchema } from '../i18n/translations';
import { AllowedAppIcon, LockedAppIcon } from './AppIcons';

interface ActiveFocusScreenProps {
  t: TranslationSchema;
  config: SessionConfig;
  remainingSeconds: number;
  ringtone: RingtoneId;
  selfCompleted: number;
  distractionCount: number;
  focusBrokenBannerVisible: boolean;
  lastPenaltyAdded: boolean;
  penaltyMinutesAdded: number;
  strictPenaltyMode: boolean;
  isFullscreen: boolean;
  onSelfCompletedChange: (next: number) => void;
  onOpenPhotoVerify: () => void;
  onTapLockedApp: (id: LockedAppId) => void;
  onTapAllowedApp: (id: AllowedAppId) => void;
  onDismissFocusBanner: () => void;
  onEnterFullscreen: () => void;
  onTestLeaveAlert: () => void;
}

const LOCKED_APP_IDS: LockedAppId[] = [
  'tiktok',
  'instagram',
  'youtube',
  'brawlstars',
  'roblox',
  'snapchat',
  'discord',
  'x',
];

const ALLOWED_APP_IDS: AllowedAppId[] = [
  'phone',
  'whatsapp',
  'calculator',
  'clock',
  'ai_tools',
];

export const ActiveFocusScreen: React.FC<ActiveFocusScreenProps> = ({
  t,
  config,
  remainingSeconds,
  ringtone,
  selfCompleted,
  distractionCount,
  focusBrokenBannerVisible,
  lastPenaltyAdded,
  penaltyMinutesAdded,
  strictPenaltyMode,
  isFullscreen,
  onSelfCompletedChange,
  onOpenPhotoVerify,
  onTapLockedApp,
  onTapAllowedApp,
  onDismissFocusBanner,
  onEnterFullscreen,
  onTestLeaveAlert,
}) => {
  const elapsedSeconds = Math.max(0, config.totalSeconds - remainingSeconds);
  const timeProgress =
    config.totalSeconds > 0 ? Math.min(1, elapsedSeconds / config.totalSeconds) : 0;

  // SVG countdown ring math
  const radius = 92;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - timeProgress);

  const exercisesLeftForHalf = Math.max(0, config.requiredExercises - selfCompleted);
  const exerciseRatio =
    config.exerciseGoal > 0 ? Math.min(100, Math.round((selfCompleted / config.exerciseGoal) * 100)) : 0;
  const milestoneMarkerPct =
    config.exerciseGoal > 0
      ? Math.min(100, Math.round((config.requiredExercises / config.exerciseGoal) * 100))
      : 50;
  const reachedMilestone = selfCompleted >= config.requiredExercises;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-5 pb-12 sm:px-6 sm:py-7">
      {/* Strict Warning Banner when User Leaves Tab / Minimizes */}
      {focusBrokenBannerVisible && (
        <div
          role="alert"
          className="mb-5 rounded-3xl border border-red-300 bg-red-50 p-4 shadow-md sm:p-5 dark:border-red-800/90 dark:bg-red-950/60"
        >
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-red-600 text-white">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <div className="space-y-1">
                <h2 className="text-sm font-bold text-red-950 sm:text-base dark:text-red-100">
                  {t.strictLock.warningTitle}
                </h2>
                <p className="text-xs leading-relaxed text-red-900/90 dark:text-red-200/90">
                  {t.strictLock.warningBody}
                </p>
                {lastPenaltyAdded && (
                  <p className="text-xs font-bold text-red-700 dark:text-red-300">
                    {t.strictLock.penaltyApplied}
                  </p>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={onDismissFocusBanner}
              className="min-h-[44px] shrink-0 rounded-xl bg-red-600 px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-red-700 whitespace-nowrap"
            >
              {t.strictLock.resumeFocusBtn}
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left/Start Column: Countdown Timer + Exercise Tracker + Early Unlock CTA */}
        <div className="space-y-5 lg:col-span-5">
          {/* Countdown Ring Card */}
          <section className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-[#131E34]">
            <div className="mb-3 flex items-center justify-between gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              <span className="font-semibold text-[#0F1D36] dark:text-white">
                {t.focus.activeTitle}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Bell className="h-3.5 w-3.5 text-[#2563EB] dark:text-[#60A5FA]" />
                <span>{t.ringtones[ringtone].name}</span>
              </span>
            </div>

            {/* Circular Progress Ring + Live HH:MM:SS */}
            <div className="relative mx-auto my-3 flex h-56 w-56 items-center justify-center sm:h-60 sm:w-60">
              <svg className="h-full w-full -rotate-90" viewBox="0 0 210 210" aria-hidden="true">
                <circle
                  cx="105"
                  cy="105"
                  r={radius}
                  fill="none"
                  strokeWidth="10"
                  className="stroke-slate-100 dark:stroke-slate-800"
                />
                <circle
                  cx="105"
                  cy="105"
                  r={radius}
                  fill="none"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                  className="stroke-[#2563EB] transition-[stroke-dashoffset] duration-700 ease-out dark:stroke-[#60A5FA]"
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <div
                  dir="ltr"
                  className="font-mono-tabular text-4xl font-bold tracking-tight text-[#0F1D36] sm:text-[2.6rem] dark:text-white"
                >
                  {formatHMS(remainingSeconds)}
                </div>
                <span className="mt-1.5 max-w-[140px] text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.focus.remainingLabel}
                </span>
              </div>
            </div>

            {/* Clean unboxed timer metadata */}
            <div className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-slate-400">
              <span>{t.focus.elapsedLabel}:</span>
              <span dir="ltr" className="font-mono-tabular font-semibold text-slate-700 dark:text-slate-200">
                {formatHMS(elapsedSeconds)}
              </span>
              <span aria-hidden="true">·</span>
              <span>{t.focus.alarmSetTo}: {t.ringtones[ringtone].name}</span>
            </div>

            {/* Distraction Attempt Counter + Fullscreen & Strict Mode Strip */}
            <div className="mt-4 rounded-2xl border border-slate-200/80 bg-slate-50/85 p-3.5 dark:border-slate-800 dark:bg-[#0B1324]">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold">
                  <ShieldAlert
                    className={`h-4 w-4 shrink-0 ${
                      distractionCount > 0
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-[#15805E] dark:text-[#34D399]'
                    }`}
                  />
                  <span className="text-slate-700 dark:text-slate-200">
                    {t.strictLock.distractionCounterLabel}:
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span
                    className={`font-mono-tabular text-sm font-bold ${
                      distractionCount > 0
                        ? 'text-red-600 dark:text-red-400'
                        : 'text-[#15805E] dark:text-[#34D399]'
                    }`}
                  >
                    {distractionCount}
                  </span>
                  {penaltyMinutesAdded > 0 && (
                    <span className="font-mono-tabular text-xs font-bold text-red-600 dark:text-red-400">
                      ({t.strictLock.penaltyTotalLabel(penaltyMinutesAdded)})
                    </span>
                  )}
                </div>
              </div>

              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-2.5 text-[11px] dark:border-slate-800">
                <span className="text-slate-500 dark:text-slate-400">
                  {strictPenaltyMode ? t.strictLock.strictPenaltyEnabled : t.strictLock.fullscreenActive}
                </span>
                <div className="flex items-center gap-2">
                  {!isFullscreen && (
                    <button
                      type="button"
                      onClick={onEnterFullscreen}
                      className="inline-flex min-h-[32px] items-center gap-1 rounded-lg bg-slate-200/80 px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
                    >
                      <Maximize2 className="h-3 w-3" />
                      <span>{t.strictLock.enterFullscreenBtn}</span>
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={onTestLeaveAlert}
                    className="min-h-[32px] rounded-lg px-2 py-1 font-medium text-slate-500 underline-offset-2 hover:text-red-600 hover:underline dark:text-slate-400 dark:hover:text-red-400"
                  >
                    {t.strictLock.testLeaveBtn}
                  </button>
                </div>
              </div>
            </div>

            {/* Early Unlock Photo Proof CTA */}
            <div className="mt-5">
              <button
                type="button"
                onClick={onOpenPhotoVerify}
                className="flex min-h-[56px] w-full flex-col items-center justify-center rounded-2xl bg-[#15805E] px-5 py-3.5 text-white shadow-md shadow-emerald-900/15 transition-all hover:bg-[#116B4E] active:scale-[0.98] dark:bg-[#10B981] dark:text-[#06281E] dark:hover:bg-[#34D399]"
              >
                <span className="flex items-center gap-2 text-sm font-bold sm:text-base">
                  <Camera className="h-5 w-5 shrink-0" />
                  <span>{t.focus.photoUnlockCta}</span>
                </span>
                <span className="mt-0.5 text-xs opacity-90">
                  {t.focus.photoUnlockSub(config.requiredExercises)}
                </span>
              </button>
            </div>
          </section>

          {/* Interactive Exercise Progress Tracker */}
          <section className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-[#131E34]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-[#0F1D36] dark:text-white">
                  {t.focus.progressTitle}
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {t.focus.requiredMilestone(config.requiredExercises, config.exerciseGoal)}
                </p>
              </div>
              <span className="font-mono-tabular shrink-0 text-sm font-bold text-[#2563EB] dark:text-[#60A5FA]">
                {selfCompleted}/{config.exerciseGoal}
              </span>
            </div>

            {/* Progress bar with 50% milestone tick */}
            <div className="relative mt-4 h-3 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
              <div
                className={`h-full rounded-full transition-all duration-300 ${
                  reachedMilestone
                    ? 'bg-[#15805E] dark:bg-[#34D399]'
                    : 'bg-[#2563EB] dark:bg-[#60A5FA]'
                }`}
                style={{ width: `${exerciseRatio}%` }}
              />
              {/* 50% milestone marker */}
              <div
                aria-hidden="true"
                className="absolute inset-y-0 w-0.5 bg-[#0F1D36]/40 dark:bg-white/60"
                style={{ insetInlineStart: `${milestoneMarkerPct}%` }}
              />
            </div>

            {/* Self-check stepper */}
            <div className="mt-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onSelfCompletedChange(Math.max(0, selfCompleted - 1))}
                  disabled={selfCompleted <= 0}
                  aria-label="-1"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-[#0B1324] dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onSelfCompletedChange(Math.min(config.exerciseGoal, selfCompleted + 1))
                  }
                  disabled={selfCompleted >= config.exerciseGoal}
                  aria-label="+1"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 disabled:opacity-40 dark:border-slate-700 dark:bg-[#0B1324] dark:text-slate-200 dark:hover:bg-slate-800"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <div className="flex-1 text-end">
                {reachedMilestone ? (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#15805E] dark:text-[#34D399]">
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{t.focus.milestoneReadyToVerify}</span>
                  </span>
                ) : (
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    {t.focus.remainingToMilestone(exercisesLeftForHalf)}
                  </span>
                )}
              </div>
            </div>
          </section>
        </div>

        {/* Right/End Column: Simulated Phone Screen-Time App Grid (Allowed + Locked) */}
        <div className="space-y-5 lg:col-span-7">
          {/* Always-Unlocked Essential & Study Tools */}
          <section className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-[#131E34]">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div>
                <h2 className="flex items-center gap-2 text-base font-semibold text-[#0F1D36] dark:text-white">
                  <ShieldCheck className="h-5 w-5 text-[#15805E] dark:text-[#34D399]" />
                  <span>{t.focus.allowedAppsTitle}</span>
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {t.focus.allowedAppsSubtitle}
                </p>
              </div>
              <span className="text-xs font-semibold text-[#15805E] dark:text-[#34D399]">
                {t.focus.allowedBadge}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {ALLOWED_APP_IDS.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onTapAllowedApp(id)}
                  className="flex min-h-[64px] items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/75 p-3 text-start transition-all hover:border-emerald-300 hover:bg-emerald-50/40 active:scale-[0.98] dark:border-slate-700/80 dark:bg-[#0B1324] dark:hover:border-emerald-700/70 dark:hover:bg-emerald-950/25"
                >
                  <AllowedAppIcon id={id} />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-[#0F1D36] dark:text-white truncate">
                      {t.allowedApps[id].name}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 truncate">
                      {t.allowedApps[id].shortDesc}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Locked Distracting Apps Grid */}
          <section className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-[#131E34]">
            <div className="mb-4 flex items-center justify-between gap-2">
              <div>
                <h2 className="flex items-center gap-2 text-base font-semibold text-[#0F1D36] dark:text-white">
                  <Lock className="h-4.5 w-4.5 text-slate-500 dark:text-slate-400" />
                  <span>{t.focus.lockedAppsTitle}</span>
                </h2>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {t.focus.lockedAppsSubtitle}
                </p>
              </div>
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                {t.focus.lockedBadge}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-3 sm:gap-4">
              {LOCKED_APP_IDS.map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => onTapLockedApp(id)}
                  className="group flex flex-col items-center gap-2 rounded-2xl p-2 transition-colors hover:bg-slate-100/80 active:scale-95 dark:hover:bg-slate-800/60"
                >
                  <div className="relative">
                    <LockedAppIcon id={id} unlocked={false} />
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-1 -end-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[#0F1D36] text-white shadow-sm dark:border-[#131E34] dark:bg-slate-700"
                    >
                      <Lock className="h-3 w-3" />
                    </span>
                  </div>
                  <span className="max-w-full truncate text-xs font-medium text-slate-600 dark:text-slate-400">
                    {t.lockedApps[id]}
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
