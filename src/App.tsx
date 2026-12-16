import { useCallback, useEffect, useRef, useState } from 'react';
import { Settings, Smartphone } from 'lucide-react';
import {
  AllowedAppId,
  CompletionSummary,
  Language,
  LockedAppId,
  RingtoneId,
  ScreenState,
  SessionConfig,
  ThemeMode,
  VerificationResult,
} from './types';
import { TRANSLATIONS } from './i18n/translations';
import { alarmAudio } from './utils/alarmAudio';
import { StudyBackgroundPattern } from './components/StudyBackgroundPattern';
import { LockStudinLogo } from './components/AppIcons';
import { SettingsDrawer } from './components/SettingsDrawer';
import { WelcomeScreen } from './components/WelcomeScreen';
import { SessionSetupScreen } from './components/SessionSetupScreen';
import { ActiveFocusScreen } from './components/ActiveFocusScreen';
import { AllowedAppModal, LockedAppModal } from './components/AllowedAppModals';
import { PhotoVerificationModal } from './components/PhotoVerificationModal';
import { AlarmRingingView, UnlockedSummaryView } from './components/CompletionScreen';
import { PhoneSimulator } from './components/PhoneSimulator';
import { LeaveWarningModal } from './components/LeaveWarningModal';

const STORAGE_LANG = 'lockstudin_lang';
const STORAGE_THEME = 'lockstudin_theme';
const STORAGE_RINGTONE = 'lockstudin_ringtone';
const STORAGE_STRICT_PENALTY = 'lockstudin_strict_penalty';

function readStoredLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_LANG);
    if (saved === 'he' || saved === 'ar' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'he';
}

function readStoredTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(STORAGE_THEME);
    if (saved === 'system' || saved === 'light' || saved === 'dark') return saved;
  } catch {
    // ignore storage errors
  }
  return 'system';
}

function readStoredRingtone(): RingtoneId {
  try {
    const saved = localStorage.getItem(STORAGE_RINGTONE);
    if (
      saved === 'radar' ||
      saved === 'reflection' ||
      saved === 'chimes' ||
      saved === 'beacon' ||
      saved === 'apex' ||
      saved === 'silk'
    ) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'reflection';
}

function readStoredStrictPenalty(): boolean {
  try {
    return localStorage.getItem(STORAGE_STRICT_PENALTY) === 'true';
  } catch {
    return false;
  }
}

export default function App() {
  const [language, setLanguage] = useState<Language>(readStoredLanguage);
  const [themeMode, setThemeMode] = useState<ThemeMode>(readStoredTheme);
  const [ringtone, setRingtone] = useState<RingtoneId>(readStoredRingtone);
  const [strictPenaltyMode, setStrictPenaltyMode] = useState<boolean>(readStoredStrictPenalty);

  const [screen, setScreen] = useState<ScreenState>('welcome');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [focusRingtoneInSettings, setFocusRingtoneInSettings] = useState(false);
  const [simulatorMode, setSimulatorMode] = useState(false);

  // Active study session state
  const [sessionConfig, setSessionConfig] = useState<SessionConfig | null>(null);
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [selfCompleted, setSelfCompleted] = useState(0);

  // Strict Tab-Lock & Leave Detection state
  const [distractionCount, setDistractionCount] = useState(0);
  const [penaltyMinutesAdded, setPenaltyMinutesAdded] = useState(0);
  const [lastPenaltyAdded, setLastPenaltyAdded] = useState(false);
  const [focusBrokenBannerVisible, setFocusBrokenBannerVisible] = useState(false);
  const [leaveModalOpen, setLeaveModalOpen] = useState(false);
  const [redFlashKey, setRedFlashKey] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Modals during focus session
  const [photoModalOpen, setPhotoModalOpen] = useState(false);
  const [tappedLockedApp, setTappedLockedApp] = useState<LockedAppId | null>(null);
  const [openAllowedApp, setOpenAllowedApp] = useState<AllowedAppId | null>(null);

  // Completion summary
  const [completionSummary, setCompletionSummary] = useState<CompletionSummary | null>(null);

  const endTimestampRef = useRef<number | null>(null);
  const lastDistractionTsRef = useRef<number>(0);
  const suppressLeaveUntilRef = useRef<number>(0);

  const t = TRANSLATIONS[language];

  const requestFullscreenSafe = useCallback(() => {
    try {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    } catch {
      // ignore fullscreen restrictions in embedded frames
    }
  }, []);

  const exitFullscreenSafe = useCallback(() => {
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    } catch {
      // ignore
    }
  }, []);

  // Track Fullscreen API state
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  // Sync HTML lang & dir (RTL for Hebrew & Arabic, LTR for English)
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = t.dir;
    try {
      localStorage.setItem(STORAGE_LANG, language);
    } catch {
      // ignore
    }
  }, [language, t.dir]);

  // Adaptive System + Manual Light/Dark Mode
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const applyTheme = () => {
      const shouldBeDark =
        themeMode === 'dark' || (themeMode === 'system' && mediaQuery.matches);
      document.documentElement.classList.toggle('dark', shouldBeDark);
    };

    applyTheme();
    try {
      localStorage.setItem(STORAGE_THEME, themeMode);
    } catch {
      // ignore
    }

    const listener = () => {
      if (themeMode === 'system') applyTheme();
    };
    mediaQuery.addEventListener('change', listener);
    return () => mediaQuery.removeEventListener('change', listener);
  }, [themeMode]);

  // Persist ringtone & strict penalty selection
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_RINGTONE, ringtone);
    } catch {
      // ignore
    }
  }, [ringtone]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_STRICT_PENALTY, String(strictPenaltyMode));
    } catch {
      // ignore
    }
  }, [strictPenaltyMode]);

  // Record a Distraction Attempt (visual red flash, pulsing border modal, urgent sound, optional +5m penalty)
  const recordDistractionAttempt = useCallback(() => {
    const now = Date.now();
    // Debounce simultaneous blur + visibilitychange firing together
    if (now - lastDistractionTsRef.current < 1200) return;
    lastDistractionTsRef.current = now;

    setDistractionCount((prev) => prev + 1);
    setRedFlashKey((prev) => prev + 1);
    setFocusBrokenBannerVisible(true);
    setLeaveModalOpen(true);
    alarmAudio.playDistractionAlert();

    if (strictPenaltyMode) {
      const penaltySec = 300; // +5 minutes
      if (endTimestampRef.current !== null) {
        endTimestampRef.current += penaltySec * 1000;
      }
      setRemainingSeconds((prev) => prev + penaltySec);
      setSessionConfig((prev) =>
        prev ? { ...prev, totalSeconds: prev.totalSeconds + penaltySec } : prev
      );
      setPenaltyMinutesAdded((prev) => prev + 5);
      setLastPenaltyAdded(true);
    } else {
      setLastPenaltyAdded(false);
    }
  }, [strictPenaltyMode]);

  const recordDistractionRef = useRef(recordDistractionAttempt);
  useEffect(() => {
    recordDistractionRef.current = recordDistractionAttempt;
  }, [recordDistractionAttempt]);

  // Browser-level Exit Confirmation (beforeunload) & Back-Button Guard (popstate) — active strictly while locked
  useEffect(() => {
    if (screen !== 'focus') return;

    try {
      window.history.pushState({ lockstudinFocusGuard: true }, '', window.location.href);
    } catch {
      // ignore history restrictions in sandboxed frames
    }

    const handlePopState = () => {
      try {
        window.history.pushState({ lockstudinFocusGuard: true }, '', window.location.href);
      } catch {
        // ignore
      }
      recordDistractionRef.current();
    };

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      e.preventDefault();
      e.returnValue = '';
    };

    window.addEventListener('popstate', handlePopState);
    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [screen]);

  // Tab-Switch & App-Minimize Detection (visibilitychange & blur)
  useEffect(() => {
    if (screen !== 'focus') return;

    const handleVisibilityChange = () => {
      if (document.hidden) {
        if (photoModalOpen || Date.now() < suppressLeaveUntilRef.current) return;
        recordDistractionRef.current();
      }
    };

    const handleWindowBlur = () => {
      if (photoModalOpen || Date.now() < suppressLeaveUntilRef.current) return;
      recordDistractionRef.current();
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleWindowBlur);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleWindowBlur);
    };
  }, [screen, photoModalOpen]);

  // Accurate countdown timer while in Focus screen
  useEffect(() => {
    if (screen !== 'focus' || !sessionConfig || endTimestampRef.current === null) {
      return;
    }

    const tick = () => {
      if (endTimestampRef.current === null) return;
      const msLeft = endTimestampRef.current - Date.now();
      const secsLeft = Math.max(0, Math.ceil(msLeft / 1000));
      setRemainingSeconds(secsLeft);

      if (secsLeft <= 0) {
        endTimestampRef.current = null;
        setPhotoModalOpen(false);
        setLeaveModalOpen(false);
        setFocusBrokenBannerVisible(false);
        setTappedLockedApp(null);
        setOpenAllowedApp(null);
        setScreen('alarm');
        alarmAudio.startAlarmLoop(ringtone);
      }
    };

    tick();
    const intervalId = window.setInterval(tick, 250);
    return () => window.clearInterval(intervalId);
  }, [screen, sessionConfig, ringtone]);

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      alarmAudio.stop();
    };
  }, []);

  const openSettings = (focusRingtone = false) => {
    setFocusRingtoneInSettings(focusRingtone);
    setSettingsOpen(true);
  };

  const handleStartSession = (config: SessionConfig) => {
    alarmAudio.unlock();
    alarmAudio.stop();
    requestFullscreenSafe();
    setSessionConfig(config);
    setRemainingSeconds(config.totalSeconds);
    setSelfCompleted(0);
    setDistractionCount(0);
    setPenaltyMinutesAdded(0);
    setLastPenaltyAdded(false);
    setFocusBrokenBannerVisible(false);
    setLeaveModalOpen(false);
    setCompletionSummary(null);
    setPhotoModalOpen(false);
    setTappedLockedApp(null);
    setOpenAllowedApp(null);
    lastDistractionTsRef.current = 0;
    endTimestampRef.current = Date.now() + config.totalSeconds * 1000;
    setScreen('focus');
  };

  const handleStopAlarmAndUnlock = () => {
    alarmAudio.stop();
    exitFullscreenSafe();
    if (sessionConfig) {
      setCompletionSummary({
        unlockReason: 'timer',
        plannedDurationSeconds: sessionConfig.totalSeconds,
        actualStudySeconds: sessionConfig.totalSeconds,
        exerciseGoal: sessionConfig.exerciseGoal,
        exercisesCompleted: selfCompleted,
        requiredExercises: sessionConfig.requiredExercises,
        distractionAttempts: distractionCount,
        penaltyMinutesAdded,
      });
    }
    setScreen('unlocked');
  };

  const handlePhotoVerifiedUnlock = (result: VerificationResult) => {
    alarmAudio.stop();
    exitFullscreenSafe();
    endTimestampRef.current = null;
    setPhotoModalOpen(false);
    setTappedLockedApp(null);
    setOpenAllowedApp(null);

    if (sessionConfig) {
      const actualStudySeconds = Math.max(1, sessionConfig.totalSeconds - remainingSeconds);
      const completedCount = Math.min(
        sessionConfig.exerciseGoal,
        Math.max(selfCompleted, result.detectedExercises)
      );
      setCompletionSummary({
        unlockReason: 'photo',
        plannedDurationSeconds: sessionConfig.totalSeconds,
        actualStudySeconds,
        exerciseGoal: sessionConfig.exerciseGoal,
        exercisesCompleted: completedCount,
        requiredExercises: sessionConfig.requiredExercises,
        verifiedNote: result.summaryNote,
        distractionAttempts: distractionCount,
        penaltyMinutesAdded,
      });
    }
    setScreen('unlocked');
  };

  const handleCancelActiveSession = () => {
    alarmAudio.stop();
    exitFullscreenSafe();
    endTimestampRef.current = null;
    setPhotoModalOpen(false);
    setLeaveModalOpen(false);
    setTappedLockedApp(null);
    setOpenAllowedApp(null);
    setFocusBrokenBannerVisible(false);
    setScreen('setup');
  };

  const handleStartNewSession = () => {
    alarmAudio.stop();
    exitFullscreenSafe();
    endTimestampRef.current = null;
    setLeaveModalOpen(false);
    setCompletionSummary(null);
    setScreen('setup');
  };

  const handleDismissFocusBanner = () => {
    setFocusBrokenBannerVisible(false);
    setLeaveModalOpen(false);
    requestFullscreenSafe();
  };

  const handleBeforeFilePicker = () => {
    // Give 30 seconds grace window so OS file picker blur never triggers distraction alert
    suppressLeaveUntilRef.current = Date.now() + 30000;
  };

  const isRealSessionLocked = screen === 'focus' || screen === 'alarm';

  return (
    <div
      dir={t.dir}
      className="relative min-h-dvh bg-[#F5F7FB] text-[#0F1D36] transition-colors duration-200 dark:bg-[#0B1324] dark:text-[#F1F5F9]"
    >
      {/* Subtle Study-Themed Vector Watermark Pattern */}
      <StudyBackgroundPattern />

      {/* Visual Red Warning Flash Overlay when Focus is Broken */}
      {redFlashKey > 0 && (
        <div
          key={redFlashKey}
          aria-hidden="true"
          className="animate-distraction-flash pointer-events-none fixed inset-0 z-50 border-[10px] border-red-600 bg-red-600/30"
        />
      )}

      {/* Main Content Wrapper above pattern */}
      <div className="relative z-10 flex min-h-dvh flex-col">
        {/* Clean Compact Sticky Top Header */}
        <header className="sticky top-0 z-30 border-b border-slate-200/75 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#0B1324]/85">
          <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-2 px-3 sm:gap-4 sm:px-6">
            {/* Brand Zone: Single-line Logo + Wordmark */}
            <button
              type="button"
              onClick={() => {
                if (screen !== 'focus' && screen !== 'alarm') {
                  setScreen('welcome');
                }
              }}
              className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] rounded-lg"
            >
              <LockStudinLogo className="h-8 w-8 shrink-0" />
              <span className="text-lg font-bold tracking-tight text-[#0F1D36] dark:text-white">
                {t.appName}
              </span>
            </button>

            {/* Right/End Controls: Simulator Mode Toggle + Settings Gear */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                aria-pressed={simulatorMode}
                onClick={() => setSimulatorMode((prev) => !prev)}
                className={`inline-flex min-h-[40px] items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-all sm:px-3.5 sm:text-xs ${
                  simulatorMode
                    ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-sm hover:bg-[#1D4ED8]'
                    : 'border-slate-200/90 bg-white/90 text-slate-700 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700/80 dark:bg-[#131E34] dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <Smartphone className="h-4 w-4 shrink-0" />
                <span className="hidden sm:inline">{t.header.simulatorToggleFull}</span>
                <span className="sm:hidden">{t.header.simulatorToggleShort}</span>
              </button>

              <button
                type="button"
                onClick={() => openSettings(false)}
                aria-label={t.header.settingsAria}
                className="flex min-h-[40px] min-w-[40px] items-center justify-center rounded-xl border border-slate-200/80 bg-white/90 text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-[#0F1D36] dark:border-slate-700/80 dark:bg-[#131E34] dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800"
              >
                <Settings className="h-5 w-5" />
              </button>
            </div>
          </div>
        </header>

        {/* Active Screen Stage + Optional Side-by-Side Phone Home-Screen Simulator */}
        <main
          className={
            simulatorMode
              ? 'mx-auto flex w-full max-w-[1400px] flex-1 flex-col gap-6 px-2 py-4 lg:flex-row lg:items-start lg:px-6'
              : 'flex-1'
          }
        >
          {/* Mobile Simulator appears at top when toggled on small viewports; sticky side panel on desktop */}
          {simulatorMode && (
            <div className="order-1 shrink-0 px-2 pt-2 lg:order-2 lg:sticky lg:top-20 lg:w-[370px] lg:px-0 lg:pt-4">
              <PhoneSimulator
                t={t}
                language={language}
                isRealSessionLocked={isRealSessionLocked}
                remainingSeconds={remainingSeconds}
                sessionConfig={sessionConfig}
                onOpenPhotoVerify={() => {
                  if (screen === 'focus') setPhotoModalOpen(true);
                }}
                onClose={() => setSimulatorMode(false)}
              />
            </div>
          )}

          <div className={simulatorMode ? 'order-2 min-w-0 flex-1 lg:order-1' : 'w-full'}>
            {screen === 'welcome' && (
              <WelcomeScreen
                t={t}
                ringtone={ringtone}
                onStart={() => setScreen('setup')}
                onOpenRingtoneSettings={() => openSettings(true)}
              />
            )}

            {screen === 'setup' && (
              <SessionSetupScreen
                t={t}
                ringtone={ringtone}
                initialHours={sessionConfig?.hours ?? 0}
                initialMinutes={sessionConfig?.minutes ?? 25}
                initialSeconds={sessionConfig?.seconds ?? 0}
                initialExercises={sessionConfig?.exerciseGoal ?? 10}
                onBack={() => setScreen('welcome')}
                onOpenRingtoneSettings={() => openSettings(true)}
                onStartSession={handleStartSession}
              />
            )}

            {screen === 'focus' && sessionConfig && (
              <ActiveFocusScreen
                t={t}
                config={sessionConfig}
                remainingSeconds={remainingSeconds}
                ringtone={ringtone}
                selfCompleted={selfCompleted}
                distractionCount={distractionCount}
                focusBrokenBannerVisible={focusBrokenBannerVisible}
                lastPenaltyAdded={lastPenaltyAdded}
                penaltyMinutesAdded={penaltyMinutesAdded}
                strictPenaltyMode={strictPenaltyMode}
                isFullscreen={isFullscreen}
                onSelfCompletedChange={setSelfCompleted}
                onOpenPhotoVerify={() => setPhotoModalOpen(true)}
                onTapLockedApp={(id) => setTappedLockedApp(id)}
                onTapAllowedApp={(id) => setOpenAllowedApp(id)}
                onDismissFocusBanner={handleDismissFocusBanner}
                onEnterFullscreen={requestFullscreenSafe}
                onTestLeaveAlert={recordDistractionAttempt}
              />
            )}

            {screen === 'alarm' && (
              <AlarmRingingView
                ringtone={ringtone}
                t={t}
                onStopAlarm={handleStopAlarmAndUnlock}
              />
            )}

            {screen === 'unlocked' && completionSummary && (
              <UnlockedSummaryView
                summary={completionSummary}
                t={t}
                onStartNewSession={handleStartNewSession}
              />
            )}
          </div>
        </main>
      </div>

      {/* Settings Drawer (Language, Theme, Strict Penalty Toggle, Alarm Ringtones) */}
      <SettingsDrawer
        open={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        focusRingtoneSection={focusRingtoneInSettings}
        language={language}
        onLanguageChange={setLanguage}
        themeMode={themeMode}
        onThemeChange={setThemeMode}
        ringtone={ringtone}
        onRingtoneChange={setRingtone}
        strictPenaltyMode={strictPenaltyMode}
        onStrictPenaltyChange={setStrictPenaltyMode}
        t={t}
        isSessionActive={screen === 'focus'}
        onCancelSession={handleCancelActiveSession}
      />

      {/* Screen 4: Multi-Page Photo Proof & AI Verification Modal */}
      {sessionConfig && (
        <PhotoVerificationModal
          open={photoModalOpen}
          config={sessionConfig}
          language={language}
          t={t}
          onClose={() => setPhotoModalOpen(false)}
          onVerifiedUnlock={handlePhotoVerifiedUnlock}
          onBeforeFilePicker={handleBeforeFilePicker}
        />
      )}

      {/* Calm Locked App Shield Overlay */}
      {sessionConfig && (
        <LockedAppModal
          appId={tappedLockedApp}
          remainingSeconds={remainingSeconds}
          requiredExercises={sessionConfig.requiredExercises}
          t={t}
          onClose={() => setTappedLockedApp(null)}
          onGoToPhotoVerify={() => setPhotoModalOpen(true)}
        />
      )}

      {/* Interactive Allowed App Modals (Calculator, Phone, WhatsApp, Clock, AI Study Helpers) */}
      <AllowedAppModal
        appId={openAllowedApp}
        remainingSeconds={remainingSeconds}
        ringtone={ringtone}
        t={t}
        onClose={() => setOpenAllowedApp(null)}
      />

      {/* Full-Screen Tab-Switch / Exit-Prevention Warning Modal with 3s Hold-to-Quit */}
      <LeaveWarningModal
        open={leaveModalOpen && screen === 'focus'}
        t={t}
        remainingSeconds={remainingSeconds}
        distractionCount={distractionCount}
        lastPenaltyAdded={lastPenaltyAdded}
        onBackToStudying={handleDismissFocusBanner}
        onConfirmGiveUp={handleCancelActiveSession}
      />
    </div>
  );
}
