import React, { useEffect, useState } from 'react';
import {
  Battery,
  BookA,
  Calculator,
  Camera,
  ChevronLeft,
  ChevronRight,
  Delete,
  Gamepad2,
  Lock,
  MessageCircle,
  Phone,
  PhoneOff,
  Play,
  Search,
  ShieldAlert,
  ShieldCheck,
  Signal,
  Unlock,
  Wifi,
  X,
} from 'lucide-react';
import {
  Language,
  SessionConfig,
  SimAllowedAppId,
  SimBlockedAppId,
} from '../types';
import { formatHMS, TranslationSchema } from '../i18n/translations';
import { alarmAudio } from '../utils/alarmAudio';

interface PhoneSimulatorProps {
  t: TranslationSchema;
  language: Language;
  isRealSessionLocked: boolean;
  remainingSeconds: number;
  sessionConfig: SessionConfig | null;
  onOpenPhotoVerify: () => void;
  onClose?: () => void;
}

interface DictEntry {
  en: string;
  he: string;
  ar: string;
  defEn: string;
  defHe: string;
  defAr: string;
}

const STUDY_DICTIONARY: DictEntry[] = [
  {
    en: 'Equation',
    he: 'משוואה',
    ar: 'معادلة',
    defEn: 'A mathematical statement asserting the equality of two expressions.',
    defHe: 'ביטוי מתמטי הקובע שוויון בין שני אגפים הכוללים נעלם אחד או יותר.',
    defAr: 'عبارة رياضية تؤكد تساوي تعبيرين جبريين.',
  },
  {
    en: 'Derivative',
    he: 'נגזרת',
    ar: 'مشتقة',
    defEn: 'The instantaneous rate of change of a function with respect to a variable.',
    defHe: 'קצב השינוי הרגעי של פונקציה בנקודה נתונה (שיפוע המשיק).',
    defAr: 'معدل التغير اللحظي لدالة بالنسبة لمتغير معين.',
  },
  {
    en: 'Photosynthesis',
    he: 'פוטוסינתזה',
    ar: 'التركيب الضوئي',
    defEn: 'Process by which plants convert light energy, CO₂, and water into glucose and oxygen.',
    defHe: 'תהליך שבו צמחים ממירים אנרגיית אור, פחמן דו-חמצני ומים לגלוקוז וחמצן.',
    defAr: 'عملية تحوّل فيها النباتات الطاقة الضوئية والماء وثاني أكسيد الكربون إلى جلوكوز وأكسجين.',
  },
  {
    en: 'Hypothesis',
    he: 'השערה',
    ar: 'فرضية',
    defEn: 'A testable prediction proposed as a starting point for scientific investigation.',
    defHe: 'טענה הניתנת לבדיקה המוצעת כנקודת מוצא לניסוי או מחקר מדעי.',
    defAr: 'توقع قابل للاختبار يُطرح كنقطة انطلاق للبحث العلمي.',
  },
  {
    en: 'Mitochondria',
    he: 'מיטוכונדריה',
    ar: 'الميتوكوندريا',
    defEn: 'Cell organelle that produces ATP energy through cellular respiration.',
    defHe: 'אברון בתא המפיק אנרגיית ATP בתהליך הנשימה התאית.',
    defAr: 'عضية خلوية تنتج الطاقة (ATP) عبر التنفس الخلوي.',
  },
  {
    en: 'Velocity',
    he: 'מהירות (וקטורית)',
    ar: 'السرعة المتجهة',
    defEn: 'Speed of an object in a specific direction (v = Δx / Δt).',
    defHe: 'קצב שינוי המיקום של גוף בכיוון מוגדר (v = Δx / Δt).',
    defAr: 'معدل تغير موضع الجسم في اتجاه محدد (v = Δx / Δt).',
  },
  {
    en: 'Metaphor',
    he: 'מטאפורה',
    ar: 'استعارة',
    defEn: 'A figure of speech describing one thing by directly comparing it to another.',
    defHe: 'אמצעי ספרותי המשאיל משמעות מתחום אחד לאחר ללא מילת דימוי.',
    defAr: 'أسلوب بلاغي يصف شيئاً بتشبيهه مباشرة بشيء آخر دون أداة تشبيه.',
  },
  {
    en: 'Algorithm',
    he: 'אלגוריתם',
    ar: 'خوارزمية',
    defEn: 'A finite sequence of clear steps designed to solve a computational problem.',
    defHe: 'רצף סופי ומוגדר היטב של צעדים לפתרון בעיה חישובית.',
    defAr: 'سلسلة محدودة من الخطوات الواضحة لحل مسألة حاسوبية.',
  },
  {
    en: 'Polynomial',
    he: 'פולינום',
    ar: 'كثير حدود',
    defEn: 'An algebraic expression made of variables and coefficients using addition and powers.',
    defHe: 'ביטוי אלגברי המורכב מסכום של איברים בעלי חזקות שלמות אי-שליליות.',
    defAr: 'تعبير جبري يتكون من متغيرات ومعاملات باستخدام الجمع والأسس.',
  },
  {
    en: 'Democracy',
    he: 'דמוקרטיה',
    ar: 'ديمقراطية',
    defEn: 'System of government in which power is vested in the citizens through representation.',
    defHe: 'שיטת ממשל שבה הריבונות נתונה בידי האזרחים באמצעות בחירות והפרדת רשויות.',
    defAr: 'نظام حكم تكون فيه السلطة للشعب عبر الانتخابات والمؤسسات التمثيلية.',
  },
];

function safeSimCalc(expr: string): string | null {
  const cleaned = expr.replace(/×/g, '*').replace(/÷/g, '/').replace(/\s+/g, '');
  if (!cleaned || !/^[0-9+\-*/().]+$/.test(cleaned)) return null;
  const tokens: string[] = [];
  let i = 0;
  while (i < cleaned.length) {
    const ch = cleaned[i];
    if (
      (ch >= '0' && ch <= '9') ||
      ch === '.' ||
      (ch === '-' && (tokens.length === 0 || ['+', '-', '*', '/', '('].includes(tokens[tokens.length - 1])))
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
  const out: string[] = [];
  const ops: string[] = [];
  for (const tok of tokens) {
    if (!isNaN(Number(tok))) out.push(tok);
    else if (tok === '(') ops.push(tok);
    else if (tok === ')') {
      while (ops.length && ops[ops.length - 1] !== '(') out.push(ops.pop()!);
      if (!ops.length) return null;
      ops.pop();
    } else {
      while (ops.length && ops[ops.length - 1] !== '(' && prec[ops[ops.length - 1]] >= prec[tok]) {
        out.push(ops.pop()!);
      }
      ops.push(tok);
    }
  }
  while (ops.length) {
    const op = ops.pop()!;
    if (op === '(') return null;
    out.push(op);
  }
  const stack: number[] = [];
  for (const tok of out) {
    if (!isNaN(Number(tok))) stack.push(Number(tok));
    else {
      const b = stack.pop();
      const a = stack.pop();
      if (a === undefined || b === undefined) return null;
      if (tok === '+') stack.push(a + b);
      else if (tok === '-') stack.push(a - b);
      else if (tok === '*') stack.push(a * b);
      else if (tok === '/') {
        if (b === 0) return null;
        stack.push(a / b);
      }
    }
  }
  if (stack.length !== 1 || !Number.isFinite(stack[0])) return null;
  return String(Math.round(stack[0] * 1e7) / 1e7);
}

const SIM_BLOCKED_IDS: SimBlockedAppId[] = [
  'tiktok',
  'instagram',
  'whatsapp',
  'roblox',
  'youtube',
  'brawlstars',
];

const SIM_ALLOWED_IDS: SimAllowedAppId[] = [
  'emergency',
  'calculator',
  'camera',
  'dictionary',
];

const SimBlockedGlyph: React.FC<{ id: SimBlockedAppId; locked: boolean }> = ({ id, locked }) => {
  const dim = locked ? 'opacity-55 grayscale-[35%]' : 'opacity-100';
  switch (id) {
    case 'tiktok':
      return (
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-[#111827] text-white shadow-sm ${dim}`}>
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
            <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1-2.59-2.59 2.59 2.59 0 0 1 2.59-2.59c.27 0 .54.04.79.12V9.68a5.68 5.68 0 0 0-.79-.05A5.68 5.68 0 0 0 4.18 15.3 5.68 5.68 0 0 0 9.86 21a5.68 5.68 0 0 0 5.68-5.68V9.01a7.35 7.35 0 0 0 4.28 1.38V7.3a4.28 4.28 0 0 1-3.22-1.48Z" />
          </svg>
        </div>
      );
    case 'instagram':
      return (
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-sm ${dim}`}>
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
        </div>
      );
    case 'whatsapp':
      return (
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-[#16A34A] text-white shadow-sm ${dim}`}>
          <MessageCircle className="h-6 w-6" />
        </div>
      );
    case 'roblox':
      return (
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-[#334155] text-white shadow-sm ${dim}`}>
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
            <path d="M6.8 3.2 20.8 6.8 17.2 20.8 3.2 17.2 6.8 3.2Zm3.9 7.1-.9 3.4 3.4.9.9-3.4-3.4-.9Z" />
          </svg>
        </div>
      );
    case 'youtube':
      return (
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DC2626] text-white shadow-sm ${dim}`}>
          <Play className="h-6 w-6 fill-current" />
        </div>
      );
    case 'brawlstars':
      return (
        <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D97706] text-white shadow-sm ${dim}`}>
          <Gamepad2 className="h-6 w-6" />
        </div>
      );
  }
};

const SimAllowedGlyph: React.FC<{ id: SimAllowedAppId }> = ({ id }) => {
  switch (id) {
    case 'emergency':
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#15805E] text-white shadow-sm">
          <Phone className="h-5 w-5" />
        </div>
      );
    case 'calculator':
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#2563EB] text-white shadow-sm">
          <Calculator className="h-5 w-5" />
        </div>
      );
    case 'camera':
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#334155] text-white shadow-sm">
          <Camera className="h-5 w-5" />
        </div>
      );
    case 'dictionary':
      return (
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F766E] text-white shadow-sm">
          <BookA className="h-5 w-5" />
        </div>
      );
  }
};

export const PhoneSimulator: React.FC<PhoneSimulatorProps> = ({
  t,
  language,
  isRealSessionLocked,
  remainingSeconds,
  sessionConfig,
  onOpenPhotoVerify,
  onClose,
}) => {
  // Default preview lock to ON when opening simulator so user can immediately test OS blocking
  const [previewLock, setPreviewLock] = useState(true);
  const [shakingApp, setShakingApp] = useState<SimBlockedAppId | null>(null);
  const [blockedPopupApp, setBlockedPopupApp] = useState<SimBlockedAppId | null>(null);
  const [unlockedToast, setUnlockedToast] = useState<string | null>(null);
  const [activeInnerApp, setActiveInnerApp] = useState<SimAllowedAppId | null>(null);

  // Inner Emergency Dialer state
  const [callingContact, setCallingContact] = useState<string | null>(null);
  // Inner Calculator state
  const [calcExpr, setCalcExpr] = useState('');
  const [calcVal, setCalcVal] = useState('0');
  // Inner Dictionary search
  const [dictQuery, setDictQuery] = useState('');
  // Live phone clock
  const [clockText, setClockText] = useState(() =>
    new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setClockText(
        new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
      );
    }, 15000);
    return () => window.clearInterval(id);
  }, []);

  const isLocked = isRealSessionLocked || previewLock;
  const BackChevron = t.dir === 'rtl' ? ChevronRight : ChevronLeft;

  const handleBlockedTap = (id: SimBlockedAppId) => {
    if (!isLocked) {
      setUnlockedToast(t.simulator.unlockedToast(t.simulator.blockedApps[id]));
      window.setTimeout(() => setUnlockedToast(null), 2800);
      return;
    }

    alarmAudio.playBlockedTap();
    setShakingApp(null);
    window.requestAnimationFrame(() => {
      setShakingApp(id);
    });
    window.setTimeout(() => {
      setShakingApp((curr) => (curr === id ? null : curr));
    }, 480);

    setBlockedPopupApp(id);
  };

  const handleAllowedTap = (id: SimAllowedAppId) => {
    setBlockedPopupApp(null);
    setCallingContact(null);
    if (id === 'camera' && isRealSessionLocked) {
      onOpenPhotoVerify();
      return;
    }
    setActiveInnerApp(id);
  };

  const handleSimCalcKey = (key: string) => {
    if (key === 'C') {
      setCalcExpr('');
      setCalcVal('0');
      return;
    }
    if (key === 'BACK') {
      setCalcExpr((prev) => prev.slice(0, -1));
      return;
    }
    if (key === '=') {
      const res = safeSimCalc(calcExpr);
      if (res !== null) {
        setCalcVal(res);
        setCalcExpr(res);
      } else {
        setCalcVal(t.allowedModals.calculator.error);
      }
      return;
    }
    setCalcExpr((prev) => prev + key);
  };

  const filteredDict = STUDY_DICTIONARY.filter((item) => {
    const q = dictQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      item.en.toLowerCase().includes(q) ||
      item.he.toLowerCase().includes(q) ||
      item.ar.toLowerCase().includes(q) ||
      item.defEn.toLowerCase().includes(q) ||
      item.defHe.toLowerCase().includes(q) ||
      item.defAr.toLowerCase().includes(q)
    );
  });

  return (
    <aside className="flex flex-col items-center">
      {/* Simulator Panel Header */}
      <div className="mb-3 flex w-full max-w-[348px] items-center justify-between gap-2">
        <div className="min-w-0">
          <h2 className="text-sm font-bold text-[#0F1D36] dark:text-white truncate">
            {t.simulator.panelTitle}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
            {t.simulator.panelSubtitle}
          </p>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={t.simulator.closeSimulator}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        )}
      </div>

      {/* Realistic Smartphone Chassis */}
      <div className="relative w-full max-w-[348px] rounded-[2.6rem] border-[7px] border-[#1E293B] bg-[#0B1324] p-1 shadow-2xl shadow-slate-950/35 dark:border-[#334155]">
        {/* Phone Screen Viewport */}
        <div className="relative flex h-[620px] flex-col overflow-hidden rounded-[2.1rem] bg-gradient-to-b from-[#0F1D36] via-[#162747] to-[#0E1A30] text-white">
          {/* Status Bar + Dynamic Island */}
          <div
            dir="ltr"
            className="relative z-20 flex items-center justify-between px-5 pt-3 pb-2 text-[11px] font-semibold text-white/95"
          >
            <span className="font-mono-tabular">{clockText}</span>
            <div className="h-5 w-24 rounded-full bg-black/90" aria-hidden="true" />
            <div className="flex items-center gap-1.5">
              <Signal className="h-3 w-3" />
              <Wifi className="h-3 w-3" />
              <Battery className="h-3.5 w-3.5" />
            </div>
          </div>

          {/* HOME SCREEN vs ACTIVE ALLOWED APP VIEW */}
          {activeInnerApp === null ? (
            <div className="flex flex-1 flex-col justify-between px-4 pt-2 pb-4 overflow-y-auto no-scrollbar">
              <div className="space-y-4">
                {/* LockStudin OS-Level Status Widget */}
                <div className="rounded-2xl border border-white/12 bg-white/10 p-3.5 backdrop-blur-md">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      {isLocked ? (
                        <Lock className="h-4 w-4 shrink-0 text-emerald-400" />
                      ) : (
                        <Unlock className="h-4 w-4 shrink-0 text-slate-300" />
                      )}
                      <span className="text-xs font-bold truncate">
                        {isLocked ? t.simulator.statusLocked : t.simulator.statusUnlocked}
                      </span>
                    </div>

                    {!isRealSessionLocked && (
                      <button
                        type="button"
                        onClick={() => {
                          setPreviewLock((prev) => !prev);
                          setBlockedPopupApp(null);
                        }}
                        className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                          previewLock
                            ? 'bg-emerald-500/25 text-emerald-200 hover:bg-emerald-500/35'
                            : 'bg-white/15 text-white hover:bg-white/25'
                        }`}
                      >
                        {previewLock ? t.simulator.previewLockOn : t.simulator.previewLockOff}
                      </button>
                    )}
                  </div>

                  {isRealSessionLocked ? (
                    <div className="mt-2 flex items-baseline justify-between gap-2">
                      <span className="text-[11px] text-slate-300">
                        {t.simulator.widgetTimerLabel}
                      </span>
                      <span dir="ltr" className="font-mono-tabular text-lg font-bold text-white">
                        {formatHMS(remainingSeconds)}
                      </span>
                    </div>
                  ) : (
                    <p className="mt-1.5 text-[11px] leading-relaxed text-slate-300">
                      {t.simulator.widgetReadyLabel}
                    </p>
                  )}
                </div>

                {/* Blocked Apps Section */}
                <div>
                  <div className="mb-2.5 flex items-center justify-between px-1 text-[11px] font-semibold text-slate-300">
                    <span>{t.simulator.blockedSectionLabel}</span>
                    {isLocked && <Lock className="h-3 w-3 text-slate-400" />}
                  </div>

                  <div className="grid grid-cols-3 gap-y-3.5 gap-x-2">
                    {SIM_BLOCKED_IDS.map((id) => {
                      const isShaking = shakingApp === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => handleBlockedTap(id)}
                          className={`flex flex-col items-center gap-1.5 rounded-2xl py-1 transition-transform active:scale-95 ${
                            isShaking ? 'animate-app-shake' : ''
                          }`}
                        >
                          <div className="relative">
                            <SimBlockedGlyph id={id} locked={isLocked} />
                            {isLocked && (
                              <span
                                aria-hidden="true"
                                className="absolute -bottom-1 -end-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#162747] bg-red-600 text-white shadow-sm"
                              >
                                <Lock className="h-2.5 w-2.5" />
                              </span>
                            )}
                          </div>
                          <span className="max-w-[82px] truncate text-[11px] font-medium text-white/90">
                            {t.simulator.blockedApps[id]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Unlocked Toast (when user taps an app while lock is off) */}
              {unlockedToast && (
                <div className="my-2 rounded-xl bg-slate-900/90 px-3 py-2 text-center text-[11px] text-slate-200 border border-white/10">
                  {unlockedToast}
                </div>
              )}

              {/* Allowed Emergency & Study Tools Dock */}
              <div className="mt-3 rounded-3xl border border-white/12 bg-white/10 p-3 backdrop-blur-md">
                <div className="mb-2.5 flex items-center justify-between px-1 text-[11px] font-semibold text-emerald-300">
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" />
                    <span>{t.simulator.allowedSectionLabel}</span>
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-1.5">
                  {SIM_ALLOWED_IDS.map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => handleAllowedTap(id)}
                      className="flex flex-col items-center gap-1.5 rounded-xl py-1 transition-transform hover:bg-white/10 active:scale-95"
                    >
                      <SimAllowedGlyph id={id} />
                      <span className="max-w-[66px] truncate text-[10px] font-medium text-white/95">
                        {t.simulator.allowedApps[id]}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* INSIDE AN ALLOWED SIMULATOR APP */
            <div className="flex flex-1 flex-col overflow-hidden bg-[#F8FAFC] text-[#0F1D36] dark:bg-[#0F172A] dark:text-white">
              {/* Mini App Nav Bar */}
              <div className="flex items-center justify-between border-b border-slate-200 px-3 py-2.5 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setActiveInnerApp(null);
                    setCallingContact(null);
                  }}
                  className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2 text-xs font-semibold text-[#2563EB] hover:bg-blue-50 dark:text-[#60A5FA] dark:hover:bg-slate-800"
                >
                  <BackChevron className="h-4 w-4" />
                  <span>{t.simulator.backHomeBtn}</span>
                </button>
                <span className="text-xs font-bold truncate">
                  {t.simulator.allowedApps[activeInnerApp]}
                </span>
                <span className="w-12" aria-hidden="true" />
              </div>

              {/* 1. Emergency Dialer (Mom, Dad, 101 MDA) */}
              {activeInnerApp === 'emergency' && (
                <div className="flex-1 space-y-4 overflow-y-auto p-4">
                  {callingContact ? (
                    <div className="flex h-full flex-col items-center justify-center rounded-2xl bg-[#0F1D36] p-5 text-center text-white">
                      <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                        <Phone className="h-6 w-6" />
                      </div>
                      <p className="text-base font-bold">
                        {t.simulator.emergencyApp.calling(callingContact)}
                      </p>
                      <button
                        type="button"
                        onClick={() => setCallingContact(null)}
                        className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-red-600 px-6 py-2.5 text-xs font-bold text-white hover:bg-red-700"
                      >
                        <PhoneOff className="h-4 w-4" />
                        <span>{t.simulator.emergencyApp.endCall}</span>
                      </button>
                    </div>
                  ) : (
                    <>
                      <div>
                        <h3 className="text-sm font-bold">{t.simulator.emergencyApp.title}</h3>
                        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                          {t.simulator.emergencyApp.subtitle}
                        </p>
                      </div>

                      <div className="space-y-2.5">
                        {[
                          { label: t.simulator.emergencyApp.mom, accent: 'bg-emerald-600' },
                          { label: t.simulator.emergencyApp.dad, accent: 'bg-blue-600' },
                          { label: t.simulator.emergencyApp.mda, accent: 'bg-red-600' },
                        ].map((contact) => (
                          <button
                            key={contact.label}
                            type="button"
                            onClick={() => setCallingContact(contact.label)}
                            className="flex min-h-[54px] w-full items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold shadow-2xs transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-[#131E34] dark:hover:bg-slate-800"
                          >
                            <span>{contact.label}</span>
                            <span
                              className={`flex h-9 w-9 items-center justify-center rounded-full text-white ${contact.accent}`}
                            >
                              <Phone className="h-4 w-4" />
                            </span>
                          </button>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}

              {/* 2. Working Mini Calculator inside Phone */}
              {activeInnerApp === 'calculator' && (
                <div dir="ltr" className="flex flex-1 flex-col justify-between p-3.5">
                  <div className="rounded-2xl bg-[#0F1D36] p-3.5 text-right text-white">
                    <div className="font-mono-tabular min-h-[18px] truncate text-xs text-slate-400">
                      {calcExpr || ' '}
                    </div>
                    <div className="font-mono-tabular mt-1 truncate text-2xl font-bold">
                      {calcVal}
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-4 gap-1.5">
                    {[
                      'C', '(', ')', '÷',
                      '7', '8', '9', '×',
                      '4', '5', '6', '-',
                      '1', '2', '3', '+',
                    ].map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() => handleSimCalcKey(k)}
                        className={`font-mono-tabular flex h-11 items-center justify-center rounded-xl text-sm font-bold active:scale-95 ${
                          ['÷', '×', '-', '+'].includes(k)
                            ? 'bg-blue-100 text-blue-700 dark:bg-blue-950 dark:text-blue-300'
                            : k === 'C'
                              ? 'bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-white'
                              : 'bg-white text-[#0F1D36] border border-slate-200 dark:border-slate-700 dark:bg-[#131E34] dark:text-white'
                        }`}
                      >
                        {k}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => handleSimCalcKey('0')}
                      className="font-mono-tabular col-span-2 flex h-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-sm font-bold dark:border-slate-700 dark:bg-[#131E34]"
                    >
                      0
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSimCalcKey('.')}
                      className="font-mono-tabular flex h-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-sm font-bold dark:border-slate-700 dark:bg-[#131E34]"
                    >
                      .
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSimCalcKey('BACK')}
                      aria-label="Backspace"
                      className="flex h-11 items-center justify-center rounded-xl bg-slate-200 text-slate-700 dark:bg-slate-700 dark:text-white"
                    >
                      <Delete className="h-4 w-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleSimCalcKey('=')}
                    className="font-mono-tabular mt-2 flex h-11 w-full items-center justify-center rounded-xl bg-[#2563EB] text-lg font-bold text-white active:scale-95"
                  >
                    =
                  </button>
                </div>
              )}

              {/* 3. Homework Verification Camera App */}
              {activeInnerApp === 'camera' && (
                <div className="flex flex-1 flex-col items-center justify-center p-5 text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50 text-[#2563EB] dark:bg-blue-950/60 dark:text-[#60A5FA]">
                    <Camera className="h-8 w-8" />
                  </div>
                  <h3 className="text-sm font-bold">{t.simulator.cameraApp.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {isRealSessionLocked
                      ? t.simulator.cameraApp.activeHint
                      : t.simulator.cameraApp.idleHint}
                  </p>
                  {isRealSessionLocked ? (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveInnerApp(null);
                        onOpenPhotoVerify();
                      }}
                      className="mt-5 min-h-[44px] w-full rounded-xl bg-[#15805E] px-4 py-2.5 text-xs font-bold text-white"
                    >
                      {t.simulator.cameraApp.openVerifyBtn}
                    </button>
                  ) : (
                    <p className="mt-4 rounded-xl bg-slate-100 px-3 py-2 text-[11px] font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      {t.simulator.cameraApp.startStudyHint}
                    </p>
                  )}
                </div>
              )}

              {/* 4. Functional Bilingual Study Dictionary */}
              {activeInnerApp === 'dictionary' && (
                <div className="flex flex-1 flex-col overflow-hidden p-3.5">
                  <div className="relative mb-3">
                    <Search className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      value={dictQuery}
                      onChange={(e) => setDictQuery(e.target.value)}
                      placeholder={t.simulator.dictionaryApp.searchPlaceholder}
                      className="h-10 w-full rounded-xl border border-slate-200 bg-white ps-9 pe-3 text-xs focus:border-[#2563EB] focus:outline-none dark:border-slate-700 dark:bg-[#131E34] dark:text-white"
                    />
                  </div>

                  <div className="flex-1 space-y-2 overflow-y-auto no-scrollbar">
                    {filteredDict.length === 0 ? (
                      <p className="py-8 text-center text-xs text-slate-500">
                        {t.simulator.dictionaryApp.noResults}
                      </p>
                    ) : (
                      filteredDict.map((entry) => {
                        const primaryWord =
                          language === 'he'
                            ? entry.he
                            : language === 'ar'
                              ? entry.ar
                              : entry.en;
                        const secondaryWord =
                          language === 'en' ? entry.he : entry.en;
                        const def =
                          language === 'he'
                            ? entry.defHe
                            : language === 'ar'
                              ? entry.defAr
                              : entry.defEn;
                        return (
                          <div
                            key={entry.en}
                            className="rounded-xl border border-slate-200/90 bg-white p-3 dark:border-slate-800 dark:bg-[#131E34]"
                          >
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="text-xs font-bold text-[#0F1D36] dark:text-white">
                                {primaryWord}
                              </span>
                              <span className="text-[11px] font-medium text-[#2563EB] dark:text-[#60A5FA]">
                                {secondaryWord}
                              </span>
                            </div>
                            <p className="mt-1 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                              {def}
                            </p>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* OS-LEVEL BLOCKED APP POPUP OVERLAY INSIDE PHONE SCREEN */}
          {blockedPopupApp && (
            <div
              className="absolute inset-0 z-30 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
              onClick={(e) => {
                if (e.target === e.currentTarget) setBlockedPopupApp(null);
              }}
            >
              <div className="w-full rounded-3xl bg-white p-5 text-center text-[#0F1D36] shadow-2xl dark:bg-[#131E34] dark:text-white">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-red-50 text-red-600 dark:bg-red-950/60 dark:text-red-400">
                  <ShieldAlert className="h-6 w-6" />
                </div>
                <h4 className="text-base font-bold">
                  {t.simulator.blockedPopupTitle(t.simulator.blockedApps[blockedPopupApp])}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {t.simulator.blockedPopupBody}
                </p>

                {isRealSessionLocked && sessionConfig && (
                  <div
                    dir="ltr"
                    className="font-mono-tabular mt-3 rounded-xl bg-slate-100 py-1.5 text-sm font-bold text-[#0F1D36] dark:bg-[#0B1324] dark:text-white"
                  >
                    {formatHMS(remainingSeconds)}
                  </div>
                )}

                <div className="mt-4 flex flex-col gap-2">
                  {isRealSessionLocked && (
                    <button
                      type="button"
                      onClick={() => {
                        setBlockedPopupApp(null);
                        onOpenPhotoVerify();
                      }}
                      className="min-h-[42px] w-full rounded-xl bg-[#15805E] px-3 py-2 text-xs font-bold text-white hover:bg-[#116B4E]"
                    >
                      {t.simulator.blockedPopupVerifyBtn}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setBlockedPopupApp(null)}
                    className="min-h-[42px] w-full rounded-xl bg-slate-100 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
                  >
                    {t.simulator.blockedPopupDismissBtn}
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Bottom iOS Home Indicator Bar */}
          <div className="flex items-center justify-center bg-transparent py-2">
            <div className="h-1 w-28 rounded-full bg-white/35" aria-hidden="true" />
          </div>
        </div>
      </div>
    </aside>
  );
};
