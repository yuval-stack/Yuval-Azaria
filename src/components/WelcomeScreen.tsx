import React from 'react';
import { ArrowLeft, ArrowRight, Bell, Camera, Lock, ShieldCheck, Timer } from 'lucide-react';
import { AllowedAppId, RingtoneId } from '../types';
import { TranslationSchema } from '../i18n/translations';
import { AllowedAppIcon } from './AppIcons';

interface WelcomeScreenProps {
  t: TranslationSchema;
  ringtone: RingtoneId;
  onStart: () => void;
  onOpenRingtoneSettings: () => void;
}

const ALLOWED_IDS: AllowedAppId[] = ['phone', 'whatsapp', 'calculator', 'clock', 'ai_tools'];

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  t,
  ringtone,
  onStart,
  onOpenRingtoneSettings,
}) => {
  const DirectionArrow = t.dir === 'rtl' ? ArrowLeft : ArrowRight;

  const steps = [
    {
      num: '01.',
      title: t.welcome.step1Title,
      desc: t.welcome.step1Desc,
      Icon: Timer,
    },
    {
      num: '02.',
      title: t.welcome.step2Title,
      desc: t.welcome.step2Desc,
      Icon: Lock,
    },
    {
      num: '03.',
      title: t.welcome.step3Title,
      desc: t.welcome.step3Desc,
      Icon: Camera,
    },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-10 lg:py-14">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Hero Column */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-4">
            <h1
              className="text-3xl font-bold leading-tight tracking-tight text-[#0F1D36] sm:text-4xl lg:text-[2.75rem] dark:text-white"
              style={{ textWrap: 'balance' }}
            >
              {t.welcome.headline}
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
              {t.welcome.subheadline}
            </p>
          </div>

          {/* Primary Start Studying CTA */}
          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onStart}
              className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[#0F1D36] px-7 py-3.5 text-base font-semibold text-white shadow-md shadow-slate-900/10 transition-all hover:bg-[#1B2F52] active:scale-[0.98] sm:w-auto dark:bg-[#2563EB] dark:shadow-blue-950/30 dark:hover:bg-[#3B82F6]"
            >
              <span>{t.welcome.startStudying}</span>
              <DirectionArrow className="h-5 w-5 shrink-0" />
            </button>

            <button
              type="button"
              onClick={onOpenRingtoneSettings}
              className="inline-flex min-h-[54px] w-full items-center justify-center gap-2.5 rounded-2xl border border-slate-200/90 bg-white/85 px-5 py-3 text-sm font-medium text-slate-700 transition-colors hover:border-slate-300 hover:bg-white sm:w-auto dark:border-slate-700 dark:bg-[#131E34]/90 dark:text-slate-200 dark:hover:border-slate-600"
            >
              <Bell className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" />
              <span className="text-slate-500 dark:text-slate-400">
                {t.welcome.alarmPreviewLabel}:
              </span>
              <span className="font-semibold text-[#0F1D36] dark:text-white">
                {t.ringtones[ringtone].name}
              </span>
            </button>
          </div>

          {/* Always Open Essentials Preview */}
          <div className="rounded-2xl border border-slate-200/80 bg-white/85 p-4 backdrop-blur-sm sm:p-5 dark:border-slate-800 dark:bg-[#131E34]/85">
            <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-[#15805E] dark:text-[#34D399]">
              <ShieldCheck className="h-4.5 w-4.5 shrink-0" />
              <span>{t.welcome.alwaysOpenTitle}</span>
            </div>
            <p className="mb-4 text-sm text-slate-600 dark:text-slate-300">
              {t.welcome.alwaysOpenDesc}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {ALLOWED_IDS.map((id) => (
                <div
                  key={id}
                  className="flex items-center gap-2.5 rounded-xl bg-slate-50 px-3 py-2 dark:bg-[#0B1324]"
                >
                  <div className="scale-90">
                    <AllowedAppIcon id={id} />
                  </div>
                  <span className="text-xs font-medium text-slate-700 dark:text-slate-200 whitespace-nowrap">
                    {t.allowedApps[id].name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* How It Works Visual Guide Card */}
        <div className="lg:col-span-5">
          <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-7 dark:border-slate-800 dark:bg-[#131E34]">
            <h2 className="mb-5 text-lg font-semibold text-[#0F1D36] dark:text-white">
              {t.welcome.howItWorksTitle}
            </h2>

            <div className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {steps.map(({ num, title, desc, Icon }) => (
                <div key={num} className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-[#2563EB] dark:bg-blue-950/50 dark:text-[#60A5FA]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono-tabular text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                        {num}
                      </span>
                      <h3 className="text-sm font-semibold text-[#0F1D36] dark:text-white sm:text-base">
                        {title}
                      </h3>
                    </div>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                      {desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
