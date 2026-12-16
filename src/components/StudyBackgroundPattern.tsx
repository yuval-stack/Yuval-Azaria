import React from 'react';

/**
 * Subtle low-opacity repeating SVG vector watermark pattern featuring
 * minimalist study symbols (pencil, open book, notebook, checkmark, ruler, + and =).
 */
export const StudyBackgroundPattern: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none text-[#1E3A5F]/[0.055] dark:text-[#93C5FD]/[0.055]"
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern
            id="lockstudin-study-pattern"
            width="240"
            height="240"
            patternUnits="userSpaceOnUse"
          >
            {/* Minimalist Pencil */}
            <g
              transform="translate(22 24) rotate(-25)"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M4 22 L18 8 L23 13 L9 27 L3 28 Z" />
              <path d="M15 11 L20 16" />
            </g>

            {/* Open Book */}
            <g
              transform="translate(122 22)"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 6 C7 4 12 5 15 8 C18 5 23 4 28 6 V23 C23 21 18 22 15 25 C12 22 7 21 2 23 Z" />
              <path d="M15 8 V25" />
            </g>

            {/* Plus Sign */}
            <g
              transform="translate(204 38)"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            >
              <path d="M8 2 V14 M2 8 H14" />
            </g>

            {/* Spiral Notebook */}
            <g
              transform="translate(68 102) rotate(8)"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="4" y="2" width="22" height="28" rx="3" />
              <path d="M9 9 H21 M9 15 H21 M9 21 H16" />
              <path d="M2 7 H5 M2 13 H5 M2 19 H5 M2 25 H5" />
            </g>

            {/* Equals Sign */}
            <g
              transform="translate(164 110) rotate(-6)"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
            >
              <path d="M2 5 H18 M2 12 H18" />
            </g>

            {/* Checkmark Circle */}
            <g
              transform="translate(22 178)"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="13" cy="13" r="11" />
              <path d="M8.5 13.5 L11.5 16.5 L18 9.5" />
            </g>

            {/* Ruler */}
            <g
              transform="translate(128 176) rotate(-18)"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="6" width="34" height="12" rx="2" />
              <path d="M8 6 V10 M14 6 V12 M20 6 V10 M26 6 V12 M32 6 V10" />
            </g>

            {/* Small Academic Check */}
            <g
              transform="translate(202 188)"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 9 L7 14 L17 3" />
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#lockstudin-study-pattern)" />
      </svg>
    </div>
  );
};
