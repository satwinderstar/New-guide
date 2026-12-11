import React from 'react';
import { ChipsetId, CHIPSET_PROFILES } from '../data/brandsAndModels';
import { BrandId } from '../data/toolsData';

interface ChipVisualProps {
  chipset: ChipsetId;
  size?: 'sm' | 'md' | 'lg';
}

const CHIP_FRAME_COLORS: Record<ChipsetId, { border: string; glow: string; pad: string }> = {
  MTK: {
    border: '#facc15',
    glow: 'rgba(250, 204, 21, 0.55)',
    pad: '#eab308',
  },
  Exynos: {
    border: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.55)',
    pad: '#0ea5e9',
  },
  QLM: {
    border: '#22c55e',
    glow: 'rgba(34, 197, 94, 0.55)',
    pad: '#16a34a',
  },
  Apple: {
    border: '#ef4444',
    glow: 'rgba(239, 68, 68, 0.6)',
    pad: '#dc2626',
  },
  Kirin_Hisilicon: {
    border: '#a855f7',
    glow: 'rgba(168, 85, 247, 0.6)',
    pad: '#9333ea',
  },
};

export const ChipsetICVisual: React.FC<ChipVisualProps> = ({ chipset, size = 'md' }) => {
  const profile = CHIPSET_PROFILES[chipset];
  const theme = CHIP_FRAME_COLORS[chipset];

  const dims =
    size === 'sm' ? 'w-16 h-16' : size === 'lg' ? 'w-24 h-24 sm:w-28 sm:h-28' : 'w-20 h-20';

  const smdPositions = [22, 34, 46, 58, 70];

  return (
    <div
      className={`relative shrink-0 rounded-xl p-1 ${dims} bg-[#060911]`}
      style={{
        border: `2px solid ${theme.border}`,
        boxShadow: `0 0 18px -2px ${theme.glow}, inset 0 0 10px rgba(0,0,0,0.9)`,
      }}
    >
      <svg viewBox="0 0 100 100" className="h-full w-full rounded-lg bg-[#090d16]">
        {/* PCB subtle traces */}
        <g stroke="#1e293b" strokeWidth="1" fill="none">
          <path d="M5 18 H20 L25 23" />
          <path d="M95 18 H80 L75 23" />
          <path d="M5 82 H20 L25 77" />
          <path d="M95 82 H80 L75 77" />
          <path d="M50 2 V16" />
          <path d="M50 98 V84" />
          <path d="M2 50 H16" />
          <path d="M98 50 H84" />
        </g>

        {/* SMD Capacitors around Top & Bottom */}
        {smdPositions.map((pos, idx) => (
          <g key={`tb-${idx}`}>
            {/* Top SMD */}
            <rect x={pos - 2.5} y={6} width="5" height="8" rx="0.8" fill="#cbd5e1" />
            <rect x={pos - 2.5} y={7.8} width="5" height="4.4" fill="#a16207" />
            {/* Bottom SMD */}
            <rect x={pos - 2.5} y={86} width="5" height="8" rx="0.8" fill="#cbd5e1" />
            <rect x={pos - 2.5} y={87.8} width="5" height="4.4" fill="#a16207" />
            {/* Left SMD */}
            <rect x={6} y={pos - 2.5} width="8" height="5" rx="0.8" fill="#cbd5e1" />
            <rect x={7.8} y={pos - 2.5} width="4.4" height="5" fill="#92400e" />
            {/* Right SMD */}
            <rect x={86} y={pos - 2.5} width="8" height="5" rx="0.8" fill="#cbd5e1" />
            <rect x={87.8} y={pos - 2.5} width="4.4" height="5" fill="#92400e" />
          </g>
        ))}

        {/* BGA Silicon Chip Package */}
        <defs>
          <linearGradient id={`chipGrad-${chipset}`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#262c3a" />
            <stop offset="45%" stopColor="#121620" />
            <stop offset="100%" stopColor="#090c12" />
          </linearGradient>
        </defs>
        <rect
          x="18"
          y="18"
          width="64"
          height="64"
          rx="4"
          fill={`url(#chipGrad-${chipset})`}
          stroke="#475569"
          strokeWidth="1.2"
        />
        {/* Pin 1 Corner Marker */}
        <circle cx="24" cy="24" r="1.8" fill={theme.border} opacity="0.85" />

        {/* Laser Etched Chip Text */}
        {chipset === 'Apple' && (
          <path
            d="M36 45 c-1.5 0-2.6 1-3.3 1 -.7 0-1.8-.9-3-.9 -1.5 0-3 .9-3.8 2.3 -1.6 2.8-.4 7 1.1 9.2 .8 1.1 1.7 2.3 2.9 2.3 1.2 0 1.6-.7 3-.7 1.4 0 1.8.7 3 .7 1.3 0 2.1-1.1 2.8-2.2 .9-1.3 1.2-2.6 1.3-2.7 -.1 0-2.4-.9-2.4-3.7 0-2.3 1.9-3.4 2-3.5 -1.1-1.6-2.8-1.8-3.4-1.8z M33.8 43.2 c.6-.7 1-1.7.9-2.7 -.9 0-2 .6-2.6 1.3 -.6.6-1 1.6-.9 2.6 1 .1 2-.5 2.6-1.2z"
            fill="#e2e8f0"
            transform="translate(2, -1) scale(0.95)"
          />
        )}

        <text
          x={chipset === 'Apple' ? '58' : '50'}
          y={chipset === 'Apple' ? '49' : '42'}
          textAnchor="middle"
          fill="#e2e8f0"
          fontSize={chipset === 'Apple' ? '12' : '7.5'}
          fontWeight="800"
          fontFamily="Chakra Petch, Inter, sans-serif"
          letterSpacing="0.4"
        >
          {chipset === 'Apple' ? 'A15' : profile.chipTopText}
        </text>
        <text
          x="50"
          y={chipset === 'Apple' ? '64' : '54'}
          textAnchor="middle"
          fill={theme.border}
          fontSize={chipset === 'Apple' ? '7.5' : '8.5'}
          fontWeight="700"
          fontFamily="Chakra Petch, Inter, sans-serif"
        >
          {chipset === 'Apple' ? 'Bionic' : profile.chipMidText}
        </text>
        {chipset !== 'Apple' && (
          <text
            x="50"
            y="66"
            textAnchor="middle"
            fill="#94a3b8"
            fontSize="6"
            fontWeight="600"
            fontFamily="Inter, sans-serif"
          >
            {profile.chipBottomText}
          </text>
        )}
      </svg>
    </div>
  );
};

interface CurrentSplashProps {
  chipset: ChipsetId;
  lang: 'bilingual' | 'en';
  compact?: boolean;
}

export const CurrentSplashBadge: React.FC<CurrentSplashProps> = ({
  chipset,
  lang,
  compact = false,
}) => {
  const profile = CHIPSET_PROFILES[chipset];

  return (
    <div
      className={`relative flex flex-col items-center justify-center select-none ${
        compact ? 'px-3 py-1.5 min-w-[126px]' : 'px-5 py-2.5 min-w-[168px] sm:min-w-[192px]'
      }`}
    >
      {/* Jagged neon splash background matching uploaded graphic */}
      <svg
        viewBox="0 0 220 96"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full drop-shadow-[0_0_14px_rgba(0,0,0,0.8)]"
      >
        <path
          d="M18,16 L40,8 L68,12 L105,6 L142,10 L178,7 L204,15 L196,30 L214,42 L198,56 L212,72 L194,84 L165,90 L125,86 L88,92 L45,87 L16,89 L24,72 L6,58 L20,44 L7,28 Z"
          fill={profile.splashColor}
        />
      </svg>

      <div className="relative z-10 flex flex-col items-center text-center leading-tight">
        <span
          className={`font-punjabi font-extrabold text-slate-950 tracking-tight ${
            compact ? 'text-[10px]' : 'text-xs sm:text-sm'
          }`}
        >
          {lang === 'bilingual' ? profile.currentConsumptionPa : 'CURRENT DRAW'}
        </span>
        <span
          className={`font-tech font-extrabold text-slate-950 tracking-tight ${
            compact ? 'text-base' : 'text-xl sm:text-2xl'
          }`}
        >
          {profile.currentDisplay}
        </span>
      </div>
    </div>
  );
};

export const BrandLogoMark: React.FC<{ brand: BrandId; className?: string }> = ({
  brand,
  className = 'w-6 h-6',
}) => {
  switch (brand) {
    case 'vivo':
      return (
        <svg viewBox="0 0 36 20" className={className}>
          <text
            x="18"
            y="14"
            textAnchor="middle"
            fill="currentColor"
            fontSize="11"
            fontWeight="800"
            fontFamily="Chakra Petch, Inter, sans-serif"
            letterSpacing="0.8"
          >
            vivo
          </text>
        </svg>
      );
    case 'oppo':
      return (
        <svg viewBox="0 0 38 20" className={className}>
          <text
            x="19"
            y="14"
            textAnchor="middle"
            fill="currentColor"
            fontSize="10.5"
            fontWeight="800"
            fontFamily="Chakra Petch, Inter, sans-serif"
            letterSpacing="0.5"
          >
            oppo
          </text>
        </svg>
      );
    case 'xiaomi':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <rect x="2" y="2" width="20" height="20" rx="6" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M6.5 16V9.2h5.2c1.2 0 1.8.6 1.8 1.8V16M10 16v-4.2M16.8 9.2V16"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'infinix':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <path
            d="M5 17L10 7l4 10 5-10"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'apple':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M16.36 1.43c0 1.14-.49 2.24-1.26 3.04-.84.87-2.1 1.54-3.27 1.46-.14-1.12.43-2.29 1.18-3.07.82-.85 2.15-1.48 3.35-1.43zm4.54 15.65c-.55 1.24-.81 1.79-1.52 2.88-.99 1.52-2.39 3.41-4.12 3.42-1.54.02-1.94-.99-4.03-.98-2.09.01-2.53 1-4.07.98-1.73-.02-3.05-1.72-4.04-3.24-2.77-4.24-3.06-9.21-1.35-11.84 1.21-1.87 3.12-2.96 4.92-2.96 1.83 0 2.98 1 4.49 1 1.47 0 2.36-1 4.48-1 1.6 0 3.29.87 4.49 2.37-3.95 2.16-3.31 7.79.75 9.37z" />
        </svg>
      );
    case 'samsung':
      return (
        <svg viewBox="0 0 48 20" className={className}>
          <ellipse cx="24" cy="10" rx="22" ry="8.5" fill="currentColor" opacity="0.22" stroke="currentColor" strokeWidth="1.5" />
          <text x="24" y="13" textAnchor="middle" fill="currentColor" fontSize="8.5" fontWeight="800" fontFamily="Inter, sans-serif">
            SAMSUNG
          </text>
        </svg>
      );
    case 'huawei':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12 12c-1.8-3.6-4.2-6.5-6.6-7.6 1.6 2.8 3.4 5.5 5.4 7.8C8.4 10.6 5.6 9.3 3 9c2.5 1.9 5.3 3.2 8.2 3.9-3 .2-5.8 1.2-8.2 2.7 3 .1 5.9-.5 8.5-1.6-1.9 2.2-3.3 4.8-4.1 7.5 1.9-2.2 3.4-4.7 4.4-7.4v7.9h.4v-7.9c1 2.7 2.5 5.2 4.4 7.4-.8-2.7-2.2-5.3-4.1-7.5 2.6 1.1 5.5 1.7 8.5 1.6-2.4-1.5-5.2-2.5-8.2-2.7 2.9-.7 5.7-2 8.2-3.9-2.6.3-5.4 1.6-7.8 3.2 2-2.3 3.8-5 5.4-7.8-2.4 1.1-4.8 4-6.6 7.6z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
          <rect x="6" y="2" width="12" height="20" rx="2.5" />
          <line x1="10" y1="18.5" x2="14" y2="18.5" />
        </svg>
      );
  }
};
