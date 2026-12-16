import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  BookOpenCheck,
  ChevronDown,
  ChevronUp,
  Lock,
  Minus,
  Plus,
} from 'lucide-react';
import { RingtoneId, SessionConfig } from '../types';
import { TranslationSchema } from '../i18n/translations';

interface SessionSetupScreenProps {
  t: TranslationSchema;
  ringtone: RingtoneId;
  initialHours?: number;
  initialMinutes?: number;
  initialSeconds?: number;
  initialExercises?: number;
  onBack: () => void;
  onOpenRingtoneSettings: () => void;
  onStartSession: (config: SessionConfig) => void;
}

interface TimeColumnProps {
  label: string;
  value: number;
  max: number;
  onChange: (next: number) => void;
}

const TimeColumn: React.FC<TimeColumnProps> = ({ label, value, max, onChange }) => {
  const increment = () => onChange(value >= max ? 0 : value + 1);
  const decrement = () => onChange(value <= 0 ? max : value - 1);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const digits = e.target.value.replace(/\D/g, '');
    if (digits === '') {
      onChange(0);
      return;
    }
    const parsed = Math.min(max, Math.max(0, parseInt(digits, 10)));
    onChange(parsed);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    if (e.deltaY < 0) increment();
    else decrement();
  };

  return (
    <div
      onWheel={handleWheel}
      className="flex flex-col items-center rounded-2xl border border-slate-200/90 bg-slate-50/90 p-2.5 sm:p-3 dark:border-slate-700/80 dark:bg-[#0B1324]"
    >
      <span className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
        {label}
      </span>
      <button
        type="button"
        onClick={increment}
        aria-label={`+1 ${label}`}
        className="flex min-h-[44px] w-full items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-[#0F1D36] active:scale-95 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
      >
        <ChevronUp className="h-5 w-5" />
      </button>

      <input
        type="text"
        inputMode="numeric"
        value={String(value).padStart(2, '0')}
        onChange={handleInputChange}
        aria-label={label}
        className="font-mono-tabular my-1 w-full bg-transparent text-center text-3xl font-bold text-[#0F1D36] focus:outline-none sm:text-4xl dark:text-white"
      />

      <button
        type="button"
        onClick={decrement}
        aria-label={`-1 ${label}`}
        className="flex min-h-[44px] w-full items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-200/70 hover:text-[#0F1D36] active:scale-95 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
      >
        <ChevronDown className="h-5 w-5" />
      </button>
    </div>
  );
};

export const SessionSetupScreen: React.FC<SessionSetupScreenProps> = ({
  t,
  ringtone,
  initialHours = 0,
  initialMinutes = 25,
  initialSeconds = 0,
  initialExercises = 10,
  onBack,
  onOpenRingtoneSettings,
  onStartSession,
}) => {
  const [hours, setHours] = useState(initialHours);
  const [minutes, setMinutes] = useState(initialMinutes);
  const [seconds, setSeconds] = useState(initialSeconds);
  const [exerciseInput, setExerciseInput] = useState(String(initialExercises));

  const BackIcon = t.dir === 'rtl' ? ArrowRight : ArrowLeft;

  const totalSeconds = hours * 3600 + minutes * 60 + seconds;
  const parsedGoal = parseInt(exerciseInput, 10);
  const exerciseGoal = Number.isFinite(parsedGoal) && parsedGoal > 0 ? parsedGoal : 0;
  const requiredExercises = exerciseGoal > 0 ? Math.ceil(exerciseGoal / 2) : 0;
  const canLock = totalSeconds > 0 && exerciseGoal > 0;

  const applyPreset = (h: number, m: number, s: number) => {
    setHours(h);
    setMinutes(m);
    setSeconds(s);
  };

  const handleExerciseTextChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const cleaned = e.target.value.replace(/\D/g, '').slice(0, 3);
    setExerciseInput(cleaned);
  };

  const adjustExercises = (delta: number) => {
    const current = exerciseGoal;
    const next = Math.max(1, Math.min(200, current + delta));
    setExerciseInput(String(next));
  };

  const handleLockApps = () => {
    if (!canLock) return;
    onStartSession({
      hours,
      minutes,
      seconds,
      totalSeconds,
      exerciseGoal,
      requiredExercises,
    });
  };

  const presets = [
    { label: t.setup.presetDemo, h: 0, m: 0, s: 15 },
    { label: t.setup.presetShort, h: 0, m: 10, s: 0 },
    { label: t.setup.presetPomodoro, h: 0, m: 25, s: 0 },
    { label: t.setup.presetExam, h: 0, m: 45, s: 0 },
  ];

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-5 pb-10 sm:px-6 sm:py-8">
      {/* Back button & page title */}
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <button
            type="button"
            onClick={onBack}
            className="mb-2 inline-flex min-h-[40px] items-center gap-1.5 text-sm font-medium text-slate-600 transition-colors hover:text-[#0F1D36] dark:text-slate-400 dark:hover:text-white"
          >
            <BackIcon className="h-4 w-4" />
            <span>{t.setup.backToWelcome}</span>
          </button>
          <h1 className="text-2xl font-bold tracking-tight text-[#0F1D36] sm:text-3xl dark:text-white">
            {t.setup.title}
          </h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
            {t.setup.subtitle}
          </p>
        </div>
      </div>

      {/* 2-Column Responsive Setup Grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
        {/* Step 1: 3-Column Duration Picker */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6 lg:col-span-7 dark:border-slate-800 dark:bg-[#131E34]">
          <div className="mb-4 flex items-baseline justify-between gap-2">
            <div>
              <div className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                {t.setup.step1Label}
              </div>
              <h2 className="mt-0.5 text-lg font-semibold text-[#0F1D36] dark:text-white">
                {t.setup.step1Title}
              </h2>
            </div>
            <span
              dir="ltr"
              className="font-mono-tabular text-sm font-semibold text-slate-500 dark:text-slate-400"
            >
              {String(hours).padStart(2, '0')}:{String(minutes).padStart(2, '0')}:
              {String(seconds).padStart(2, '0')}
            </span>
          </div>

          {/* 3-Column Picker: Hours / Minutes / Seconds (LTR clock order) */}
          <div dir="ltr" className="grid grid-cols-3 gap-2.5 sm:gap-4">
            <TimeColumn label={t.setup.hours} value={hours} max={12} onChange={setHours} />
            <TimeColumn label={t.setup.minutes} value={minutes} max={59} onChange={setMinutes} />
            <TimeColumn label={t.setup.seconds} value={seconds} max={59} onChange={setSeconds} />
          </div>

          {/* Quick Duration Presets */}
          <div className="mt-5">
            <div className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.setup.quickPresets}
            </div>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {presets.map((p) => {
                const isSelected = hours === p.h && minutes === p.m && seconds === p.s;
                return (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => applyPreset(p.h, p.m, p.s)}
                    className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold whitespace-nowrap transition-all ${
                      isSelected
                        ? 'border-[#2563EB] bg-blue-50 text-[#1D4ED8] dark:border-[#60A5FA] dark:bg-blue-950/50 dark:text-[#93C5FD]'
                        : 'border-slate-200 bg-slate-50/60 text-slate-700 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-[#0B1324] dark:text-slate-300 dark:hover:border-slate-600'
                    }`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Alarm Ringtone Quick Row */}
          <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
            <button
              type="button"
              onClick={onOpenRingtoneSettings}
              className="flex min-h-[48px] w-full items-center justify-between gap-3 rounded-2xl bg-slate-50 px-4 py-2.5 text-start transition-colors hover:bg-slate-100 dark:bg-[#0B1324] dark:hover:bg-slate-800/80"
            >
              <div className="flex items-center gap-3 min-w-0">
                <Bell className="h-4.5 w-4.5 shrink-0 text-[#2563EB] dark:text-[#60A5FA]" />
                <div className="min-w-0">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {t.setup.alarmToneLabel}
                  </div>
                  <div className="text-sm font-semibold text-[#0F1D36] dark:text-white truncate">
                    {t.ringtones[ringtone].name}
                  </div>
                </div>
              </div>
              <span className="shrink-0 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA] whitespace-nowrap">
                {t.setup.changeTone}
              </span>
            </button>
          </div>
        </section>

        {/* Step 2 & Step 3: Exercise Goal + Lock Apps CTA */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          {/* Step 2: Exercise Goal */}
          <section className="flex-1 rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-[#131E34]">
            <div className="mb-4">
              <div className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                {t.setup.step2Label}
              </div>
              <h2 className="mt-0.5 text-lg font-semibold text-[#0F1D36] dark:text-white">
                {t.setup.step2Title}
              </h2>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => adjustExercises(-1)}
                aria-label="-1"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 active:scale-95 dark:border-slate-700 dark:bg-[#0B1324] dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Minus className="h-5 w-5" />
              </button>

              <div className="relative flex-1">
                <input
                  type="text"
                  inputMode="numeric"
                  value={exerciseInput}
                  onChange={handleExerciseTextChange}
                  placeholder={t.setup.exercisePlaceholder}
                  aria-label={t.setup.step2Title}
                  className="font-mono-tabular h-14 w-full rounded-2xl border border-slate-300 bg-white px-4 text-center text-2xl font-bold text-[#0F1D36] transition-colors focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-[#0B1324] dark:text-white dark:focus:border-[#60A5FA]"
                />
              </div>

              <button
                type="button"
                onClick={() => adjustExercises(1)}
                aria-label="+1"
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-slate-200 bg-slate-50 text-slate-700 transition-colors hover:bg-slate-100 active:scale-95 dark:border-slate-700 dark:bg-[#0B1324] dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <Plus className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-2 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.setup.exerciseUnit}
            </div>

            {/* Live 50% Early-Unlock Target Helper */}
            <div
              className={`mt-5 rounded-2xl border p-4 transition-colors ${
                exerciseGoal > 0
                  ? 'border-emerald-200/90 bg-emerald-50/80 text-emerald-900 dark:border-emerald-800/70 dark:bg-emerald-950/35 dark:text-emerald-200'
                  : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-[#0B1324] dark:text-slate-400'
              }`}
            >
              <div className="flex items-start gap-3">
                <BookOpenCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#15805E] dark:text-[#34D399]" />
                <p className="text-sm font-medium leading-relaxed">
                  {exerciseGoal > 0
                    ? t.setup.earlyUnlockHelper(requiredExercises, exerciseGoal)
                    : t.setup.enterPositiveGoal}
                </p>
              </div>
            </div>
          </section>

          {/* Step 3: Lock Apps Action Card */}
          <section className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-[#131E34]">
            <div className="mb-3 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
              {t.setup.step3Label}
            </div>

            <button
              type="button"
              disabled={!canLock}
              onClick={handleLockApps}
              className="flex min-h-[56px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[#0F1D36] px-6 py-4 text-base font-semibold text-white shadow-md shadow-slate-900/10 transition-all hover:bg-[#1B2F52] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]"
            >
              <Lock className="h-5 w-5 shrink-0" />
              <span>{t.setup.lockAppsCta}</span>
            </button>

            {!canLock && (
              <p className="mt-2.5 text-center text-xs font-medium text-amber-700 dark:text-amber-400">
                {totalSeconds <= 0 ? t.setup.validationDuration : t.setup.validationGoal}
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
