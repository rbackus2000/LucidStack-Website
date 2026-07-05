import React from 'react';

const textStyles: React.SVGTextElementAttributes<SVGTextElement> = {
  textAnchor: 'middle',
  dominantBaseline: 'central',
  fill: 'white',
  fontFamily: 'Inter, sans-serif',
  fontWeight: 700,
  fontSize: '20px',
  letterSpacing: '1px',
};

export const BTLogo = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <defs>
      <linearGradient id="gradBT" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#3B82F6" />
        <stop offset="100%" stopColor="#1D4ED8" />
      </linearGradient>
    </defs>
    <rect width="48" height="48" rx="12" fill="url(#gradBT)" />
    <text x="24" y="24" {...textStyles}>BT</text>
  </svg>
);

export const SPLogo = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <defs>
      <linearGradient id="gradSP" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#6366F1" />
        <stop offset="100%" stopColor="#4338CA" />
      </linearGradient>
    </defs>
    <rect width="48" height="48" rx="12" fill="url(#gradSP)" />
    <text x="24" y="24" {...textStyles}>SP</text>
  </svg>
);

export const MCLogo = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <defs>
      <linearGradient id="gradMC" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#F59E0B" />
        <stop offset="100%" stopColor="#D97706" />
      </linearGradient>
    </defs>
    <rect width="48" height="48" rx="12" fill="url(#gradMC)" />
    <text x="24" y="24" {...textStyles}>MC</text>
  </svg>
);

export const PPLogo = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <defs>
      <linearGradient id="gradPP" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#8B5CF6" />
        <stop offset="100%" stopColor="#6D28D9" />
      </linearGradient>
    </defs>
    <rect width="48" height="48" rx="12" fill="url(#gradPP)" />
    <text x="24" y="24" {...textStyles}>PP</text>
  </svg>
);

export const PLLogo = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <defs>
      <linearGradient id="gradPL" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#14B8A6" />
        <stop offset="100%" stopColor="#0D9488" />
      </linearGradient>
    </defs>
    <rect width="48" height="48" rx="12" fill="url(#gradPL)" />
    <text x="24" y="24" {...textStyles}>PL</text>
  </svg>
);

export const WPLogo = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <defs>
      <linearGradient id="gradWP" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#EC4899" />
        <stop offset="100%" stopColor="#BE185D" />
      </linearGradient>
    </defs>
    <rect width="48" height="48" rx="12" fill="url(#gradWP)" />
    <text x="24" y="24" {...textStyles}>WP</text>
  </svg>
);

export const ASLogo = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
    <defs>
      <linearGradient id="gradAS" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#22C55E" />
        <stop offset="100%" stopColor="#15803D" />
      </linearGradient>
    </defs>
    <rect width="48" height="48" rx="12" fill="url(#gradAS)" />
    <text x="24" y="24" {...textStyles}>AS</text>
  </svg>
);

export const logoMap: Record<string, React.FC> = {
  "BuildTrace": BTLogo,
  "Agent Skill Packs": SPLogo,
  "The OpenClaw Masterclass": MCLogo,
  "Agent Persona Pack": PPLogo,
  "Claude Code Prompt Library": PLLogo,
  "ChatGPT Workflow Packs": WPLogo,
  "Agent Studio": ASLogo,
};
