import type { SVGProps } from "react";

const base: SVGProps<SVGSVGElement> = {
  width: 22,
  height: 22,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export const SkillIcons = {
  layers: (
    <svg {...base} aria-hidden="true">
      <path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z" />
      <path d="M4 16.5V7.5M20 16.5V7.5M12 21v-9" />
    </svg>
  ),
  terminal: (
    <svg {...base} aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="2" />
      <path d="m7 10 2 2-2 2M12 14h3" />
    </svg>
  ),
  hexagon: (
    <svg {...base} aria-hidden="true">
      <path d="m12 2 8 4.6v10.8L12 22l-8-4.6V6.6L12 2Z" />
      <path d="M12 22V12M20 6.6 12 12M4 6.6 12 12" />
    </svg>
  ),
  bracket: (
    <svg {...base} aria-hidden="true">
      <path d="m8 9-3 3 3 3M16 9l3 3-3 3" />
    </svg>
  ),
  database: (
    <svg {...base} aria-hidden="true">
      <ellipse cx="12" cy="6" rx="8" ry="3" />
      <path d="M4 6v12c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
      <path d="M4 12c0 1.66 3.58 3 8 3s8-1.34 8-3" />
    </svg>
  ),
  leaf: (
    <svg {...base} aria-hidden="true">
      <path d="M12 2c4 3 7 7 7 11a7 7 0 0 1-14 0c0-4 3-8 7-11Z" />
      <path d="M12 8v13" />
    </svg>
  ),
  atom: (
    <svg {...base} aria-hidden="true">
      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="3.8" transform="rotate(120 12 12)" />
    </svg>
  ),
  cloud: (
    <svg {...base} aria-hidden="true">
      <path d="M17.5 19a4.5 4.5 0 0 0 0-9 6 6 0 0 0-11.4-1.5A4 4 0 0 0 5 16.5" />
      <path d="M7 19h10.5" />
    </svg>
  ),
  gitBranch: (
    <svg {...base} aria-hidden="true">
      <circle cx="6" cy="6" r="2.2" />
      <circle cx="6" cy="18" r="2.2" />
      <circle cx="18" cy="9" r="2.2" />
      <path d="M6 8.2V15.8M6 8.2c0 3 3 4.8 6 4.8h4" />
    </svg>
  ),
  palette: (
    <svg {...base} aria-hidden="true">
      <path d="M12 3a9 9 0 1 0 0 18c1 0 1.8-.8 1.8-1.8 0-.5-.2-.9-.5-1.2a1.7 1.7 0 0 1 1.2-2.9H16a4 4 0 0 0 4-4c0-4.4-3.6-8.1-8-8.1Z" />
      <circle cx="7.5" cy="10.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="7.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="16" cy="10.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  wave: (
    <svg {...base} aria-hidden="true">
      <path d="M3 9c1.5-2 3.5-2 5 0s3.5 2 5 0 3.5-2 5 0 2 2 3 2" />
      <path d="M3 15c1.5-2 3.5-2 5 0s3.5 2 5 0 3.5-2 5 0 2 2 3 2" />
    </svg>
  ),
  wrench: (
    <svg {...base} aria-hidden="true">
      <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.8 2.8-2-2 2.8-2.8Z" />
    </svg>
  ),
  send: (
    <svg {...base} aria-hidden="true">
      <path d="m3 11 18-8-8 18-2-8-8-2Z" />
    </svg>
  ),
  shield: (
    <svg {...base} aria-hidden="true">
      <path d="M12 3 4.5 6v6c0 4.5 3.2 7.6 7.5 9 4.3-1.4 7.5-4.5 7.5-9V6L12 3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  cpu: (
    <svg {...base} aria-hidden="true">
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3" />
    </svg>
  ),
  compass: (
    <svg {...base} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="m14.5 9.5-2 5-5 2 2-5 5-2Z" />
    </svg>
  ),
  diamond: (
    <svg {...base} aria-hidden="true">
      <path d="M12 3 5 12l7 9 7-9-7-9Z" />
      <path d="M8.5 12h7" />
    </svg>
  ),
} as const;

export type SkillIconKey = keyof typeof SkillIcons;
