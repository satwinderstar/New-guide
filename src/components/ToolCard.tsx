import React from 'react';
import {
  ArrowRight,
  ArrowLeftRight,
  Ban,
  Bell,
  Box,
  Calculator,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Factory,
  FileArchive,
  FlaskConical,
  Folder,
  FolderLock,
  FolderOpen,
  FolderTree,
  Globe,
  Hash,
  Home,
  KeyRound,
  LayoutGrid,
  Lock,
  Mail,
  MapPin,
  Menu,
  Mic,
  Phone,
  Play,
  Rocket,
  Settings,
  Share2,
  Shield,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Store,
  Unlock,
  Zap,
} from 'lucide-react';
import { ColorTone, FrpTool } from '../data/toolsData';

interface ToolCardProps {
  tool: FrpTool;
  lang: 'bilingual' | 'en';
  layout?: 'tile' | 'wide';
  isRecommended?: boolean;
  onExecute: (tool: FrpTool) => void;
  onCopy: (tool: FrpTool) => void;
}

const COLOR_STYLES: Record<
  ColorTone,
  {
    cardBorder: string;
    iconBox: string;
    iconGlow: string;
  }
> = {
  blue: {
    cardBorder: 'border-blue-500/35 hover:border-blue-400/80',
    iconBox: 'bg-[#101c3d] border-blue-500/50 text-blue-300',
    iconGlow: 'shadow-[inset_0_4px_10px_rgba(0,0,0,0.85),0_0_16px_-3px_rgba(59,130,246,0.45)]',
  },
  cyan: {
    cardBorder: 'border-cyan-500/35 hover:border-cyan-400/80',
    iconBox: 'bg-[#0b2a36] border-cyan-500/50 text-cyan-300',
    iconGlow: 'shadow-[inset_0_4px_10px_rgba(0,0,0,0.85),0_0_16px_-3px_rgba(6,182,212,0.45)]',
  },
  green: {
    cardBorder: 'border-emerald-500/35 hover:border-emerald-400/80',
    iconBox: 'bg-[#0c2d1f] border-emerald-500/50 text-emerald-300',
    iconGlow: 'shadow-[inset_0_4px_10px_rgba(0,0,0,0.85),0_0_16px_-3px_rgba(16,185,129,0.45)]',
  },
  purple: {
    cardBorder: 'border-violet-500/35 hover:border-violet-400/80',
    iconBox: 'bg-[#1d1339] border-violet-500/50 text-violet-300',
    iconGlow: 'shadow-[inset_0_4px_10px_rgba(0,0,0,0.85),0_0_16px_-3px_rgba(139,92,246,0.45)]',
  },
  orange: {
    cardBorder: 'border-orange-500/35 hover:border-orange-400/80',
    iconBox: 'bg-[#2f1c0b] border-orange-500/50 text-orange-300',
    iconGlow: 'shadow-[inset_0_4px_10px_rgba(0,0,0,0.85),0_0_16px_-3px_rgba(249,115,22,0.45)]',
  },
  pink: {
    cardBorder: 'border-pink-500/35 hover:border-pink-400/80',
    iconBox: 'bg-[#311226] border-pink-500/50 text-pink-300',
    iconGlow: 'shadow-[inset_0_4px_10px_rgba(0,0,0,0.85),0_0_16px_-3px_rgba(236,72,153,0.45)]',
  },
  red: {
    cardBorder: 'border-rose-500/35 hover:border-rose-400/80',
    iconBox: 'bg-[#331015] border-rose-500/50 text-rose-300',
    iconGlow: 'shadow-[inset_0_4px_10px_rgba(0,0,0,0.85),0_0_16px_-3px_rgba(244,63,94,0.45)]',
  },
  yellow: {
    cardBorder: 'border-amber-500/35 hover:border-amber-400/80',
    iconBox: 'bg-[#2e2409] border-amber-500/50 text-amber-300',
    iconGlow: 'shadow-[inset_0_4px_10px_rgba(0,0,0,0.85),0_0_16px_-3px_rgba(245,158,11,0.45)]',
  },
};

function renderToolIcon(iconKey: string, className = 'w-6 h-6') {
  switch (iconKey) {
    case 'settings':
      return <Settings className={className} />;
    case 'shield-halved':
      return <ShieldCheck className={className} />;
    case 'shield':
      return <Shield className={className} />;
    case 'shield-virus':
      return <ShieldAlert className={className} />;
    case 'lock':
      return <Lock className={className} />;
    case 'folder':
      return <Folder className={className} />;
    case 'folder-open':
      return <FolderOpen className={className} />;
    case 'folder-tree':
      return <FolderTree className={className} />;
    case 'folder-lock':
      return <FolderLock className={className} />;
    case 'bell':
      return <Bell className={className} />;
    case 'child':
      return <Sparkles className={className} />;
    case 'ban':
      return <Ban className={className} />;
    case 'unlock':
      return <Unlock className={className} />;
    case 'unlock-key':
      return <KeyRound className={className} />;
    case 'share':
      return <Share2 className={className} />;
    case 'play':
      return <Play className={className} />;
    case 'grid':
      return <LayoutGrid className={className} />;
    case 'code':
      return <Code2 className={className} />;
    case 'swap':
      return <ArrowLeftRight className={className} />;
    case 'store':
      return <Store className={className} />;
    case 'home':
      return <Home className={className} />;
    case 'sliders':
      return <SlidersHorizontal className={className} />;
    case 'flask':
      return <FlaskConical className={className} />;
    case 'bolt':
      return <Zap className={className} />;
    case 'rocket':
      return <Rocket className={className} />;
    case 'clone':
      return <Smartphone className={className} />;
    case 'calculator':
      return <Calculator className={className} />;
    case 'phone':
      return <Phone className={className} />;
    case 'hash':
      return <Hash className={className} />;
    case 'map':
      return <MapPin className={className} />;
    case 'mic':
      return <Mic className={className} />;
    case 'mail':
      return <Mail className={className} />;
    case 'globe':
      return <Globe className={className} />;
    case 'box':
      return <Box className={className} />;
    case 'menu':
      return <Menu className={className} />;
    case 'smartphone':
      return <Smartphone className={className} />;
    case 'file-zip':
      return <FileArchive className={className} />;
    case 'factory':
      return <Factory className={className} />;
    case 'google':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81z" />
        </svg>
      );
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6a3 3 0 0 0-2.1 2.1C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
        </svg>
      );
    case 'chrome':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
          <circle cx="12" cy="12" r="10" />
          <circle cx="12" cy="12" r="4" />
          <line x1="21.17" y1="8" x2="12" y2="8" />
          <line x1="3.95" y1="6.06" x2="8.54" y2="14" />
          <line x1="10.88" y1="21.94" x2="15.46" y2="14" />
        </svg>
      );
    case 'android':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M17.6 9.48l1.84-3.18c.16-.31.04-.69-.26-.85-.29-.15-.65-.06-.83.22l-1.88 3.24a11.46 11.46 0 0 0-8.94 0L5.65 5.67c-.19-.28-.54-.37-.83-.22-.3.16-.42.54-.26.85l1.84 3.18C4.07 10.76 2.5 13.07 2.5 15.75h19c0-2.68-1.57-4.99-3.9-6.27zM8.5 13.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2zm7 0a1 1 0 1 1 0-2 1 1 0 0 1 0 2z" />
        </svg>
      );
    default:
      return <Smartphone className={className} />;
  }
}

export const ToolCard: React.FC<ToolCardProps> = ({
  tool,
  lang,
  layout = 'tile',
  isRecommended = false,
  onExecute,
  onCopy,
}) => {
  const style = COLOR_STYLES[tool.color];
  const isApk = tool.actionKind === 'apk';
  const isDial = tool.actionKind === 'dial';
  const isStore = tool.actionKind === 'store';

  const buttonClasses = isApk
    ? 'bg-gradient-to-b from-emerald-500 to-emerald-800 border-emerald-400/60 text-emerald-50'
    : isDial
    ? 'bg-gradient-to-b from-cyan-500 to-cyan-800 border-cyan-300/60 text-cyan-50'
    : 'bg-gradient-to-b from-blue-500 to-indigo-800 border-blue-400/60 text-blue-50';

  const actionLabel = isApk
    ? layout === 'wide'
      ? 'DOWNLOAD'
      : 'APK'
    : isDial
    ? 'DIAL'
    : isStore
    ? 'STORE'
    : 'OPEN';

  const actionIcon = isApk ? (
    <Download className="h-3 w-3" />
  ) : isStore ? (
    <ExternalLink className="h-3 w-3" />
  ) : isDial ? (
    <Phone className="h-3 w-3" />
  ) : (
    <ArrowRight className="h-3 w-3" />
  );

  if (layout === 'wide') {
    return (
      <div
        onClick={() => onExecute(tool)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onExecute(tool);
          }
        }}
        className={`pcb-card group relative flex items-center gap-3.5 rounded-2xl border p-3 transition-all duration-150 hover:-translate-y-0.5 cursor-pointer ${
          style.cardBorder
        } ${isRecommended ? 'ring-1 ring-amber-400/70' : ''}`}
      >
        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${style.iconBox} ${style.iconGlow}`}
        >
          {renderToolIcon(tool.iconKey, 'w-6 h-6')}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <h4 className="truncate text-xs sm:text-[13px] font-bold text-slate-100">
              {tool.title}
            </h4>
            {tool.androidTag && (
              <span className="shrink-0 rounded bg-slate-800 px-1.5 py-0.5 text-[10px] font-semibold text-cyan-300 border border-slate-700">
                {tool.androidTag}
              </span>
            )}
          </div>
          {(tool.subtitle || tool.subtitlePa) && (
            <p className="truncate text-[11px] text-slate-400 mt-0.5">
              {lang === 'bilingual' && tool.subtitlePa ? tool.subtitlePa : tool.subtitle}
            </p>
          )}
          <div className="mt-2 flex items-center gap-2">
            <span
              className={`skeu-btn inline-flex items-center justify-center gap-1.5 rounded-full border px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider ${buttonClasses}`}
            >
              {actionIcon}
              {actionLabel}
            </span>
            <button
              type="button"
              title="Copy URL / Command"
              onClick={(e) => {
                e.stopPropagation();
                onCopy(tool);
              }}
              className="rounded-full border border-slate-700/80 bg-slate-900/90 p-1.5 text-slate-400 hover:border-slate-500 hover:text-white transition-colors"
            >
              <Copy className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={() => onExecute(tool)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onExecute(tool);
        }
      }}
      className={`pcb-card group relative flex flex-col items-center justify-between rounded-2xl border p-3 pt-3.5 text-center transition-all duration-150 hover:-translate-y-0.5 cursor-pointer select-none ${
        style.cardBorder
      } ${isRecommended ? 'ring-1 ring-amber-400/70' : ''}`}
    >
      {/* Top copy button */}
      <button
        type="button"
        title="Copy URL / Code"
        onClick={(e) => {
          e.stopPropagation();
          onCopy(tool);
        }}
        className="absolute right-2 top-2 rounded-lg border border-slate-800 bg-slate-900/80 p-1 text-slate-500 opacity-75 transition-all hover:border-slate-600 hover:text-slate-200 group-hover:opacity-100"
      >
        <Copy className="h-3 w-3" />
      </button>

      {isRecommended && (
        <span className="absolute left-2 top-2 rounded-full bg-amber-400/20 border border-amber-400/50 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-amber-300">
          ★ Match
        </span>
      )}

      <div
        className={`mt-2 mb-2.5 flex h-13 w-13 items-center justify-center rounded-2xl border ${style.iconBox} ${style.iconGlow}`}
      >
        {renderToolIcon(tool.iconKey, 'w-6 h-6')}
      </div>

      <div className="mb-2.5 w-full px-0.5">
        <div className="text-xs font-bold leading-tight text-slate-100 line-clamp-2 min-h-[2rem] flex items-center justify-center">
          {tool.title}
        </div>
        {(tool.subtitle || tool.subtitlePa) && (
          <div className="mt-0.5 truncate text-[10px] text-slate-400">
            {lang === 'bilingual' && tool.subtitlePa ? tool.subtitlePa : tool.subtitle}
          </div>
        )}
      </div>

      <span
        className={`skeu-btn inline-flex w-full max-w-[110px] items-center justify-center gap-1 rounded-full border px-2.5 py-1.5 text-[10px] font-extrabold uppercase tracking-wider ${buttonClasses}`}
      >
        {actionIcon}
        {actionLabel}
      </span>
    </div>
  );
};
