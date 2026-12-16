import React, { useEffect, useState } from 'react';
import {
  Camera,
  CheckCircle2,
  Delete,
  Lock,
  Phone,
  PhoneOff,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { AllowedAppId, LockedAppId, RingtoneId } from '../types';
import { formatHMS, TranslationSchema } from '../i18n/translations';
import { AllowedAppIcon, LockedAppIcon } from './AppIcons';

/* ---------------- Safe Math Expression Evaluator (No eval) ---------------- */
function safeEvaluate(expr: string): string | null {
  const cleaned = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/\s+/g, '');
  if (!cleaned || !/^[0-9+\-*/().]+$/.test(cleaned)) return null;

  // Shunting-yard tokenizer + RPN evaluator
  const tokens: string[] = [];
  let i = 0;
  while (i < cleaned.length) {
    const ch = cleaned[i];
    if (
      (ch >= '0' && ch <= '9') ||
      ch === '.' ||
      (ch === '-' &&
        (tokens.length === 0 || ['+', '-', '*', '/', '('].includes(tokens[tokens.length - 1])))
    ) {
      let num = ch;
      i++;
      while (i < cleaned.length && ((cleaned[i] >= '0' && cleaned[i] <= '9') || cleaned[i] === '.')) {
        num += cleaned[i];
        i++;
      }
      tokens.push(num);
    } else if ('+-*/()'.includes(ch)) {
      tokens.push(ch);
      i++;
    } else {
      return null;
    }
  }

  const prec: Record<string, number> = { '+': 1, '-': 1, '*': 2, '/': 2 };
  const output: string[] = [];
  const ops: string[] = [];

  for (const token of tokens) {
    if (!isNaN(Number(token))) {
      output.push(token);
    } else if (token === '(') {
      ops.push(token);
    } else if (token === ')') {
      while (ops.length && ops[ops.length - 1] !== '(') {
        output.push(ops.pop()!);
      }
      if (!ops.length) return null;
      ops.pop();
    } else {
      while (ops.length && ops[ops.length - 1] !== '(' && prec[ops[ops.length - 1]] >= prec[token]) {
        output.push(ops.pop()!);
      }
      ops.push(token);
    }
  }
  while (ops.length) {
    const op = ops.pop()!;
    if (op === '(') return null;
    output.push(op);
  }

  const stack: number[] = [];
  for (const token of output) {
    if (!isNaN(Number(token))) {
      stack.push(Number(token));
    } else {
      const b = stack.pop();
      const a = stack.pop();
      if (a === undefined || b === undefined) return null;
      if (token === '+') stack.push(a + b);
      else if (token === '-') stack.push(a - b);
      else if (token === '*') stack.push(a * b);
      else if (token === '/') {
        if (b === 0) return null;
        stack.push(a / b);
      }
    }
  }

  if (stack.length !== 1 || !Number.isFinite(stack[0])) return null;
  const rounded = Math.round(stack[0] * 1e9) / 1e9;
  return String(rounded);
}

/* ---------------- Locked App Calm Shield Modal ---------------- */
interface LockedAppModalProps {
  appId: LockedAppId | null;
  remainingSeconds: number;
  requiredExercises: number;
  t: TranslationSchema;
  onClose: () => void;
  onGoToPhotoVerify: () => void;
}

export const LockedAppModal: React.FC<LockedAppModalProps> = ({
  appId,
  remainingSeconds,
  requiredExercises,
  t,
  onClose,
  onGoToPhotoVerify,
}) => {
  if (!appId) return null;
  const appName = t.lockedApps[appId];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full rounded-t-3xl bg-white p-6 text-center shadow-2xl sm:max-w-md sm:rounded-3xl dark:bg-[#131E34]">
        <div className="mx-auto mb-4 flex w-fit flex-col items-center">
          <div className="relative">
            <LockedAppIcon id={appId} unlocked={false} />
            <span className="absolute -bottom-1.5 -end-1.5 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#0F1D36] text-white dark:border-[#131E34] dark:bg-slate-700">
              <Lock className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>

        <h3 className="text-xl font-bold text-[#0F1D36] dark:text-white">
          {t.focus.lockedOverlayTitle(appName)}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          {t.focus.lockedOverlayBody(formatHMS(remainingSeconds), requiredExercises)}
        </p>

        <div className="mt-6 flex flex-col gap-2.5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onGoToPhotoVerify();
            }}
            className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-[#15805E] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#116B4E] dark:bg-[#10B981] dark:text-[#06281E]"
          >
            <Camera className="h-4.5 w-4.5" />
            <span>{t.focus.lockedOverlayPhotoBtn}</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[48px] w-full rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-[#0B1324] dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {t.focus.lockedOverlayBackBtn}
          </button>
        </div>
      </div>
    </div>
  );
};

/* ---------------- Allowed App Interactive Modals ---------------- */
interface AllowedAppModalProps {
  appId: AllowedAppId | null;
  remainingSeconds: number;
  ringtone: RingtoneId;
  t: TranslationSchema;
  onClose: () => void;
}

export const AllowedAppModal: React.FC<AllowedAppModalProps> = ({
  appId,
  remainingSeconds,
  ringtone,
  t,
  onClose,
}) => {
  // Calculator state
  const [calcExpr, setCalcExpr] = useState('');
  const [calcResult, setCalcResult] = useState('0');

  // Phone simulation state
  const [callingName, setCallingName] = useState<string | null>(null);

  // WhatsApp simulation state
  const [draftMsg, setDraftMsg] = useState('');
  const [sentMsgs, setSentMsgs] = useState<string[]>([]);

  // Clock live time
  const [nowTime, setNowTime] = useState(() => new Date());

  useEffect(() => {
    if (appId !== 'clock') return;
    setNowTime(new Date());
    const id = window.setInterval(() => setNowTime(new Date()), 1000);
    return () => window.clearInterval(id);
  }, [appId]);

  useEffect(() => {
    if (!appId) {
      setCallingName(null);
    }
  }, [appId]);

  if (!appId) return null;

  const handleCalcPress = (key: string) => {
    if (key === 'C') {
      setCalcExpr('');
      setCalcResult('0');
      return;
    }
    if (key === 'BACK') {
      setCalcExpr((prev) => prev.slice(0, -1));
      return;
    }
    if (key === '√') {
      const val = safeEvaluate(calcExpr || calcResult);
      if (val !== null && Number(val) >= 0) {
        const sq = Math.round(Math.sqrt(Number(val)) * 1e8) / 1e8;
        setCalcResult(String(sq));
        setCalcExpr(String(sq));
      } else {
        setCalcResult(t.allowedModals.calculator.error);
      }
      return;
    }
    if (key === 'x²') {
      const val = safeEvaluate(calcExpr || calcResult);
      if (val !== null) {
        const sq = Math.round(Number(val) * Number(val) * 1e8) / 1e8;
        setCalcResult(String(sq));
        setCalcExpr(String(sq));
      }
      return;
    }
    if (key === '=') {
      const evaluated = safeEvaluate(calcExpr);
      if (evaluated !== null) {
        setCalcResult(evaluated);
        setCalcExpr(evaluated);
      } else {
        setCalcResult(t.allowedModals.calculator.error);
      }
      return;
    }
    setCalcExpr((prev) => prev + key);
  };

  const handleSendWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftMsg.trim();
    if (!trimmed) return;
    setSentMsgs((prev) => [...prev, trimmed]);
    setDraftMsg('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-white text-[#0F1D36] shadow-2xl sm:max-w-md sm:rounded-3xl dark:bg-[#131E34] dark:text-white">
        {/* Top Bar */}
        <div className="flex items-center justify-between border-b border-slate-200/80 px-5 py-4 dark:border-slate-700/80">
          <div className="flex items-center gap-3 min-w-0">
            <AllowedAppIcon id={appId} />
            <h3 className="text-base font-bold truncate">{t.allowedApps[appId].name}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.allowedModals.close}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Permitted notice bar */}
        <div className="flex items-center gap-2 border-b border-emerald-200/70 bg-emerald-50/75 px-5 py-2.5 text-xs font-medium text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/35 dark:text-emerald-200">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[#15805E] dark:text-[#34D399]" />
          <span>{t.allowedModals.permittedBanner}</span>
        </div>

        {/* Body per App */}
        <div className="flex-1 overflow-y-auto p-5">
          {/* 1. Working Mini Calculator */}
          {appId === 'calculator' && (
            <div dir="ltr" className="space-y-3">
              <div className="rounded-2xl bg-[#0F1D36] p-4 text-right text-white dark:bg-[#0B1324]">
                <div className="font-mono-tabular min-h-[20px] truncate text-sm text-slate-400">
                  {calcExpr || ' '}
                </div>
                <div className="font-mono-tabular mt-1 truncate text-3xl font-bold">
                  {calcResult}
                </div>
              </div>

              <div className="grid grid-cols-4 gap-2">
                {[
                  { label: 'C', val: 'C', style: 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-white' },
                  { label: '√', val: '√', style: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200' },
                  { label: 'x²', val: 'x²', style: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200' },
                  { label: '÷', val: '÷', style: 'bg-blue-100 text-[#1D4ED8] dark:bg-blue-950 dark:text-[#93C5FD]' },

                  { label: '7', val: '7', style: 'bg-slate-50 text-[#0F1D36] dark:bg-[#0B1324] dark:text-white' },
                  { label: '8', val: '8', style: 'bg-slate-50 text-[#0F1D36] dark:bg-[#0B1324] dark:text-white' },
                  { label: '9', val: '9', style: 'bg-slate-50 text-[#0F1D36] dark:bg-[#0B1324] dark:text-white' },
                  { label: '×', val: '×', style: 'bg-blue-100 text-[#1D4ED8] dark:bg-blue-950 dark:text-[#93C5FD]' },

                  { label: '4', val: '4', style: 'bg-slate-50 text-[#0F1D36] dark:bg-[#0B1324] dark:text-white' },
                  { label: '5', val: '5', style: 'bg-slate-50 text-[#0F1D36] dark:bg-[#0B1324] dark:text-white' },
                  { label: '6', val: '6', style: 'bg-slate-50 text-[#0F1D36] dark:bg-[#0B1324] dark:text-white' },
                  { label: '-', val: '-', style: 'bg-blue-100 text-[#1D4ED8] dark:bg-blue-950 dark:text-[#93C5FD]' },

                  { label: '1', val: '1', style: 'bg-slate-50 text-[#0F1D36] dark:bg-[#0B1324] dark:text-white' },
                  { label: '2', val: '2', style: 'bg-slate-50 text-[#0F1D36] dark:bg-[#0B1324] dark:text-white' },
                  { label: '3', val: '3', style: 'bg-slate-50 text-[#0F1D36] dark:bg-[#0B1324] dark:text-white' },
                  { label: '+', val: '+', style: 'bg-blue-100 text-[#1D4ED8] dark:bg-blue-950 dark:text-[#93C5FD]' },

                  { label: '(', val: '(', style: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200' },
                  { label: '0', val: '0', style: 'bg-slate-50 text-[#0F1D36] dark:bg-[#0B1324] dark:text-white' },
                  { label: '.', val: '.', style: 'bg-slate-50 text-[#0F1D36] dark:bg-[#0B1324] dark:text-white' },
                  { label: ')', val: ')', style: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200' },
                ].map((btn) => (
                  <button
                    key={btn.label}
                    type="button"
                    onClick={() => handleCalcPress(btn.val)}
                    className={`font-mono-tabular flex min-h-[48px] items-center justify-center rounded-xl border border-slate-200/70 text-lg font-semibold transition-transform active:scale-95 dark:border-slate-700/60 ${btn.style}`}
                  >
                    {btn.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-4 gap-2">
                <button
                  type="button"
                  onClick={() => handleCalcPress('BACK')}
                  aria-label="Backspace"
                  className="col-span-1 flex min-h-[48px] items-center justify-center rounded-xl border border-slate-200 bg-slate-100 text-slate-700 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  <Delete className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleCalcPress('=')}
                  className="font-mono-tabular col-span-3 flex min-h-[48px] items-center justify-center rounded-xl bg-[#2563EB] text-xl font-bold text-white shadow-sm active:scale-95 hover:bg-[#1D4ED8]"
                >
                  =
                </button>
              </div>
            </div>
          )}

          {/* 2. Phone & Emergency Quick Dial */}
          {appId === 'phone' && (
            <div className="space-y-5">
              {callingName ? (
                <div className="rounded-2xl bg-[#0F1D36] p-6 text-center text-white dark:bg-[#0B1324]">
                  <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                    <Phone className="h-7 w-7" />
                  </div>
                  <p className="text-lg font-semibold">{t.allowedModals.phone.calling(callingName)}</p>
                  <button
                    type="button"
                    onClick={() => setCallingName(null)}
                    className="mt-5 inline-flex min-h-[48px] items-center justify-center gap-2 rounded-2xl bg-red-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
                  >
                    <PhoneOff className="h-4.5 w-4.5" />
                    <span>{t.allowedModals.phone.endCall}</span>
                  </button>
                </div>
              ) : (
                <>
                  <div>
                    <h4 className="mb-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {t.allowedModals.phone.parentsSection}
                    </h4>
                    <div className="grid grid-cols-2 gap-2.5">
                      {[t.allowedModals.phone.mom, t.allowedModals.phone.dad].map((name) => (
                        <button
                          key={name}
                          type="button"
                          onClick={() => setCallingName(name)}
                          className="flex min-h-[54px] items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-[#0F1D36] transition-colors hover:border-emerald-300 hover:bg-emerald-50/60 dark:border-slate-700 dark:bg-[#0B1324] dark:text-white dark:hover:border-emerald-700"
                        >
                          <Phone className="h-4 w-4 text-[#15805E] dark:text-[#34D399]" />
                          <span>{name}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="mb-2.5 text-xs font-semibold text-slate-500 dark:text-slate-400">
                      {t.allowedModals.phone.emergencySection}
                    </h4>
                    <div className="space-y-2">
                      {[
                        { label: t.allowedModals.phone.police, num: '100' },
                        { label: t.allowedModals.phone.ambulance, num: '101' },
                        { label: t.allowedModals.phone.fire, num: '102' },
                      ].map((svc) => (
                        <button
                          key={svc.num}
                          type="button"
                          onClick={() => setCallingName(svc.label)}
                          className="flex min-h-[52px] w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-[#0B1324] dark:hover:bg-slate-800"
                        >
                          <span>{svc.label}</span>
                          <span className="font-mono-tabular text-sm font-bold text-[#15805E] dark:text-[#34D399]">
                            {svc.num}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          )}

          {/* 3. WhatsApp Study & Family Preview */}
          {appId === 'whatsapp' && (
            <div className="space-y-4">
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                {t.allowedModals.whatsapp.modeNotice}
              </p>

              <div className="space-y-2.5">
                <div className="rounded-2xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-[#0B1324]">
                  <div className="text-xs font-semibold text-[#15805E] dark:text-[#34D399]">
                    {t.allowedModals.whatsapp.momChat}
                  </div>
                  <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">
                    {t.allowedModals.whatsapp.momMsg}
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-[#0B1324]">
                  <div className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                    {t.allowedModals.whatsapp.studyGroup}
                  </div>
                  <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">
                    {t.allowedModals.whatsapp.studyGroupMsg}
                  </p>
                </div>

                {sentMsgs.map((msg, idx) => (
                  <div
                    key={idx}
                    className="ms-8 rounded-2xl bg-emerald-600 px-3.5 py-2.5 text-sm text-white"
                  >
                    {msg}
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendWhatsApp} className="flex items-center gap-2 pt-1">
                <input
                  type="text"
                  value={draftMsg}
                  onChange={(e) => setDraftMsg(e.target.value)}
                  placeholder={t.allowedModals.whatsapp.inputPlaceholder}
                  className="min-h-[44px] flex-1 rounded-xl border border-slate-300 bg-white px-3.5 text-sm focus:border-[#15805E] focus:outline-none dark:border-slate-700 dark:bg-[#0B1324] dark:text-white"
                />
                <button
                  type="submit"
                  aria-label={t.allowedModals.whatsapp.send}
                  className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl bg-[#16A34A] text-white hover:bg-[#15803D]"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          )}

          {/* 4. Clock Live Glance */}
          {appId === 'clock' && (
            <div className="space-y-4 text-center">
              <div className="rounded-2xl bg-slate-50 p-5 dark:bg-[#0B1324]">
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {t.allowedModals.clock.localTime}
                </div>
                <div
                  dir="ltr"
                  className="font-mono-tabular mt-1 text-4xl font-bold text-[#0F1D36] dark:text-white"
                >
                  {nowTime.toLocaleTimeString([], {
                    hour: '2-digit',
                    minute: '2-digit',
                    second: '2-digit',
                    hour12: false,
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-start">
                <div className="rounded-2xl border border-slate-200/80 p-3.5 dark:border-slate-700">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {t.allowedModals.clock.focusRemaining}
                  </div>
                  <div dir="ltr" className="font-mono-tabular mt-1 text-lg font-bold text-[#2563EB] dark:text-[#60A5FA]">
                    {formatHMS(remainingSeconds)}
                  </div>
                </div>
                <div className="rounded-2xl border border-slate-200/80 p-3.5 dark:border-slate-700">
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {t.allowedModals.clock.selectedAlarm}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[#0F1D36] dark:text-white truncate">
                    {t.ringtones[ringtone].name}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 5. Gemini & ChatGPT Study Helpers */}
          {appId === 'ai_tools' && (
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {t.allowedModals.aiTools.subtitle}
              </p>

              <div className="space-y-2.5">
                {[
                  { name: 'Gemini', desc: t.allowedModals.aiTools.geminiDesc },
                  { name: 'ChatGPT', desc: t.allowedModals.aiTools.chatgptDesc },
                ].map((tool) => (
                  <div
                    key={tool.name}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-[#0B1324]"
                  >
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2 text-sm font-bold text-[#0F1D36] dark:text-white">
                        <Sparkles className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" />
                        <span>{tool.name}</span>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-400">{tool.desc}</p>
                    </div>
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#15805E] dark:text-[#34D399]" />
                  </div>
                ))}
              </div>

              {/* Useful Quick Formula Reference */}
              <div className="rounded-2xl border border-slate-200/80 p-4 dark:border-slate-700">
                <h4 className="mb-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {t.allowedModals.aiTools.formulasTitle}
                </h4>
                <div className="space-y-2.5 text-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-600 dark:text-slate-300">
                      {t.allowedModals.aiTools.quadraticLabel}
                    </span>
                    <span dir="ltr" className="font-mono-tabular text-xs font-semibold text-[#0F1D36] dark:text-white">
                      x = (-b ± √(b²-4ac)) / 2a
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-600 dark:text-slate-300">
                      {t.allowedModals.aiTools.pythagorasLabel}
                    </span>
                    <span dir="ltr" className="font-mono-tabular text-xs font-semibold text-[#0F1D36] dark:text-white">
                      a² + b² = c²
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-600 dark:text-slate-300">
                      {t.allowedModals.aiTools.slopeLabel}
                    </span>
                    <span dir="ltr" className="font-mono-tabular text-xs font-semibold text-[#0F1D36] dark:text-white">
                      m = (y₂ - y₁) / (x₂ - x₁)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
