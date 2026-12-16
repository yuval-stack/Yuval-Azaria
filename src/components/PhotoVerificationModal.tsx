import React, { useRef, useState } from 'react';
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  ImagePlus,
  Loader2,
  Plus,
  ShieldCheck,
  Trash2,
  X,
} from 'lucide-react';
import { Language, SessionConfig, UploadedPage, VerificationResult } from '../types';
import { TranslationSchema } from '../i18n/translations';

type VerifyMode = 'real' | 'demo_approve' | 'demo_reject';

interface PhotoVerificationModalProps {
  open: boolean;
  config: SessionConfig;
  language: Language;
  t: TranslationSchema;
  onClose: () => void;
  onVerifiedUnlock: (result: VerificationResult) => void;
  onBeforeFilePicker?: () => void;
}

/** Compress & normalize image files so multi-page mobile uploads are crisp and lightweight */
async function readFileAsCompressedPage(file: File): Promise<UploadedPage> {
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.readAsDataURL(file);
  });

  // Downscale very large photos cleanly to <= 1400px
  const compressed = await new Promise<{ dataUrl: string; mimeType: string }>((resolve) => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 1400;
      let { width, height } = img;
      if (width <= maxDim && height <= maxDim) {
        resolve({ dataUrl, mimeType: file.type || 'image/jpeg' });
        return;
      }
      const scale = maxDim / Math.max(width, height);
      width = Math.round(width * scale);
      height = Math.round(height * scale);
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve({ dataUrl, mimeType: file.type || 'image/jpeg' });
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      const jpegUrl = canvas.toDataURL('image/jpeg', 0.82);
      resolve({ dataUrl: jpegUrl, mimeType: 'image/jpeg' });
    };
    img.onerror = () => resolve({ dataUrl, mimeType: file.type || 'image/jpeg' });
    img.src = dataUrl;
  });

  const base64 = compressed.dataUrl.split(',')[1] || '';
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    dataUrl: compressed.dataUrl,
    mimeType: compressed.mimeType,
    base64,
    fileName: file.name || 'notebook-page.jpg',
  };
}

export const PhotoVerificationModal: React.FC<PhotoVerificationModalProps> = ({
  open,
  config,
  language,
  t,
  onClose,
  onVerifiedUnlock,
  onBeforeFilePicker,
}) => {
  const [pages, setPages] = useState<UploadedPage[]>([]);
  const [verifyMode, setVerifyMode] = useState<VerifyMode>('real');
  const [isVerifying, setIsVerifying] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const galleryInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  const handleFilesSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    e.target.value = '';
    if (files.length === 0) return;

    setErrorMsg(null);
    setResult(null);

    try {
      const remainingSlots = Math.max(0, 6 - pages.length);
      const toProcess = files.slice(0, remainingSlots);
      const processed = await Promise.all(toProcess.map(readFileAsCompressedPage));
      setPages((prev) => [...prev, ...processed]);
    } catch {
      setErrorMsg('Failed to process selected photo.');
    }
  };

  const removePage = (id: string) => {
    setPages((prev) => prev.filter((p) => p.id !== id));
    setResult(null);
    setErrorMsg(null);
  };

  const handleVerify = async () => {
    setErrorMsg(null);
    setResult(null);

    // Demo Quick-Verify paths for effortless testing
    if (verifyMode === 'demo_approve') {
      setIsVerifying(true);
      await new Promise((r) => setTimeout(r, 700));
      const detected = Math.min(config.exerciseGoal, config.requiredExercises + 1);
      const demoRes: VerificationResult = {
        isStudyWork: true,
        detectedExercises: detected,
        requiredExercises: config.requiredExercises,
        targetExercises: config.exerciseGoal,
        verified: true,
        summaryNote: t.verify.verifiedDesc(detected, config.requiredExercises),
        isDemo: true,
      };
      setIsVerifying(false);
      setResult(demoRes);
      return;
    }

    if (verifyMode === 'demo_reject') {
      setIsVerifying(true);
      await new Promise((r) => setTimeout(r, 700));
      const detected = Math.max(1, config.requiredExercises - 2);
      const safeDetected = detected >= config.requiredExercises ? 0 : detected;
      const more = Math.max(1, config.requiredExercises - safeDetected);
      const demoRes: VerificationResult = {
        isStudyWork: true,
        detectedExercises: safeDetected,
        requiredExercises: config.requiredExercises,
        targetExercises: config.exerciseGoal,
        verified: false,
        summaryNote: t.verify.insufficientDesc(safeDetected, config.requiredExercises, more),
        isDemo: true,
      };
      setIsVerifying(false);
      setResult(demoRes);
      return;
    }

    // Real AI verification via Express -> Gemini 4 Hydrogen
    if (pages.length === 0) return;

    setIsVerifying(true);
    try {
      const response = await fetch('/api/verify-exercises', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          images: pages.map((p) => ({ mimeType: p.mimeType, data: p.base64 })),
          targetExercises: config.exerciseGoal,
          requiredExercises: config.requiredExercises,
          language,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || 'Verification request failed');
      }

      const verifiedResult: VerificationResult = {
        isStudyWork: Boolean(data.isStudyWork),
        detectedExercises: Number(data.detectedExercises) || 0,
        requiredExercises: config.requiredExercises,
        targetExercises: config.exerciseGoal,
        verified: Boolean(data.verified),
        summaryNote: String(data.summaryNote || ''),
      };

      setResult(verifiedResult);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Unknown verification error';
      setErrorMsg(msg);
    } finally {
      setIsVerifying(false);
    }
  };

  const canSubmit = !isVerifying && (verifyMode !== 'real' || pages.length > 0);
  const moreNeeded = result
    ? Math.max(1, result.requiredExercises - result.detectedExercises)
    : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label={t.verify.modalTitle}
      onClick={(e) => {
        if (e.target === e.currentTarget && !isVerifying) onClose();
      }}
    >
      <div className="flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl bg-white text-[#0F1D36] shadow-2xl sm:max-w-xl sm:rounded-3xl dark:bg-[#131E34] dark:text-white">
        {/* Hidden inputs for multi-page gallery upload & camera capture */}
        <input
          ref={galleryInputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={handleFilesSelected}
        />
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="environment"
          className="hidden"
          onChange={handleFilesSelected}
        />

        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-slate-200/80 px-5 py-4 dark:border-slate-700/80">
          <div>
            <h2 className="text-lg font-bold tracking-tight">{t.verify.modalTitle}</h2>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {t.verify.modalSubtitle(config.requiredExercises, config.exerciseGoal)}
            </p>
          </div>
          <button
            type="button"
            disabled={isVerifying}
            onClick={onClose}
            aria-label={t.allowedModals.close}
            className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 disabled:opacity-40 dark:text-slate-400 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 space-y-5 overflow-y-auto px-5 py-5">
          {/* Upload & Camera Actions */}
          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              disabled={isVerifying || pages.length >= 6}
              onClick={() => {
                onBeforeFilePicker?.();
                cameraInputRef.current?.click();
              }}
              className="flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-[#0F1D36] transition-colors hover:border-[#2563EB] hover:bg-blue-50/50 disabled:opacity-45 dark:border-slate-700 dark:bg-[#0B1324] dark:text-white dark:hover:border-[#60A5FA]"
            >
              <Camera className="h-4.5 w-4.5 text-[#2563EB] dark:text-[#60A5FA]" />
              <span className="truncate">{t.verify.takePhoto}</span>
            </button>

            <button
              type="button"
              disabled={isVerifying || pages.length >= 6}
              onClick={() => {
                onBeforeFilePicker?.();
                galleryInputRef.current?.click();
              }}
              className="flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-[#0F1D36] transition-colors hover:border-[#2563EB] hover:bg-blue-50/50 disabled:opacity-45 dark:border-slate-700 dark:bg-[#0B1324] dark:text-white dark:hover:border-[#60A5FA]"
            >
              <ImagePlus className="h-4.5 w-4.5 text-[#2563EB] dark:text-[#60A5FA]" />
              <span className="truncate">{t.verify.addFromGallery}</span>
            </button>
          </div>

          {/* Multi-Page Thumbnails Grid or Empty State */}
          {pages.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 px-5 py-8 text-center dark:border-slate-700 dark:bg-[#0B1324]/70">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-[#2563EB] dark:bg-blue-950/60 dark:text-[#60A5FA]">
                <Camera className="h-6 w-6" />
              </div>
              <p className="text-sm font-semibold text-[#0F1D36] dark:text-white">
                {t.verify.emptyDropTitle}
              </p>
              <p className="mx-auto mt-1 max-w-sm text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                {t.verify.emptyDropSubtitle}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {pages.map((page, index) => (
                <div
                  key={page.id}
                  className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 dark:border-slate-700 dark:bg-[#0B1324]"
                >
                  <img
                    src={page.dataUrl}
                    alt={t.verify.pageLabel(index + 1)}
                    className="h-32 w-full object-cover"
                  />
                  <div className="flex items-center justify-between bg-white/95 px-2.5 py-1.5 text-xs font-medium text-slate-700 dark:bg-[#131E34]/95 dark:text-slate-200">
                    <span className="truncate">{t.verify.pageLabel(index + 1)}</span>
                    <button
                      type="button"
                      disabled={isVerifying}
                      onClick={() => removePage(page.id)}
                      aria-label={t.verify.removePageAria}
                      className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/50 dark:hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}

              {pages.length < 6 && (
                <button
                  type="button"
                  disabled={isVerifying}
                  onClick={() => {
                    onBeforeFilePicker?.();
                    galleryInputRef.current?.click();
                  }}
                  className="flex min-h-[160px] flex-col items-center justify-center gap-2 rounded-2xl border border-dashed border-slate-300 bg-slate-50/70 p-3 text-xs font-semibold text-slate-600 transition-colors hover:border-[#2563EB] hover:text-[#2563EB] dark:border-slate-700 dark:bg-[#0B1324]/60 dark:text-slate-400 dark:hover:border-[#60A5FA] dark:hover:text-[#60A5FA]"
                >
                  <Plus className="h-5 w-5" />
                  <span>{t.verify.addAnotherPage}</span>
                </button>
              )}
            </div>
          )}

          {/* Error Feedback */}
          {errorMsg && (
            <div className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50/90 p-4 text-sm text-red-900 dark:border-red-900/70 dark:bg-red-950/40 dark:text-red-200">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
              <div>
                <span className="font-semibold">{t.verify.errorPrefix} </span>
                <span>{errorMsg}</span>
              </div>
            </div>
          )}

          {/* Verification Result Feedback */}
          {result && result.verified && (
            <div className="space-y-4 rounded-2xl border border-emerald-200 bg-emerald-50/90 p-4 dark:border-emerald-800/80 dark:bg-emerald-950/40">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#15805E] dark:text-[#34D399]" />
                <div className="space-y-1">
                  <div className="text-xs font-bold text-[#15805E] dark:text-[#34D399]">
                    {t.verify.verifiedBadge}
                  </div>
                  <h3 className="text-base font-bold text-emerald-950 dark:text-emerald-100">
                    {t.verify.verifiedTitle}
                  </h3>
                  <p className="text-sm leading-relaxed text-emerald-900/90 dark:text-emerald-200/90">
                    {result.summaryNote ||
                      t.verify.verifiedDesc(result.detectedExercises, result.requiredExercises)}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onVerifiedUnlock(result)}
                className="flex min-h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-[#15805E] px-5 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#116B4E] dark:bg-[#10B981] dark:text-[#06281E]"
              >
                <ShieldCheck className="h-5 w-5" />
                <span>{t.verify.unlockNowBtn}</span>
              </button>
            </div>
          )}

          {result && !result.verified && (
            <div className="space-y-3 rounded-2xl border border-amber-200 bg-amber-50/90 p-4 dark:border-amber-800/70 dark:bg-amber-950/35">
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
                <div className="space-y-1">
                  <h3 className="text-sm font-bold text-amber-950 dark:text-amber-100">
                    {result.isStudyWork ? t.verify.insufficientTitle : t.verify.notStudyWorkTitle}
                  </h3>
                  <p className="text-xs leading-relaxed text-amber-900/90 dark:text-amber-200/90">
                    {result.summaryNote ||
                      t.verify.insufficientDesc(
                        result.detectedExercises,
                        result.requiredExercises,
                        moreNeeded
                      )}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => galleryInputRef.current?.click()}
                  className="min-h-[44px] rounded-xl bg-white px-3 py-2 text-xs font-semibold text-amber-900 shadow-xs hover:bg-amber-100/60 dark:bg-[#131E34] dark:text-amber-200"
                >
                  {t.verify.addAnotherPage}
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="min-h-[44px] rounded-xl border border-amber-300/80 px-3 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100/60 dark:border-amber-700 dark:text-amber-200"
                >
                  {t.verify.returnToTimerBtn}
                </button>
              </div>
            </div>
          )}

          {/* Subtle Demo Quick-Verify Toggle for Testers */}
          <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-3.5 dark:border-slate-800 dark:bg-[#0B1324]">
            <div className="mb-2 text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.verify.demoToggleLabel}
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: 'real', label: t.verify.demoModeReal },
                  { id: 'demo_approve', label: t.verify.demoModeApprove },
                  { id: 'demo_reject', label: t.verify.demoModeReject },
                ] as { id: VerifyMode; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setVerifyMode(opt.id);
                    setResult(null);
                    setErrorMsg(null);
                  }}
                  className={`min-h-[38px] rounded-xl px-2 py-1.5 text-[11px] font-semibold transition-all ${
                    verifyMode === opt.id
                      ? 'bg-white text-[#0F1D36] shadow-xs dark:bg-[#1E2E4E] dark:text-white'
                      : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            {verifyMode !== 'real' && (
              <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                {t.verify.demoSampleHint}
              </p>
            )}
          </div>
        </div>

        {/* Footer Verify Button (hidden once verified banner's primary unlock button is shown) */}
        {!(result && result.verified) && (
          <div className="border-t border-slate-200/80 px-5 py-4 dark:border-slate-700/80">
            <button
              type="button"
              disabled={!canSubmit}
              onClick={handleVerify}
              className="flex min-h-[52px] w-full items-center justify-center gap-2 rounded-2xl bg-[#0F1D36] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#1B2F52] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 dark:bg-[#2563EB] dark:hover:bg-[#3B82F6]"
            >
              {isVerifying ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>{t.verify.verifyingCta}</span>
                </>
              ) : (
                <>
                  <ShieldCheck className="h-5 w-5" />
                  <span>{t.verify.verifyCta}</span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
