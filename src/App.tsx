import { useMemo, useState } from 'react';
import {
  BRAND_CATEGORIES,
  CHIPSET_PROFILES,
  ChipsetId,
  MOBILE_MODELS,
} from './data/brandsAndModels';
import { BrandId, FRP_TOOLS, FrpTool } from './data/toolsData';
import {
  copyToClipboard,
  dialUssdCode,
  downloadApkFile,
  ExecutionFeedback,
  openAppIntent,
} from './utils/linkHandlers';
import { BrandLogoMark, ChipsetICVisual, CurrentSplashBadge } from './components/ChipsetVisuals';
import { SocCurrentBoard } from './components/SocCurrentBoard';
import { BrandCategoryWorkspace } from './components/BrandCategoryWorkspace';
import { ToolCard } from './components/ToolCard';
import {
  Bolt,
  Check,
  Cpu,
  Database,
  Download,
  FileDown,
  Globe,
  Infinity as InfinityIcon,
  Layers,
  LayoutGrid,
  Phone,
  Search,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';

type ViewMode = 'categories' | 'soc-board' | 'all-76';

export default function App() {
  const [viewMode, setViewMode] = useState<ViewMode>('categories');
  const [selectedBrand, setSelectedBrand] = useState<Exclude<BrandId, 'all'>>('vivo');
  const [selectedModelId, setSelectedModelId] = useState<string>('vivo-y21');
  const [selectedChipFilter, setSelectedChipFilter] = useState<ChipsetId | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [lang, setLang] = useState<'bilingual' | 'en'>('bilingual');
  const [feedback, setFeedback] = useState<ExecutionFeedback | null>(null);

  const core76Count = useMemo(
    () => FRP_TOOLS.filter((t) => t.isCore76).length,
    []
  );

  // Quick model search matches when typing in the search box
  const matchedModelsFromSearch = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return [];
    return MOBILE_MODELS.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.brand.toLowerCase().includes(q) ||
        m.chipset.toLowerCase().includes(q) ||
        m.socExact.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [searchQuery]);

  // Chipset-filtered models when user clicks a chipset row in SoC Board
  const chipsetFilteredModels = useMemo(() => {
    if (!selectedChipFilter) return [];
    return MOBILE_MODELS.filter((m) => m.chipset === selectedChipFilter);
  }, [selectedChipFilter]);

  const handleSelectBrand = (brandId: Exclude<BrandId, 'all'>) => {
    setSelectedBrand(brandId);
    const firstModel = MOBILE_MODELS.find((m) => m.brand === brandId);
    if (firstModel) {
      setSelectedModelId(firstModel.id);
    }
    setViewMode('categories');
  };

  const handleJumpToModel = (brandId: Exclude<BrandId, 'all'>, modelId: string) => {
    setSelectedBrand(brandId);
    setSelectedModelId(modelId);
    setViewMode('categories');
  };

  const handleExecuteTool = (tool: FrpTool) => {
    if (tool.actionKind === 'apk' && tool.downloadUrl) {
      downloadApkFile(tool.downloadUrl, setFeedback, tool.title);
    } else if (tool.actionKind === 'dial' && tool.dialCode) {
      dialUssdCode(tool.dialCode, setFeedback, tool.title);
    } else if (tool.intentUrl) {
      openAppIntent(tool.intentUrl, tool.fallbackUrl || tool.intentUrl, setFeedback, tool.title);
    }
  };

  const handleCopyTool = (tool: FrpTool) => {
    const value =
      tool.downloadUrl ||
      (tool.dialCode ? decodeURIComponent(tool.dialCode) : tool.intentUrl) ||
      tool.title;
    copyToClipboard(value, tool.title, setFeedback);
  };

  const handleDialSecretCode = (code: string, label: string) => {
    dialUssdCode(code, setFeedback, label);
  };

  // Filtered 76 tools for All-Tools Vault
  const filteredVaultTools = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return FRP_TOOLS.filter((tool) => {
      if (!q) return true;
      return (
        tool.title.toLowerCase().includes(q) ||
        (tool.subtitle && tool.subtitle.toLowerCase().includes(q)) ||
        (tool.subtitlePa && tool.subtitlePa.toLowerCase().includes(q)) ||
        tool.brands.some((b) => b.includes(q))
      );
    });
  }, [searchQuery]);

  const mainTools = useMemo(
    () => filteredVaultTools.filter((t) => t.section === 'main'),
    [filteredVaultTools]
  );
  const shortcutTools = useMemo(
    () => filteredVaultTools.filter((t) => t.section === 'shortcut'),
    [filteredVaultTools]
  );
  const apkTools = useMemo(
    () => filteredVaultTools.filter((t) => t.section === 'apk'),
    [filteredVaultTools]
  );

  return (
    <div className="min-h-screen px-2.5 py-4 sm:px-5 sm:py-6 flex flex-col items-center">
      <div className="w-full max-w-[1380px] rounded-[28px] sm:rounded-[36px] border border-slate-700/70 bg-[#0b0f1b]/95 p-3.5 sm:p-6 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.95),inset_0_1px_2px_rgba(255,255,255,0.08)]">
        {/* ================= HEADER BAR ================= */}
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-2xl sm:rounded-full border border-slate-700/80 bg-gradient-to-r from-[#13192b] via-[#0e1322] to-[#13192b] px-4 py-2.5 shadow-[0_8px_20px_-6px_rgba(0,0,0,0.85),inset_0_1px_2px_rgba(255,255,255,0.1)]">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-cyan-400/70 bg-gradient-to-br from-cyan-400 via-blue-600 to-indigo-800 text-white shadow-[0_0_20px_-2px_rgba(56,189,248,0.65)]">
              <InfinityIcon className="h-6 w-6" />
            </div>
            <div>
              <h1 className="font-tech text-lg sm:text-xl font-extrabold tracking-wide bg-gradient-to-r from-white via-cyan-200 to-blue-300 bg-clip-text text-transparent">
                INFINITY FRP PRO
              </h1>
              <p className="text-[11px] font-medium text-slate-400">
                {lang === 'bilingual'
                  ? 'ਕੈਟੇਗਰੀ-ਵਾਈਜ਼ ਮੋਬਾਈਲ ਮਾਡਲ ਅਤੇ SoC ਕਰੰਟ ਹੱਬ'
                  : 'Category-Wise Model Tool & SoC Diagnostic Hub'}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Bilingual / English Toggle */}
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'bilingual' ? 'en' : 'bilingual'))}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-600/80 bg-slate-900/90 px-3 py-1.5 text-xs font-bold text-cyan-200 hover:border-cyan-400 transition-colors cursor-pointer"
            >
              <Globe className="h-3.5 w-3.5 text-cyan-400" />
              {lang === 'bilingual' ? 'ਪੰਜਾਬੀ + EN' : 'English'}
            </button>

            <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-950/40 px-3 py-1.5 text-xs font-bold text-emerald-300">
              <Database className="h-3.5 w-3.5" />
              {core76Count} LINKS · {MOBILE_MODELS.length} SERIES
            </div>
          </div>
        </header>

        {/* ================= NAVIGATION & SEARCH DASHBOARD ================= */}
        <div className="mt-4 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-3">
          {/* Mode Tabs */}
          <div className="grid grid-cols-3 sm:flex items-center gap-1.5 rounded-2xl border border-slate-800 bg-[#070a13] p-1.5">
            <button
              type="button"
              onClick={() => setViewMode('categories')}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-3 sm:px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'categories'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-[0_0_18px_-4px_rgba(6,182,212,0.6)]'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Layers className="h-4 w-4 shrink-0" />
              <span className="truncate">
                {lang === 'bilingual' ? 'ਕੈਟੇਗਰੀ (Brand)' : 'Brand Categories'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('soc-board')}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-3 sm:px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'soc-board'
                  ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-slate-950 shadow-[0_0_18px_-4px_rgba(251,191,36,0.6)]'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Cpu className="h-4 w-4 shrink-0" />
              <span className="truncate">
                {lang === 'bilingual' ? 'SoC ਕਰੰਟ (mA)' : 'SoC Current'}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setViewMode('all-76')}
              className={`flex items-center justify-center gap-1.5 rounded-xl px-3 sm:px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'all-76'
                  ? 'bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-[0_0_18px_-4px_rgba(168,85,247,0.6)]'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <LayoutGrid className="h-4 w-4 shrink-0" />
              <span className="truncate">
                {lang === 'bilingual' ? 'ਸਾਰੇ 76 ਟੂਲ' : 'All 76 Tools'}
              </span>
            </button>
          </div>

          {/* Search Bar */}
          <div className="pcb-inset relative flex flex-1 items-center rounded-2xl border border-slate-700/70 px-3.5 py-2.5 focus-within:border-cyan-400/80 transition-colors">
            <Search className="mr-2.5 h-4 w-4 shrink-0 text-cyan-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={
                lang === 'bilingual'
                  ? 'ਮਾਡਲ, ਬ੍ਰਾਂਡ ਜਾਂ ਟੂਲ ਲੱਭੋ (ਜਿਵੇਂ Vivo Y21, Oppo A54, *#0*#, FRP_Bypass)...'
                  : 'Search model, brand, chipset or tool (e.g. Vivo Y21, Oppo A54, *#0*#, APK)...'
              }
              className="w-full bg-transparent text-xs sm:text-sm font-medium text-white placeholder:text-slate-500 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="ml-2 rounded-full bg-slate-800 p-1 text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Instant Model Search Jump Pills */}
        {matchedModelsFromSearch.length > 0 && (
          <div className="mt-3 flex flex-wrap items-center gap-2 rounded-2xl border border-cyan-500/35 bg-cyan-950/25 px-3.5 py-2.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-1">
              <Sparkles className="h-3.5 w-3.5" />
              {lang === 'bilingual' ? 'ਮਿਲੇ ਮਾਡਲ (ਖੋਲ੍ਹੋ):' : 'Jump to Model:'}
            </span>
            {matchedModelsFromSearch.map((model) => (
              <button
                key={model.id}
                type="button"
                onClick={() => handleJumpToModel(model.brand, model.id)}
                className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/50 bg-slate-900/90 px-3 py-1 text-xs font-bold text-white hover:bg-cyan-500/20 transition-colors cursor-pointer"
              >
                <span>{model.name}</span>
                <span className="text-[10px] font-semibold text-cyan-300">
                  ({model.chipset})
                </span>
              </button>
            ))}
          </div>
        )}

        {/* ================= 5-CHIPSET NEON MINI STRIP (UPLOADED IMAGE SIGNATURE) ================= */}
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
          {(['MTK', 'Exynos', 'QLM', 'Apple', 'Kirin_Hisilicon'] as ChipsetId[]).map(
            (chipId) => {
              const p = CHIPSET_PROFILES[chipId];
              const isSelected = viewMode === 'soc-board' && selectedChipFilter === chipId;
              return (
                <button
                  key={chipId}
                  type="button"
                  onClick={() => {
                    setSelectedChipFilter(chipId);
                    setViewMode('soc-board');
                  }}
                  className={`flex items-center justify-between gap-2 rounded-xl border bg-[#070b14]/95 px-2.5 py-2 text-left transition-all hover:-translate-y-0.5 cursor-pointer ${
                    p.borderClass
                  } ${isSelected ? 'ring-2 ring-white/80' : ''}`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <ChipsetICVisual chipset={chipId} size="sm" />
                    <div className="min-w-0">
                      <div
                        className={`inline-block rounded-full bg-gradient-to-r px-2 py-0.5 font-tech text-[10px] font-extrabold ${p.pillGradient}`}
                      >
                        {p.badgeLabel}
                      </div>
                      <div className="mt-1 font-tech text-[11px] font-bold text-slate-200 truncate">
                        {p.currentDisplay}
                      </div>
                    </div>
                  </div>
                </button>
              );
            }
          )}
        </div>

        {/* ================= MAIN WORKSPACE ================= */}
        <main className="mt-5">
          {viewMode === 'categories' && (
            <div className="space-y-5">
              {/* Brand Category Selector Strip */}
              <div>
                <div className="mb-2.5 flex items-center justify-between">
                  <h2 className="font-tech text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-300 flex items-center gap-2">
                    <Wrench className="h-4 w-4 text-cyan-400" />
                    {lang === 'bilingual'
                      ? 'ਬ੍ਰਾਂਡ ਕੈਟੇਗਰੀ ਚੁਣੋ (Vivo, Oppo, Samsung, Xiaomi, Huawei...)'
                      : 'SELECT PHONE BRAND CATEGORY'}
                  </h2>
                  <button
                    type="button"
                    onClick={() => setViewMode('all-76')}
                    className="text-xs font-bold text-cyan-300 hover:text-cyan-200 underline underline-offset-4 cursor-pointer"
                  >
                    {lang === 'bilingual' ? 'ਸਾਰੇ 76 ਟੂਲ ਦੇਖੋ →' : 'View All 76 Tools →'}
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
                  {BRAND_CATEGORIES.map((brand) => {
                    const isActive = selectedBrand === brand.id;
                    const modelCount = MOBILE_MODELS.filter((m) => m.brand === brand.id).length;
                    return (
                      <button
                        key={brand.id}
                        type="button"
                        onClick={() =>
                          handleSelectBrand(brand.id as Exclude<BrandId, 'all'>)
                        }
                        className={`pcb-card group flex flex-col items-start justify-between rounded-2xl border-2 p-3 text-left transition-all cursor-pointer ${
                          isActive
                            ? `${brand.borderClass} ${brand.glowClass} bg-slate-900/95 -translate-y-0.5`
                            : 'border-slate-800/90 opacity-85 hover:opacity-100 hover:border-slate-600'
                        }`}
                      >
                        <div className="flex w-full items-center justify-between">
                          <div
                            className={`flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${brand.badgeBg} text-white shadow-md`}
                          >
                            <BrandLogoMark brand={brand.id} className="h-5 w-5" />
                          </div>
                          <span className="rounded-md bg-slate-950/90 border border-slate-700/70 px-1.5 py-0.5 text-[10px] font-bold text-slate-300">
                            {modelCount} {lang === 'bilingual' ? 'ਮਾਡਲ' : 'Series'}
                          </span>
                        </div>

                        <div className="mt-2.5 w-full">
                          <div className="font-tech text-xs sm:text-[13px] font-extrabold text-white truncate">
                            {brand.name}
                          </div>
                          <div className="text-[10px] text-slate-400 truncate mt-0.5">
                            {lang === 'bilingual' ? brand.namePa : brand.defaultChipset}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Active Brand Category Workspace */}
              <BrandCategoryWorkspace
                brandId={selectedBrand}
                selectedModelId={selectedModelId}
                onSelectModel={setSelectedModelId}
                lang={lang}
                searchQuery={searchQuery}
                onExecuteTool={handleExecuteTool}
                onCopyTool={handleCopyTool}
                onDialSecretCode={handleDialSecretCode}
              />
            </div>
          )}

          {viewMode === 'soc-board' && (
            <div className="space-y-6">
              <SocCurrentBoard
                lang={lang}
                selectedChipset={selectedChipFilter}
                onSelectChipset={(chip) => setSelectedChipFilter(chip)}
              />

              {/* Filtered Models for Selected SoC */}
              {selectedChipFilter && (
                <div className="pcb-card rounded-3xl border border-slate-700/80 p-4 sm:p-5 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-3">
                    <div className="flex items-center gap-3">
                      <CurrentSplashBadge chipset={selectedChipFilter} lang={lang} compact />
                      <div>
                        <h3 className="font-tech text-base sm:text-lg font-extrabold text-white">
                          {selectedChipFilter} Models & Compatible Tools
                        </h3>
                        <p className="text-xs text-slate-400">
                          {lang === 'bilingual'
                            ? 'ਕਿਸੇ ਵੀ ਮਾਡਲ ਤੇ ਕਲਿੱਕ ਕਰਕੇ ਸਿੱਧਾ ਉਸਦੇ ਫੰਕਸ਼ਨ ਖੋਲ੍ਹੋ'
                            : 'Click any model below to open its category-wise repair functions'}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedChipFilter(null)}
                      className="rounded-xl border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-300 hover:text-white cursor-pointer"
                    >
                      Clear Filter
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {chipsetFilteredModels.map((model) => (
                      <button
                        key={model.id}
                        type="button"
                        onClick={() => handleJumpToModel(model.brand, model.id)}
                        className="flex flex-col justify-between rounded-2xl border border-slate-700/80 bg-slate-950/85 p-3.5 text-left hover:border-cyan-400/80 transition-all cursor-pointer"
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-300">
                              {model.brand}
                            </span>
                            <span className="rounded bg-slate-900 border border-slate-700 px-2 py-0.5 text-[10px] font-semibold text-slate-300">
                              {model.androidVersion}
                            </span>
                          </div>
                          <div className="mt-1 font-tech text-sm font-bold text-white">
                            {model.name}
                          </div>
                          <div className="mt-1 text-xs text-slate-400">{model.socExact}</div>
                        </div>
                        <div className="mt-3 text-[11px] font-bold text-emerald-300">
                          {lang === 'bilingual' ? 'ਫੰਕਸ਼ਨ ਖੋਲ੍ਹੋ →' : 'Open Model Functions →'}
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {viewMode === 'all-76' && (
            <div className="space-y-8">
              {mainTools.length === 0 &&
              shortcutTools.length === 0 &&
              apkTools.length === 0 ? (
                <div className="pcb-card rounded-3xl border border-slate-800 p-8 text-center">
                  <p className="text-sm font-semibold text-slate-300">
                    {lang === 'bilingual'
                      ? `"${searchQuery}" ਨਾਲ ਕੋਈ ਟੂਲ ਨਹੀਂ ਮਿਲਿਆ।`
                      : `No tools matched "${searchQuery}".`}
                  </p>
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="mt-3 rounded-xl border border-cyan-500/40 bg-cyan-500/15 px-4 py-2 text-xs font-bold text-cyan-200 hover:bg-cyan-500/25 cursor-pointer"
                  >
                    {lang === 'bilingual' ? 'ਸਰਚ ਸਾਫ਼ ਕਰੋ' : 'Clear Search'}
                  </button>
                </div>
              ) : (
                <>
                  {/* Section 1: Main Tools (28) */}
                  {mainTools.length > 0 && (
                    <section>
                      <div className="mb-3.5 flex items-center justify-between border-b border-slate-800 pb-2.5">
                        <h2 className="font-tech text-sm sm:text-base font-extrabold uppercase tracking-wider text-cyan-300 flex items-center gap-2">
                          <Wrench className="h-4 w-4" />
                          {lang === 'bilingual'
                            ? `ਮੁੱਖ ਟੂਲ ਅਤੇ APK (${mainTools.length})`
                            : `MAIN TOOLS & APK (${mainTools.length})`}
                        </h2>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3">
                        {mainTools.map((tool) => (
                          <ToolCard
                            key={tool.id}
                            tool={tool}
                            lang={lang}
                            onExecute={handleExecuteTool}
                            onCopy={handleCopyTool}
                          />
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Section 2: Direct Shortcuts (20) */}
                  {shortcutTools.length > 0 && (
                    <section>
                      <div className="mb-3.5 flex items-center justify-between border-b border-slate-800 pb-2.5">
                        <h2 className="font-tech text-sm sm:text-base font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-2">
                          <Bolt className="h-4 w-4" />
                          {lang === 'bilingual'
                            ? `ਸਿੱਧੇ ਐਪ ਸ਼ਾਰਟਕੱਟ (${shortcutTools.length})`
                            : `DIRECT SHORTCUTS (${shortcutTools.length})`}
                        </h2>
                      </div>
                      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3">
                        {shortcutTools.map((tool) => (
                          <ToolCard
                            key={tool.id}
                            tool={tool}
                            lang={lang}
                            onExecute={handleExecuteTool}
                            onCopy={handleCopyTool}
                          />
                        ))}
                      </div>
                    </section>
                  )}

                  {/* Section 3: Direct APK Downloads (28) */}
                  {apkTools.length > 0 && (
                    <section>
                      <div className="mb-3.5 flex items-center justify-between border-b border-slate-800 pb-2.5">
                        <h2 className="font-tech text-sm sm:text-base font-extrabold uppercase tracking-wider text-emerald-300 flex items-center gap-2">
                          <FileDown className="h-4 w-4" />
                          {lang === 'bilingual'
                            ? `ਸਿੱਧੇ APK ਡਾਊਨਲੋਡ (${apkTools.length})`
                            : `DIRECT APK DOWNLOADS (${apkTools.length})`}
                        </h2>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                        {apkTools.map((tool) => (
                          <ToolCard
                            key={tool.id}
                            tool={tool}
                            lang={lang}
                            layout="wide"
                            onExecute={handleExecuteTool}
                            onCopy={handleCopyTool}
                          />
                        ))}
                      </div>
                    </section>
                  )}
                </>
              )}
            </div>
          )}
        </main>

        {/* ================= FOOTER ================= */}
        <footer className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/80 pt-4 text-[11px] text-slate-400">
          <div className="flex items-center gap-2 font-tech font-bold text-slate-300">
            <InfinityIcon className="h-4 w-4 text-cyan-400" />
            INFINITY FRP PRO · CATEGORY & SoC HARDWARE EDITION
          </div>
          <div>
            {lang === 'bilingual'
              ? '76+ ਫੰਕਸ਼ਨਲ ਲਿੰਕ · Vivo, Oppo, Samsung, Xiaomi, Huawei, Infinix ਤੇ SoC ਕਰੰਟ ਗਾਈਡ'
              : '76+ Functional Links · Brand & Model Category Filtering + DC Power Boot Current'}
          </div>
        </footer>
      </div>

      {/* ================= FLOATING EXECUTION TOAST ================= */}
      {feedback && (
        <div className="fixed bottom-4 right-4 z-50 w-[calc(100%-2rem)] max-w-sm rounded-2xl border border-cyan-400/60 bg-[#0b1222]/95 p-3.5 shadow-[0_12px_32px_rgba(0,0,0,0.9)] backdrop-blur-md">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-start gap-2.5 min-w-0">
              <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cyan-500/20 text-cyan-300">
                {feedback.actionType === 'apk' ? (
                  <Download className="h-4 w-4" />
                ) : feedback.actionType === 'dial' ? (
                  <Phone className="h-4 w-4" />
                ) : (
                  <Check className="h-4 w-4" />
                )}
              </div>
              <div className="min-w-0">
                <div className="text-xs font-bold text-white truncate">
                  {feedback.title}
                </div>
                <div className="mt-0.5 truncate text-[11px] text-cyan-300">
                  {feedback.actionType === 'intent'
                    ? 'Sending Android Intent (browser fallback active)...'
                    : feedback.actionType === 'apk'
                    ? 'Starting direct APK download...'
                    : feedback.actionType === 'dial'
                    ? 'Opening Phone Dialer USSD...'
                    : feedback.actionType === 'copy'
                    ? 'Copied to clipboard!'
                    : 'Opening link...'}
                </div>
                <div className="mt-1 truncate font-mono text-[10px] text-slate-400">
                  {feedback.target}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              className="rounded-lg p-1 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
