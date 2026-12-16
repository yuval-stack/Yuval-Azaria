import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowLeft, Lock, ShieldAlert } from 'lucide-react';
import { formatHMS, TranslationSchema } from '../i18n/translations';

const HOLD_DURATION_MS = 3000;

interface LeaveWarningModalProps {
  open: boolean;
  t: TranslationSchema;
  remainingSeconds: number;
  distractionCount: number;
  lastPenaltyAdded: boolean;
  onBackToStudying: () => void;
  onConfirmGiveUp: () => void;
}

export const LeaveWarningModal: React.FC<LeaveWarningModalProps> = ({
  open,
  t,
  remainingSeconds,
  distractionCount,
  lastPenaltyAdded,
  onBackToStudying,
  onConfirmGiveUp,
}) => {
  const [isHolding, setIsHolding] = useState(false);
  const [holdProgress, setHoldProgress] = useState(0); // 0..1
  const holdStartRef = useRef<number | null>(null);
  const rafRef = useRef<number | null>(null);
  const completedRef = useRef(false);

  const stopHold = useCallback(() => {
    setIsHolding(false);
    holdStartRef.current = null;
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (!completedRef.current) {
      setHoldProgress(0);
    }
  }, []);

  useEffect(() => {
    if (!open) {
      completedRef.current = false;
      stopHold();
    }
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [open, stopHold]);

  const startHold = useCallback(() => {
    if (holdStartRef.current !== null) return;
    completedRef.current = false;
    setIsHolding(true);
    holdStartRef.current = performance.now();

    const tick = (now: number) => {
      if (holdStartRef.current === null) return;
      const elapsed = now - holdStartRef.current;
      const pct = Math.min(1, elapsed / HOLD_DURATION_MS);
      setHoldProgress(pct);

      if (pct >= 1) {
        completedRef.current = true;
        holdStartRef.current = null;
        setIsHolding(false);
        rafRef.current = null;
        onConfirmGiveUp();
        return;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [onConfirmGiveUp]);

  if (!open) return null;

  const DirectionArrow = t.dir === 'rtl' ? ArrowLeft : ArrowRight;
  const secondsLeftHolding = Math.max(0.1, (1 - holdProgress) * (HOLD_DURATION_MS / 1000)).toFixed(1);

  return (
    <div
      className="animate-red-border-pulse fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-md"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="leave-warning-title"
      aria-describedby="leave-warning-desc"
    >
      <div className="w-full max-w-md rounded-3xl border border-red-200/80 bg-white p-6 text-center text-[#0F1D36] shadow-2xl sm:p-8 dark:border-red-900/70 dark:bg-[#131E34] dark:text-white">
        {/* Shaking Padlock Emblem */}
        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-red-50 text-red-600 ring-4 ring-red-100 dark:bg-red-950/60 dark:text-red-400 dark:ring-red-900/40">
          <Lock className="animate-padlock-shake h-9 w-9 stroke-[2.25]" />
        </div>

        <h2
          id="leave-warning-title"
          className="text-2xl font-bold tracking-tight text-[#0F1D36] dark:text-white"
          style={{ textWrap: 'balance' }}
        >
          {t.strictLock.modalTitle}
        </h2>

        <p
          id="leave-warning-desc"
          className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300"
        >
          {t.strictLock.modalBody}
        </p>

        {/* Live Remaining Time & Distraction Metadata */}
        <div className="mt-5 flex items-center justify-center gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-xs dark:bg-[#0B1324]">
          <span className="text-slate-500 dark:text-slate-400">
            {t.strictLock.modalTimeRemainingLabel}:
          </span>
          <span
            dir="ltr"
            className="font-mono-tabular text-base font-bold text-[#0F1D36] dark:text-white"
          >
            {formatHMS(remainingSeconds)}
          </span>
          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
            ·
          </span>
          <span className="font-semibold text-red-600 dark:text-red-400">
            {t.strictLock.distractionCounterLabel}: {distractionCount}
          </span>
        </div>

        {lastPenaltyAdded && (
          <div className="mt-3 flex items-center justify-center gap-1.5 rounded-xl bg-red-50 px-3 py-2 text-xs font-bold text-red-700 dark:bg-red-950/50 dark:text-red-300">
            <ShieldAlert className="h-4 w-4 shrink-0" />
            <span>{t.strictLock.penaltyApplied}</span>
          </div>
        )}

        {/* Primary CTA: Back to Studying */}
        <button
          type="button"
          onClick={onBackToStudying}
          className="mt-6 flex min-h-[54px] w-full items-center justify-center gap-2 rounded-2xl bg-[#15805E] px-6 py-3.5 text-base font-bold text-white shadow-md shadow-emerald-900/15 transition-all hover:bg-[#116B4E] active:scale-[0.98] dark:bg-[#10B981] dark:text-[#06281E] dark:hover:bg-[#34D399]"
        >
          <span>{t.strictLock.modalBackBtn}</span>
          <DirectionArrow className="h-5 w-5 shrink-0" />
        </button>

        {/* Subtle Secondary Hold-for-3-Seconds Quit Control */}
        <div className="mt-5 border-t border-slate-100 pt-4 dark:border-slate-800">
          <button
            type="button"
            onPointerDown={(e) => {
              e.preventDefault();
              startHold();
            }}
            onPointerUp={stopHold}
            onPointerLeave={stopHold}
            onPointerCancel={stopHold}
            onKeyDown={(e) => {
              if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) {
                e.preventDefault();
                startHold();
              }
            }}
            onKeyUp={(e) => {
              if (e.key === ' ' || e.key === 'Enter') {
                e.preventDefault();
                stopHold();
              }
            }}
            onContextMenu={(e) => e.preventDefault()}
            className="relative min-h-[44px] w-full overflow-hidden rounded-xl border border-slate-200/90 bg-slate-50/70 px-4 py-2.5 text-xs font-medium text-slate-500 select-none touch-none transition-colors hover:border-red-200 hover:text-red-600 dark:border-slate-800 dark:bg-[#0B1324] dark:text-slate-400 dark:hover:border-red-900/70 dark:hover:text-red-400"
          >
            {/* Smooth 3-second progress bar fill */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 start-0 bg-red-500/20 dark:bg-red-500/30"
              style={{ width: `${Math.round(holdProgress * 100)}%` }}
            />
            <span className="relative z-10 flex items-center justify-center gap-2">
              {isHolding
                ? t.strictLock.modalHoldingProgress(secondsLeftHolding)
                : t.strictLock.modalGiveUpBtn}
            </span>
          </button>

          <p className="mt-2 text-[11px] text-slate-400 dark:text-slate-500">
            {t.strictLock.modalHoldHint}
          </p>
        </div>
      </div>
    </div>
  );
};
