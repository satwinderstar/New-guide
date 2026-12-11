import React, { useMemo, useState } from 'react';
import {
  BRAND_CATEGORIES,
  CHIPSET_PROFILES,
  ChipsetId,
  MOBILE_MODELS,
  MobileModelSpec,
} from '../data/brandsAndModels';
import { BrandId, FRP_TOOLS, FrpTool } from '../data/toolsData';
import { BrandLogoMark, ChipsetICVisual, CurrentSplashBadge } from './ChipsetVisuals';
import { ToolCard } from './ToolCard';
import {
  CheckCircle2,
  Cpu,
  Download,
  Hash,
  Layers,
  ListChecks,
  Phone,
  PlusCircle,
  Rocket,
  Smartphone,
  Sparkles,
  Wrench,
} from 'lucide-react';

interface BrandCategoryWorkspaceProps {
  brandId: Exclude<BrandId, 'all'>;
  selectedModelId: string;
  onSelectModel: (modelId: string) => void;
  lang: 'bilingual' | 'en';
  searchQuery: string;
  onExecuteTool: (tool: FrpTool) => void;
  onCopyTool: (tool: FrpTool) => void;
  onDialSecretCode: (code: string, label: string) => void;
}

type CategoryTab = 'recommended' | 'shortcuts' | 'apks' | 'guide';

export const BrandCategoryWorkspace: React.FC<BrandCategoryWorkspaceProps> = ({
  brandId,
  selectedModelId,
  onSelectModel,
  lang,
  searchQuery,
  onExecuteTool,
  onCopyTool,
  onDialSecretCode,
}) => {
  const [activeTab, setActiveTab] = useState<CategoryTab>('recommended');
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [customModelName, setCustomModelName] = useState('');
  const [customChipset, setCustomChipset] = useState<ChipsetId>('MTK');
  const [customAndroid, setCustomAndroid] = useState('Android 11 / 12 / 13');
  const [useCustomModel, setUseCustomModel] = useState(false);

  const brandMeta = BRAND_CATEGORIES.find((b) => b.id === brandId) || BRAND_CATEGORIES[0];
  const brandModels = useMemo(
    () => MOBILE_MODELS.filter((m) => m.brand === brandId),
    [brandId]
  );

  const activePresetModel: MobileModelSpec = useMemo(() => {
    return brandModels.find((m) => m.id === selectedModelId) || brandModels[0];
  }, [brandModels, selectedModelId]);

  const effectiveModel: MobileModelSpec = useMemo(() => {
    if (useCustomModel && customModelName.trim()) {
      const baseTools = activePresetModel?.recommendedToolIds || [];
      const androidFilteredApks =
        customAndroid.includes('8') || customAndroid.includes('9') || customAndroid.includes('10')
          ? ['a-gam8910', 'a-frpbypass', ...baseTools]
          : customAndroid.includes('7')
          ? ['a-gam7', 'a-frp7', ...baseTools]
          : customAndroid.includes('5') || customAndroid.includes('6')
          ? ['a-gam6', 'a-frpbypass', ...baseTools]
          : baseTools;

      return {
        ...activePresetModel,
        id: 'custom-model',
        name: customModelName.trim(),
        series: 'Custom Selected Model',
        chipset: customChipset,
        socExact: `${CHIPSET_PROFILES[customChipset].brandSubLabel} (${customChipset})`,
        androidVersion: customAndroid,
        recommendedToolIds: Array.from(new Set(androidFilteredApks)),
      };
    }
    return activePresetModel;
  }, [useCustomModel, customModelName, customChipset, customAndroid, activePresetModel]);

  const chipsetProfile = CHIPSET_PROFILES[effectiveModel.chipset];

  // Filter tools belonging to this brand
  const brandTools = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return FRP_TOOLS.filter((tool) => {
      const matchesBrand = tool.brands.includes(brandId);
      const matchesSearch =
        !q ||
        tool.title.toLowerCase().includes(q) ||
        (tool.subtitle && tool.subtitle.toLowerCase().includes(q)) ||
        (tool.subtitlePa && tool.subtitlePa.toLowerCase().includes(q));
      return matchesBrand && matchesSearch;
    });
  }, [brandId, searchQuery]);

  const recommendedTools = useMemo(() => {
    const recIds = effectiveModel.recommendedToolIds;
    const ordered = recIds
      .map((id) => FRP_TOOLS.find((t) => t.id === id))
      .filter((t): t is FrpTool => Boolean(t));

    if (!searchQuery.trim()) return ordered;
    const q = searchQuery.toLowerCase().trim();
    return ordered.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        (t.subtitle && t.subtitle.toLowerCase().includes(q))
    );
  }, [effectiveModel, searchQuery]);

  const brandShortcuts = useMemo(
    () => brandTools.filter((t) => t.actionKind !== 'apk'),
    [brandTools]
  );

  const brandApks = useMemo(
    () => brandTools.filter((t) => t.actionKind === 'apk'),
    [brandTools]
  );

  return (
    <div className="space-y-5">
      {/* Brand Category Banner & Model Selector */}
      <div
        className={`pcb-card rounded-3xl border-2 p-4 sm:p-5 ${brandMeta.borderClass} ${brandMeta.glowClass}`}
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800/80 pb-4">
          <div className="flex items-center gap-3.5">
            <div
              className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${brandMeta.badgeBg} text-white shadow-lg`}
            >
              <BrandLogoMark brand={brandId} className="h-7 w-7" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="font-tech text-xl sm:text-2xl font-extrabold tracking-wide text-white">
                  {brandMeta.name}
                </h2>
                <span className="rounded-full border border-slate-700 bg-slate-900/90 px-2.5 py-0.5 text-xs font-semibold text-cyan-300">
                  {lang === 'bilingual' ? brandMeta.namePa : 'CATEGORY WORKSPACE'}
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                {lang === 'bilingual' ? brandMeta.taglinePa : brandMeta.tagline}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              setCustomChipset(brandMeta.defaultChipset);
              setShowCustomForm((v) => !v);
            }}
            className="inline-flex items-center gap-2 self-start lg:self-auto rounded-xl border border-cyan-500/40 bg-cyan-500/10 px-3.5 py-2 text-xs font-bold text-cyan-200 hover:bg-cyan-500/20 transition-colors cursor-pointer"
          >
            <PlusCircle className="h-4 w-4" />
            {lang === 'bilingual'
              ? 'ਕੋਈ ਹੋਰ ਮਾਡਲ ਲਿਖੋ (Custom Model)'
              : 'Enter Custom Model'}
          </button>
        </div>

        {/* Custom Model Quick Input Drawer */}
        {showCustomForm && (
          <div className="mt-4 rounded-2xl border border-cyan-500/35 bg-slate-950/90 p-3.5 sm:p-4">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  {lang === 'bilingual' ? 'ਮੋਬਾਈਲ ਮਾਡਲ ਦਾ ਨਾਮ' : 'Mobile Model Name'}
                </label>
                <input
                  type="text"
                  value={customModelName}
                  onChange={(e) => setCustomModelName(e.target.value)}
                  placeholder={`e.g. ${brandMeta.name.split('/')[0].trim()} Pro 5G`}
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  {lang === 'bilingual' ? 'CPU / ਚਿੱਪਸੈੱਟ' : 'CPU / Chipset'}
                </label>
                <select
                  value={customChipset}
                  onChange={(e) => setCustomChipset(e.target.value as ChipsetId)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
                >
                  <option value="MTK">MTK (MediaTek)</option>
                  <option value="QLM">QLM (Qualcomm)</option>
                  <option value="Exynos">Exynos (Samsung)</option>
                  <option value="Kirin_Hisilicon">Kirin HiSilicon</option>
                  <option value="Apple">Apple Bionic</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  OS / Android
                </label>
                <select
                  value={customAndroid}
                  onChange={(e) => setCustomAndroid(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
                >
                  <option value="Android 13 / 14">Android 13 / 14</option>
                  <option value="Android 11 / 12">Android 11 / 12</option>
                  <option value="Android 8 / 9 / 10">Android 8 / 9 / 10</option>
                  <option value="Android 7">Android 7</option>
                  <option value="Android 5 / 6">Android 5 / 6</option>
                  <option value="iOS 16 / 17">iOS 16 / 17</option>
                </select>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (customModelName.trim()) {
                    setUseCustomModel(true);
                    setShowCustomForm(false);
                  }
                }}
                className="skeu-btn rounded-xl bg-gradient-to-b from-cyan-500 to-blue-700 border border-cyan-300/60 px-4 py-2 text-xs font-bold text-white cursor-pointer"
              >
                {lang === 'bilingual' ? 'ਮਾਡਲ ਲੋਡ ਕਰੋ' : 'Load Model Functions'}
              </button>
              {useCustomModel && (
                <button
                  type="button"
                  onClick={() => {
                    setUseCustomModel(false);
                    setShowCustomForm(false);
                  }}
                  className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
                >
                  Reset to Preset List
                </button>
              )}
            </div>
          </div>
        )}

        {/* Preset Model Selector Pills */}
        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-slate-400">
            <span className="flex items-center gap-1.5">
              <Smartphone className="h-3.5 w-3.5 text-cyan-400" />
              {lang === 'bilingual'
                ? '1. ਮੋਬਾਈਲ ਮਾਡਲ ਸਿਲੈਕਟ ਕਰੋ (Select Model):'
                : '1. Select Mobile Model:'}
            </span>
            <span className="text-[11px] font-medium text-slate-500">
              {brandModels.length} Series Available
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {brandModels.map((model) => {
              const isSelected = !useCustomModel && effectiveModel.id === model.id;
              const chip = CHIPSET_PROFILES[model.chipset];
              return (
                <button
                  key={model.id}
                  type="button"
                  onClick={() => {
                    setUseCustomModel(false);
                    onSelectModel(model.id);
                  }}
                  className={`group flex flex-col justify-between rounded-2xl border p-3 text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-cyan-400 bg-cyan-950/35 shadow-[0_0_20px_-6px_rgba(34,211,238,0.5)]'
                      : 'border-slate-800 bg-slate-950/75 hover:border-slate-600'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs sm:text-[13px] font-bold text-white leading-snug">
                      {model.name}
                    </span>
                    {isSelected && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400" />
                    )}
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                    <span
                      className={`rounded-full bg-gradient-to-r px-2 py-0.5 text-[10px] font-extrabold ${chip.pillGradient}`}
                    >
                      {model.chipset}
                    </span>
                    <span className="rounded-md bg-slate-900 border border-slate-700/80 px-1.5 py-0.5 text-[10px] font-medium text-slate-300">
                      {model.androidVersion}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Selected Model Hardware & Current Consumption Card (Picture Style!) */}
      <div
        className={`rounded-3xl border-2 bg-gradient-to-r from-[#090e1a] via-[#0d1424] to-[#080d18] p-4 sm:p-5 ${chipsetProfile.borderClass} ${chipsetProfile.glowClass}`}
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <ChipsetICVisual chipset={effectiveModel.chipset} size="lg" />

            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-md bg-cyan-500/15 border border-cyan-500/30 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                  ACTIVE MODEL
                </span>
                <span
                  className={`inline-flex items-center rounded-full bg-gradient-to-b px-3 py-0.5 font-tech text-xs font-extrabold ${chipsetProfile.pillGradient}`}
                >
                  {chipsetProfile.badgeLabel}
                </span>
                <span className="rounded-md bg-slate-900 border border-slate-700 px-2 py-0.5 text-[11px] font-semibold text-slate-300">
                  {effectiveModel.androidVersion}
                </span>
              </div>

              <h3 className="font-tech text-lg sm:text-xl font-extrabold text-white">
                {effectiveModel.name}
              </h3>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-300">
                <span className="flex items-center gap-1">
                  <Cpu className="h-3.5 w-3.5 text-slate-400" />
                  {effectiveModel.socExact}
                </span>
                <span className="flex items-center gap-1">
                  <Wrench className="h-3.5 w-3.5 text-slate-400" />
                  {lang === 'bilingual' ? chipsetProfile.bootModePa : chipsetProfile.bootMode}
                </span>
              </div>
            </div>
          </div>

          <div className="flex w-full md:w-auto items-center justify-between md:justify-end gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-slate-800/80">
            <CurrentSplashBadge chipset={effectiveModel.chipset} lang={lang} />
          </div>
        </div>
      </div>

      {/* Category-Wise Function Tabs for the Selected Model */}
      <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-800 bg-slate-950/90 p-2">
        <button
          type="button"
          onClick={() => setActiveTab('recommended')}
          className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'recommended'
              ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
              : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5" />
          {lang === 'bilingual'
            ? `ਮਾਡਲ ਦੇ ਮੁੱਖ ਟੂਲ (${recommendedTools.length})`
            : `Model Functions (${recommendedTools.length})`}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('shortcuts')}
          className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'shortcuts'
              ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-lg'
              : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
          }`}
        >
          <Rocket className="h-3.5 w-3.5" />
          {lang === 'bilingual'
            ? `ਐਪ ਸ਼ਾਰਟਕੱਟ / Open (${brandShortcuts.length})`
            : `App Shortcuts (${brandShortcuts.length})`}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('apks')}
          className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'apks'
              ? 'bg-gradient-to-r from-emerald-500 to-green-700 text-white shadow-lg'
              : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
          }`}
        >
          <Download className="h-3.5 w-3.5" />
          {lang === 'bilingual'
            ? `APK ਡਾਊਨਲੋਡ (${brandApks.length})`
            : `Brand APKs (${brandApks.length})`}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('guide')}
          className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold transition-all cursor-pointer ${
            activeTab === 'guide'
              ? 'bg-gradient-to-r from-amber-500 to-orange-600 text-slate-950 shadow-lg'
              : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
          }`}
        >
          <ListChecks className="h-3.5 w-3.5" />
          {lang === 'bilingual' ? 'ਕੋਡ ਤੇ ਬਾਈਪਾਸ ਤਰੀਕਾ' : 'Codes & Bypass Method'}
        </button>
      </div>

      {/* Tab Content */}
      {activeTab === 'recommended' && (
        <div className="space-y-4">
          {/* Quick Dial Codes Strip inside Recommended Tab */}
          {effectiveModel.secretCodes.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 rounded-2xl border border-slate-800 bg-slate-950/80 p-3">
              <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cyan-300 mr-1">
                <Hash className="h-3.5 w-3.5" />
                {lang === 'bilingual' ? 'ਜ਼ਰੂਰੀ ਕੋਡ:' : 'Secret Codes:'}
              </span>
              {effectiveModel.secretCodes.map((sc) => (
                <button
                  key={sc.code}
                  type="button"
                  onClick={() => onDialSecretCode(sc.code, sc.label)}
                  className="skeu-btn inline-flex items-center gap-2 rounded-full border border-cyan-500/50 bg-gradient-to-b from-cyan-900/70 to-slate-900 px-3.5 py-1.5 text-xs font-bold text-cyan-200 cursor-pointer"
                >
                  <Phone className="h-3 w-3 text-cyan-400" />
                  <span className="font-tech">{decodeURIComponent(sc.code)}</span>
                  <span className="text-[11px] font-normal text-slate-300">
                    ({lang === 'bilingual' ? sc.labelPa : sc.label})
                  </span>
                </button>
              ))}
            </div>
          )}

          {brandId === 'apple' ? (
            <div className="rounded-2xl border border-rose-500/40 bg-rose-950/20 p-5 text-sm text-rose-100">
              <h4 className="font-tech text-base font-bold text-rose-300 mb-2">
                {lang === 'bilingual' ? effectiveModel.methodTitlePa : effectiveModel.methodTitle}
              </h4>
              <p className="text-xs text-slate-300 mb-3">
                {lang === 'bilingual'
                  ? 'Apple iOS ਡਿਵਾਈਸਾਂ ਵਿੱਚ Android APK/Intent ਨਹੀਂ ਚੱਲਦੇ — ਹੇਠਾਂ DC ਪਾਵਰ ਬੂਟ ਕਰੰਟ (80-110mA) ਅਤੇ Recovery/DFU ਗਾਈਡ ਦਿੱਤੀ ਗਈ ਹੈ।'
                  : 'Apple iOS devices do not use Android APKs. Use the DC Boot Current telemetry (80–110mA) & DFU steps below.'}
              </p>
              <ul className="space-y-2">
                {(lang === 'bilingual'
                  ? effectiveModel.methodStepsPa
                  : effectiveModel.methodSteps
                ).map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-500/25 text-[11px] font-bold text-rose-300">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <>
              {recommendedTools.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                  {recommendedTools.map((tool) => (
                    <ToolCard
                      key={tool.id}
                      tool={tool}
                      lang={lang}
                      isRecommended
                      onExecute={onExecuteTool}
                      onCopy={onCopyTool}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-6 text-center text-sm text-slate-400">
                  No matching tools for this search inside {effectiveModel.name}.
                </div>
              )}

              {/* Compact Quick Bypass Steps Strip */}
              <div className="rounded-2xl border border-slate-800 bg-slate-950/85 p-4">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300 mb-2.5">
                  <Layers className="h-4 w-4" />
                  {lang === 'bilingual' ? effectiveModel.methodTitlePa : effectiveModel.methodTitle}
                </div>
                <ol className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                  {(lang === 'bilingual'
                    ? effectiveModel.methodStepsPa
                    : effectiveModel.methodSteps
                  ).map((step, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-800/90 bg-slate-900/60 p-2.5 text-xs text-slate-200"
                    >
                      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-500/20 border border-amber-400/40 font-tech text-[11px] font-bold text-amber-300">
                        {i + 1}
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </>
          )}
        </div>
      )}

      {activeTab === 'shortcuts' && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
          {brandShortcuts.map((tool) => (
            <ToolCard
              key={tool.id}
              tool={tool}
              lang={lang}
              isRecommended={effectiveModel.recommendedToolIds.includes(tool.id)}
              onExecute={onExecuteTool}
              onCopy={onCopyTool}
            />
          ))}
        </div>
      )}

      {activeTab === 'apks' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {brandApks.map((tool) => (
            <ToolCard
              key={tool.id}
              tool={tool}
              lang={lang}
              layout="wide"
              isRecommended={effectiveModel.recommendedToolIds.includes(tool.id)}
              onExecute={onExecuteTool}
              onCopy={onCopyTool}
            />
          ))}
        </div>
      )}

      {activeTab === 'guide' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="pcb-card rounded-2xl border border-slate-700/70 p-4 space-y-3">
            <h4 className="font-tech text-sm font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-2">
              <ListChecks className="h-4 w-4" />
              {lang === 'bilingual' ? effectiveModel.methodTitlePa : effectiveModel.methodTitle}
            </h4>
            <div className="space-y-2.5">
              {(lang === 'bilingual'
                ? effectiveModel.methodStepsPa
                : effectiveModel.methodSteps
              ).map((step, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-950/75 p-3 text-xs sm:text-sm text-slate-200"
                >
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cyan-500/20 text-xs font-bold text-cyan-300">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pcb-card rounded-2xl border border-slate-700/70 p-4 space-y-4">
            <div>
              <h4 className="font-tech text-sm font-bold uppercase tracking-wider text-amber-300 flex items-center gap-2 mb-2.5">
                <Cpu className="h-4 w-4" />
                {lang === 'bilingual'
                  ? 'DC ਪਾਵਰ ਸਪਲਾਈ ਅਤੇ ਬੂਟ ਜਾਣਕਾਰੀ'
                  : 'DC Power Supply & Boot Diagnostics'}
              </h4>
              <div className="rounded-xl border border-slate-800 bg-slate-950/80 p-3.5 text-xs text-slate-300 space-y-2">
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-400">Processor / SoC:</span>
                  <span className="font-bold text-white">{effectiveModel.socExact}</span>
                </div>
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-400">
                    {lang === 'bilingual' ? 'ਕਰੰਟ ਦੀ ਖਪਤ:' : 'Normal Boot Current:'}
                  </span>
                  <span className={`font-tech font-bold ${chipsetProfile.textAccent}`}>
                    {chipsetProfile.currentRange}
                  </span>
                </div>
                <div className="flex justify-between border-b border-slate-800 pb-2">
                  <span className="text-slate-400">Boot / Flash Mode:</span>
                  <span className="font-semibold text-cyan-200 text-right">
                    {lang === 'bilingual' ? chipsetProfile.bootModePa : chipsetProfile.bootMode}
                  </span>
                </div>
                <p className="pt-1 text-slate-400 leading-relaxed">
                  {lang === 'bilingual'
                    ? chipsetProfile.diagnosticTipPa
                    : chipsetProfile.diagnosticTip}
                </p>
              </div>
            </div>

            {effectiveModel.secretCodes.length > 0 && (
              <div>
                <h4 className="font-tech text-sm font-bold uppercase tracking-wider text-emerald-300 flex items-center gap-2 mb-2.5">
                  <Hash className="h-4 w-4" />
                  {lang === 'bilingual' ? 'ਡਾਇਲਰ ਕੋਡ (One-Tap Dial)' : 'One-Tap Secret Codes'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {effectiveModel.secretCodes.map((sc) => (
                    <button
                      key={sc.code}
                      type="button"
                      onClick={() => onDialSecretCode(sc.code, sc.label)}
                      className="flex items-center justify-between rounded-xl border border-emerald-500/35 bg-emerald-950/25 p-2.5 text-left hover:border-emerald-400 transition-colors cursor-pointer"
                    >
                      <div>
                        <div className="font-tech text-sm font-bold text-emerald-300">
                          {decodeURIComponent(sc.code)}
                        </div>
                        <div className="text-[11px] text-slate-300">
                          {lang === 'bilingual' ? sc.labelPa : sc.label}
                        </div>
                      </div>
                      <Phone className="h-4 w-4 text-emerald-400" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
