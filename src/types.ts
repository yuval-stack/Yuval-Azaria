export type Language = 'he' | 'ar' | 'en';
export type ThemeMode = 'system' | 'light' | 'dark';
export type RingtoneId = 'radar' | 'reflection' | 'chimes' | 'beacon' | 'apex' | 'silk';
export type ScreenState = 'welcome' | 'setup' | 'focus' | 'alarm' | 'unlocked';
export type UnlockReason = 'timer' | 'photo';

export type AllowedAppId = 'phone' | 'whatsapp' | 'calculator' | 'clock' | 'ai_tools';
export type LockedAppId =
  | 'tiktok'
  | 'instagram'
  | 'youtube'
  | 'brawlstars'
  | 'roblox'
  | 'snapchat'
  | 'discord'
  | 'x';

export type SimBlockedAppId =
  | 'tiktok'
  | 'instagram'
  | 'whatsapp'
  | 'roblox'
  | 'youtube'
  | 'brawlstars';

export type SimAllowedAppId = 'emergency' | 'calculator' | 'camera' | 'dictionary';

export interface SessionConfig {
  hours: number;
  minutes: number;
  seconds: number;
  totalSeconds: number;
  exerciseGoal: number;
  requiredExercises: number;
}

export interface UploadedPage {
  id: string;
  dataUrl: string;
  mimeType: string;
  base64: string;
  fileName: string;
}

export interface VerificationResult {
  isStudyWork: boolean;
  detectedExercises: number;
  requiredExercises: number;
  targetExercises: number;
  verified: boolean;
  summaryNote: string;
  isDemo?: boolean;
}

export interface CompletionSummary {
  unlockReason: UnlockReason;
  plannedDurationSeconds: number;
  actualStudySeconds: number;
  exerciseGoal: number;
  exercisesCompleted: number;
  requiredExercises: number;
  verifiedNote?: string;
  distractionAttempts?: number;
  penaltyMinutesAdded?: number;
}
