import React from 'react';
import { CHIPSET_PROFILES, ChipsetId, MOBILE_MODELS } from '../data/brandsAndModels';
import { ChipsetICVisual, CurrentSplashBadge } from './ChipsetVisuals';
import { ArrowRight, Cpu, Zap } from 'lucide-react';

interface SocCurrentBoardProps {
  lang: 'bilingual' | 'en';
  selectedChipset?: ChipsetId | null;
  onSelectChipset: (chipset: ChipsetId) => void;
}

const ORDERED_CHIPS: ChipsetId[] = ['MTK', 'Exynos', 'QLM', 'Apple', 'Kirin_Hisilicon'];

const CHIP_ROW_BG: Record<ChipsetId, string> = {
  MTK: 'from-amber-950/55 via-[#0a0f1d] to-amber-950/35 border-amber-400/80 shadow-[0_0_26px_-6px_rgba(250,204,21,0.4)]',
  Exynos: 'from-sky-950/60 via-[#0a0f1d] to-blue-950/40 border-sky-400/80 shadow-[0_0_26px_-6px_rgba(56,189,248,0.4)]',
  QLM: 'from-emerald-950/55 via-[#0a0f1d] to-green-950/35 border-emerald-400/80 shadow-[0_0_26px_-6px_rgba(34,197,94,0.4)]',
  Apple: 'from-rose-950/60 via-[#0a0f1d] to-red-950/40 border-rose-500/80 shadow-[0_0_26px_-6px_rgba(239,68,68,0.45)]',
  Kirin_Hisilicon: 'from-violet-950/60 via-[#0a0f1d] to-purple-950/40 border-violet-400/80 shadow-[0_0_26px_-6px_rgba(168,85,247,0.45)]',
};

export const SocCurrentBoard: React.FC<SocCurrentBoardProps> = ({
  lang,
  selectedChipset,
  onSelectChipset,
}) => {
  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-700/60 bg-slate-950/80 px-4 py-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-300 border border-cyan-500/30">
            <Zap className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-tech text-sm sm:text-base font-bold uppercase tracking-wide text-white">
              {lang === 'bilingual'
                ? 'SoC CPU ਬੂਟ ਕਰੰਟ ਤੇ ਚਿੱਪਸੈੱਟ ਕੈਟੇਗਰੀ (DC Power Reference)'
                : 'SoC Processor Boot Current & Chipset Categories'}
            </h2>
            <p className="text-xs text-slate-400">
              {lang === 'bilingual'
                ? 'ਕਿਸੇ ਵੀ CPU ਤੇ ਕਲਿੱਕ ਕਰਕੇ ਉਸਦੇ ਮੋਬਾਈਲ ਮਾਡਲ ਅਤੇ FRP ਟੂਲ ਖੋਲ੍ਹੋ'
                : 'Click any chipset card to filter compatible mobile models and repair tools'}
            </p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
          <Cpu className="h-3.5 w-3.5" /> 5 CPU PLATFORMS
        </span>
      </div>

      <div className="space-y-3">
        {ORDERED_CHIPS.map((chipId) => {
          const profile = CHIPSET_PROFILES[chipId];
          const isSelected = selectedChipset === chipId;
          const matchingModelsCount = MOBILE_MODELS.filter((m) => m.chipset === chipId).length;

          return (
            <button
              key={chipId}
              type="button"
              onClick={() => onSelectChipset(chipId)}
              className={`group w-full text-left rounded-2xl border-2 bg-gradient-to-r p-2.5 sm:p-3 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer ${
                CHIP_ROW_BG[chipId]
              } ${isSelected ? 'ring-2 ring-white/80 scale-[1.005]' : 'opacity-95 hover:opacity-100'}`}
            >
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
                {/* Left: Realistic BGA IC Microchip + Center Pill */}
                <div className="flex w-full sm:w-auto items-center gap-3.5 sm:gap-5">
                  <ChipsetICVisual chipset={chipId} size="md" />

                  <div className="flex flex-col items-start gap-1.5">
                    {/* Glossy Gradient Pill Badge */}
                    <div
                      className={`inline-flex items-center justify-center rounded-full bg-gradient-to-b px-5 py-1.5 font-tech text-base sm:text-xl font-extrabold tracking-wide shadow-[0_4px_12px_rgba(0,0,0,0.6),inset_0_1px_2px_rgba(255,255,255,0.6)] ${profile.pillGradient}`}
                    >
                      {profile.badgeLabel}
                    </div>

                    {/* Sub-brand + Diagnostic Note */}
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-tech text-xs sm:text-sm font-bold tracking-wider text-slate-200 uppercase">
                        {profile.brandSubLabel}
                      </span>
                      <span className="rounded-md bg-slate-900/90 border border-slate-700/70 px-2 py-0.5 text-[11px] font-medium text-slate-300">
                        {matchingModelsCount} {lang === 'bilingual' ? 'ਮਾਡਲ ਗਰੁੱਪ' : 'Model Series'}
                      </span>
                    </div>

                    <p className="text-[11px] sm:text-xs text-slate-300/90 max-w-md leading-snug">
                      {lang === 'bilingual' ? profile.diagnosticTipPa : profile.diagnosticTip}
                    </p>
                  </div>
                </div>

                {/* Right: Jagged Current Splash + Open Arrow */}
                <div className="flex w-full sm:w-auto items-center justify-between sm:justify-end gap-3 pt-1 sm:pt-0 border-t sm:border-t-0 border-slate-800/70">
                  <CurrentSplashBadge chipset={chipId} lang={lang} />
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-slate-600/70 bg-slate-900/90 text-slate-200 transition-transform group-hover:translate-x-1 group-hover:border-white/60">
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};
