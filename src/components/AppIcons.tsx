import React from 'react';
import {
  Calculator,
  Clock,
  Gamepad2,
  MessageCircle,
  Phone,
  Play,
  Sparkles,
} from 'lucide-react';
import { AllowedAppId, LockedAppId } from '../types';

export const LockStudinLogo: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 36 36"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <rect width="36" height="36" rx="10" className="fill-[#0F1D36] dark:fill-[#2563EB]" />
    {/* Minimalist lock arch */}
    <path
      d="M13 15.5V12.5C13 9.73858 15.2386 7.5 18 7.5C20.7614 7.5 23 9.73858 23 12.5V15.5"
      stroke="white"
      strokeWidth="2.3"
      strokeLinecap="round"
    />
    {/* Open study book forming lock body */}
    <path
      d="M9.5 16.5C12.2 15.5 15.3 15.9 18 17.5C20.7 15.9 23.8 15.5 26.5 16.5V26.2C23.8 25.2 20.7 25.6 18 27.2C15.3 25.6 12.2 25.2 9.5 26.2V16.5Z"
      fill="white"
      fillOpacity="0.96"
    />
    {/* Mint checkmark accent inside */}
    <path
      d="M18 17.6V26.9"
      stroke="#0F1D36"
      strokeOpacity="0.22"
      strokeWidth="1.5"
    />
    <circle cx="26.5" cy="10.5" r="3.5" fill="#10B981" />
  </svg>
);

export const LockedAppIcon: React.FC<{ id: LockedAppId; unlocked?: boolean }> = ({
  id,
  unlocked = false,
}) => {
  const opacityClass = unlocked ? 'opacity-100' : 'opacity-65 grayscale-[30%]';

  switch (id) {
    case 'tiktok':
      return (
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-[#111827] text-white shadow-sm ${opacityClass}`}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
            <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5 2.59 2.59 0 0 1-2.59-2.59 2.59 2.59 0 0 1 2.59-2.59c.27 0 .54.04.79.12V9.68a5.68 5.68 0 0 0-.79-.05A5.68 5.68 0 0 0 4.18 15.3 5.68 5.68 0 0 0 9.86 21a5.68 5.68 0 0 0 5.68-5.68V9.01a7.35 7.35 0 0 0 4.28 1.38V7.3a4.28 4.28 0 0 1-3.22-1.48Z" />
          </svg>
        </div>
      );
    case 'instagram':
      return (
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-sm ${opacityClass}`}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <rect x="3" y="3" width="18" height="18" rx="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
          </svg>
        </div>
      );
    case 'youtube':
      return (
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-[#DC2626] text-white shadow-sm ${opacityClass}`}
        >
          <Play className="h-6 w-6 fill-current" />
        </div>
      );
    case 'brawlstars':
      return (
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-[#D97706] text-white shadow-sm ${opacityClass}`}
        >
          <Gamepad2 className="h-6 w-6" />
        </div>
      );
    case 'roblox':
      return (
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-[#334155] text-white shadow-sm ${opacityClass}`}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
            <path d="M6.8 3.2 20.8 6.8 17.2 20.8 3.2 17.2 6.8 3.2Zm3.9 7.1-.9 3.4 3.4.9.9-3.4-3.4-.9Z" />
          </svg>
        </div>
      );
    case 'snapchat':
      return (
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAB308] text-[#0F172A] shadow-sm ${opacityClass}`}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
            <path d="M12 3.5c-3.1 0-5.2 2.2-5.2 5.4v2.1c-.6.2-1.4.4-1.7.9-.2.4 0 .9.5 1.1.7.3 1.4.4 1.6.9-.4 1.3-1.4 2.4-2.8 2.8-.4.1-.6.5-.5.9.2.6 1.2.9 2.3 1.1.3.7.7 1.3 1.5 1.3.7 0 1.4-.4 2.5-.4h3.6c1.1 0 1.8.4 2.5.4.8 0 1.2-.6 1.5-1.3 1.1-.2 2.1-.5 2.3-1.1.1-.4-.1-.8-.5-.9-1.4-.4-2.4-1.5-2.8-2.8.2-.5.9-.6 1.6-.9.5-.2.7-.7.5-1.1-.3-.5-1.1-.7-1.7-.9V8.9c0-3.2-2.1-5.4-5.2-5.4Z" />
          </svg>
        </div>
      );
    case 'discord':
      return (
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-[#4F46E5] text-white shadow-sm ${opacityClass}`}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
            <path d="M19.3 5.5A15.8 15.8 0 0 0 15.4 4l-.2.4a11 11 0 0 0-6.4 0L8.6 4a15.8 15.8 0 0 0-3.9 1.5C2.3 9.2 1.7 12.8 2 16.3a16 16 0 0 0 4.8 2.4l1-1.6a10.4 10.4 0 0 1-1.6-.8l.4-.3a11.4 11.4 0 0 0 10.8 0l.4.3c-.5.3-1 .6-1.6.8l1 1.6a16 16 0 0 0 4.8-2.4c.4-4.1-.6-7.6-2.7-10.8ZM9.2 14.1c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8Zm5.6 0c-.9 0-1.6-.8-1.6-1.8s.7-1.8 1.6-1.8 1.6.8 1.6 1.8-.7 1.8-1.6 1.8Z" />
          </svg>
        </div>
      );
    case 'x':
      return (
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-[#1E293B] text-white shadow-sm ${opacityClass}`}
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </div>
      );
  }
};

export const AllowedAppIcon: React.FC<{ id: AllowedAppId }> = ({ id }) => {
  switch (id) {
    case 'phone':
      return (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#15805E] text-white shadow-sm">
          <Phone className="h-5 w-5" />
        </div>
      );
    case 'whatsapp':
      return (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#16A34A] text-white shadow-sm">
          <MessageCircle className="h-5 w-5" />
        </div>
      );
    case 'calculator':
      return (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#1E3A5F] text-white shadow-sm dark:bg-[#2563EB]">
          <Calculator className="h-5 w-5" />
        </div>
      );
    case 'clock':
      return (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#0F1D36] text-white shadow-sm dark:bg-[#334155]">
          <Clock className="h-5 w-5" />
        </div>
      );
    case 'ai_tools':
      return (
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#2563EB] text-white shadow-sm">
          <Sparkles className="h-5 w-5" />
        </div>
      );
  }
};
