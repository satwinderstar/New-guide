import { BrandId } from './toolsData';

export type ChipsetId = 'MTK' | 'Exynos' | 'QLM' | 'Apple' | 'Kirin_Hisilicon';

export interface ChipsetProfile {
  id: ChipsetId;
  badgeLabel: string;
  chipTopText: string;
  chipMidText: string;
  chipBottomText: string;
  brandSubLabel: string;
  currentConsumptionPa: string;
  currentRange: string;
  currentDisplay: string;
  bootMode: string;
  bootModePa: string;
  diagnosticTip: string;
  diagnosticTipPa: string;
  accentColor: 'yellow' | 'blue' | 'green' | 'red' | 'purple';
  borderClass: string;
  glowClass: string;
  pillGradient: string;
  splashColor: string;
  textAccent: string;
}

export const CHIPSET_PROFILES: Record<ChipsetId, ChipsetProfile> = {
  MTK: {
    id: 'MTK',
    badgeLabel: 'MTK',
    chipTopText: 'MEDIATEK',
    chipMidText: 'MT6765',
    chipBottomText: '2V CTP7H204',
    brandSubLabel: 'MEDIATEK',
    currentConsumptionPa: 'ਕਰੰਟ ਦੀ ਖਪਤ',
    currentRange: '38 - 60 mA',
    currentDisplay: '38 _ 60mA',
    bootMode: 'BROM / Preloader (Vol+ & Vol-)',
    bootModePa: 'BROM / Preloader (Vol+ ਅਤੇ Vol- ਦਬਾ ਕੇ USB ਲਗਾਓ)',
    diagnosticTip: 'Normal pre-boot pulse stabilizes between 38–60mA before display logo.',
    diagnosticTipPa: 'ਪਾਵਰ ਬਟਨ ਦਬਾਉਣ ਤੇ ਸਹੀ ਬੋਰਡ 38 ਤੋਂ 60mA ਕਰੰਟ ਲੈਂਦਾ ਹੈ। 0mA = Power IC, 150mA+ = Shorting.',
    accentColor: 'yellow',
    borderClass: 'border-amber-400/70',
    glowClass: 'shadow-[0_0_25px_-4px_rgba(251,191,36,0.45)]',
    pillGradient: 'from-amber-300 via-amber-400 to-orange-500 text-slate-950',
    splashColor: '#facc15',
    textAccent: 'text-amber-300',
  },
  Exynos: {
    id: 'Exynos',
    badgeLabel: 'Exynos',
    chipTopText: 'SAMSUNG',
    chipMidText: 'Exynos',
    chipBottomText: 'SEC SOC',
    brandSubLabel: 'SAMSUNG',
    currentConsumptionPa: 'ਕਰੰਟ ਦੀ ਖਪਤ',
    currentRange: '50 - 70 mA',
    currentDisplay: '50 _ 70mA',
    bootMode: 'Download Mode / *#0*# Test ADB',
    bootModePa: 'Download Mode / *#0*# ਟੈਸਟ ਮੋਡ ADB',
    diagnosticTip: 'Samsung Exynos boot sequence draws 50–70mA initial current on DC supply.',
    diagnosticTipPa: 'ਸੈਮਸੰਗ Exynos CPU 50 ਤੋਂ 70mA ਬੂਟ ਕਰੰਟ ਲੈਂਦਾ ਹੈ। Test Mode (*#0*#) ਨਾਲ FRP ਬਾਈਪਾਸ ਆਸਾਨ ਹੈ।',
    accentColor: 'blue',
    borderClass: 'border-sky-400/70',
    glowClass: 'shadow-[0_0_25px_-4px_rgba(56,189,248,0.45)]',
    pillGradient: 'from-sky-400 via-blue-500 to-blue-700 text-white',
    splashColor: '#38bdf8',
    textAccent: 'text-sky-300',
  },
  QLM: {
    id: 'QLM',
    badgeLabel: 'QLM',
    chipTopText: 'QUALCOMM',
    chipMidText: 'QCN',
    chipBottomText: 'QDM660 001',
    brandSubLabel: 'Qualcomm',
    currentConsumptionPa: 'ਕਰੰਟ ਦੀ ਖਪਤ',
    currentRange: '70 - 90 mA',
    currentDisplay: '70 _ 90mA',
    bootMode: 'EDL 9008 Mode (Test Point / Vol+ & -)',
    bootModePa: 'EDL 9008 ਪੋਰਟ (Test Point ਜਾਂ Vol+ / Vol-)',
    diagnosticTip: 'Qualcomm Snapdragon draws 70–90mA during primary bootloader check.',
    diagnosticTipPa: 'Qualcomm QLM ਬੋਰਡ 70 ਤੋਂ 90mA ਕਰੰਟ ਚੱਕਦਾ ਹੈ। 9008 Port ਜਾਂ Browser Intent ਵਰਤੋਂ।',
    accentColor: 'green',
    borderClass: 'border-emerald-400/70',
    glowClass: 'shadow-[0_0_25px_-4px_rgba(34,197,94,0.45)]',
    pillGradient: 'from-emerald-400 via-green-500 to-emerald-700 text-slate-950',
    splashColor: '#22c55e',
    textAccent: 'text-emerald-300',
  },
  Apple: {
    id: 'Apple',
    badgeLabel: 'Apple',
    chipTopText: 'Apple',
    chipMidText: 'A15',
    chipBottomText: 'Bionic',
    brandSubLabel: 'Apple iOS',
    currentConsumptionPa: 'ਕਰੰਟ ਦੀ ਖਪਤ',
    currentRange: '80 - 110 mA',
    currentDisplay: '80 _ 110mA',
    bootMode: 'Recovery / DFU Mode (Vol+ / Vol- / Side)',
    bootModePa: 'Recovery / DFU ਮੋਡ (Vol+ / Vol- / Power)',
    diagnosticTip: 'Apple A-Series Bionic logic board initial boot current triggers at 80–110mA.',
    diagnosticTipPa: 'iPhone A-Series ਬੋਰਡ DC ਸਪਲਾਈ ਤੇ 80 ਤੋਂ 110mA ਕਰੰਟ ਲੈਂਦਾ ਹੈ (Tristar/Hydra IC ਚੈੱਕ)।',
    accentColor: 'red',
    borderClass: 'border-rose-500/75',
    glowClass: 'shadow-[0_0_25px_-4px_rgba(244,63,94,0.45)]',
    pillGradient: 'from-rose-400 via-red-500 to-red-700 text-white',
    splashColor: '#ef4444',
    textAccent: 'text-rose-300',
  },
  Kirin_Hisilicon: {
    id: 'Kirin_Hisilicon',
    badgeLabel: 'Kirin_Hisilicon',
    chipTopText: 'Kirin',
    chipMidText: 'HiSilicon',
    chipBottomText: 'HUAWEI',
    brandSubLabel: 'HUAWEI | HISILICON',
    currentConsumptionPa: 'ਕਰੰਟ ਦੀ ਖਪਤ',
    currentRange: '40 mA',
    currentDisplay: '40mA',
    bootMode: 'USB COM 1.0 / Emergency Backup',
    bootModePa: 'USB COM 1.0 ਟੈਸਟ ਪੁਆਇੰਟ / Safe Mode',
    diagnosticTip: 'Huawei Kirin HiSilicon stable initial current hovers cleanly around 40mA.',
    diagnosticTipPa: 'Huawei Kirin CPU ਬੂਟ ਵੇਲੇ 40mA ਦੇ ਨੇੜੇ ਕਰੰਟ ਦਿਖਾਉਂਦਾ ਹੈ। Phone Clone ਜਾਂ Safe Mode ਵਰਤੋਂ।',
    accentColor: 'purple',
    borderClass: 'border-violet-400/75',
    glowClass: 'shadow-[0_0_25px_-4px_rgba(168,85,247,0.45)]',
    pillGradient: 'from-violet-400 via-purple-500 to-indigo-700 text-white',
    splashColor: '#a855f7',
    textAccent: 'text-violet-300',
  },
};

export interface MobileModelSpec {
  id: string;
  brand: Exclude<BrandId, 'all'>;
  name: string;
  series: string;
  chipset: ChipsetId;
  socExact: string;
  androidVersion: string;
  recommendedToolIds: string[];
  secretCodes: { code: string; label: string; labelPa: string }[];
  methodTitle: string;
  methodTitlePa: string;
  methodSteps: string[];
  methodStepsPa: string[];
}

export interface BrandCategoryMeta {
  id: BrandId;
  name: string;
  namePa: string;
  tagline: string;
  taglinePa: string;
  defaultChipset: ChipsetId;
  accentHex: string;
  borderClass: string;
  badgeBg: string;
  glowClass: string;
}

export const BRAND_CATEGORIES: BrandCategoryMeta[] = [
  {
    id: 'vivo',
    name: 'VIVO',
    namePa: 'ਵੀਵੋ (Vivo)',
    tagline: 'EasyShare · Activity Launcher · FuntouchOS',
    taglinePa: 'EasyShare ਅਤੇ FuntouchOS ਟੂਲ',
    defaultChipset: 'MTK',
    accentHex: '#06b6d4',
    borderClass: 'border-cyan-400/70',
    badgeBg: 'from-cyan-500 to-blue-600',
    glowClass: 'shadow-[0_0_24px_-6px_rgba(6,182,212,0.5)]',
  },
  {
    id: 'oppo',
    name: 'OPPO / REALME',
    namePa: 'ਓਪੋ / ਰੀਅਲਮੀ',
    tagline: '*#813# · Clone Phone · ColorOS Bypass',
    taglinePa: '*#813# ਕੋਡ ਅਤੇ ColorOS ਬਾਈਪਾਸ',
    defaultChipset: 'QLM',
    accentHex: '#22c55e',
    borderClass: 'border-emerald-400/70',
    badgeBg: 'from-emerald-500 to-green-700',
    glowClass: 'shadow-[0_0_24px_-6px_rgba(34,197,94,0.5)]',
  },
  {
    id: 'samsung',
    name: 'SAMSUNG',
    namePa: 'ਸੈਮਸੰਗ (Samsung)',
    tagline: '*#0*# · Galaxy Store · Alliance Shield · Knox',
    taglinePa: '*#0*# ਟੈਸਟ ਮੋਡ, Galaxy Store ਅਤੇ Knox',
    defaultChipset: 'Exynos',
    accentHex: '#3b82f6',
    borderClass: 'border-blue-400/70',
    badgeBg: 'from-blue-500 to-indigo-700',
    glowClass: 'shadow-[0_0_24px_-6px_rgba(59,130,246,0.5)]',
  },
  {
    id: 'xiaomi',
    name: 'XIAOMI / REDMI',
    namePa: 'ਸ਼ੀਓਮੀ / ਰੈੱਡਮੀ / POCO',
    tagline: 'Mi File Mgr · Activity · Second Space',
    taglinePa: 'Mi ਫਾਈਲ ਮੈਨੇਜਰ ਅਤੇ MIUI ਸੈਟਿੰਗ',
    defaultChipset: 'QLM',
    accentHex: '#f97316',
    borderClass: 'border-orange-400/70',
    badgeBg: 'from-orange-500 to-amber-600',
    glowClass: 'shadow-[0_0_24px_-6px_rgba(249,115,22,0.5)]',
  },
  {
    id: 'huawei',
    name: 'HUAWEI / HONOR',
    namePa: 'ਹੁਆਵੇਈ / ਆਨਰ',
    tagline: 'Phone Clone · TestDPC · Kirin HiSilicon',
    taglinePa: 'Huawei Clone ਅਤੇ Kirin ਟੂਲ',
    defaultChipset: 'Kirin_Hisilicon',
    accentHex: '#a855f7',
    borderClass: 'border-violet-400/70',
    badgeBg: 'from-violet-500 to-purple-700',
    glowClass: 'shadow-[0_0_24px_-6px_rgba(168,85,247,0.5)]',
  },
  {
    id: 'infinix',
    name: 'INFINIX / TECNO',
    namePa: 'ਇਨਫਿਨਿਕਸ / ਟੈਕਨੋ',
    tagline: 'XShare · HiOS / XOS · MTK BROM',
    taglinePa: 'XShare ਅਤੇ MTK ਬਾਈਪਾਸ APK',
    defaultChipset: 'MTK',
    accentHex: '#eab308',
    borderClass: 'border-amber-400/70',
    badgeBg: 'from-amber-400 to-yellow-600',
    glowClass: 'shadow-[0_0_24px_-6px_rgba(234,179,8,0.45)]',
  },
  {
    id: 'apple',
    name: 'APPLE (iOS)',
    namePa: 'ਐਪਲ ਆਈਫੋਨ (iOS)',
    tagline: 'A-Series DC Current · DFU · Hardware Ref',
    taglinePa: 'iPhone ਬੂਟ ਕਰੰਟ ਅਤੇ DFU ਜਾਣਕਾਰੀ',
    defaultChipset: 'Apple',
    accentHex: '#ef4444',
    borderClass: 'border-rose-500/70',
    badgeBg: 'from-rose-500 to-red-700',
    glowClass: 'shadow-[0_0_24px_-6px_rgba(239,68,68,0.5)]',
  },
];

export const MOBILE_MODELS: MobileModelSpec[] = [
  // ================= VIVO MODELS =================
  {
    id: 'vivo-y21',
    brand: 'vivo',
    name: 'Vivo Y21 / Y21s / Y33s',
    series: 'Y-Series (MTK)',
    chipset: 'MTK',
    socExact: 'MediaTek Helio P35 / G80',
    androidVersion: 'Android 11 / 12 / 13',
    recommendedToolIds: [
      's-easyshare',
      'm-settings',
      's-googlesearch',
      'm-activity',
      'm-quicksc',
      'a-frpvnrom',
      'm-smartlock',
      'b-vivo-appstore',
    ],
    secretCodes: [
      { code: '*#*#4838#*#*', label: 'Testing / Phone Info', labelPa: 'ਫੋਨ ਟੈਸਟਿੰਗ ਮੀਨੂ' },
      { code: '*#558#', label: 'Factory Engineering Test', labelPa: 'Factory Test ਮੀਨੂ' },
    ],
    methodTitle: 'EasyShare + Activity Launcher / Reset Options',
    methodTitlePa: 'EasyShare + Activity Launcher ਨਾਲ FRP ਬਾਈਪਾਸ',
    methodSteps: [
      'Trigger TalkBack (Vol+ & Vol-) -> Say "Open Google Assistant" -> Launch YouTube -> Chrome.',
      'Tap "Settings" or "EasyShare (Vivo)" from the buttons below.',
      'Send Activity_launcher.apk & QuickShortcutMaker.apk via EasyShare from a second phone.',
      'Open Factory Test -> Engineering Test -> Back to Home / Initialize.',
    ],
    methodStepsPa: [
      'TalkBack (Vol+ ਅਤੇ Vol-) ਚਾਲੂ ਕਰਕੇ "Open Google Assistant" ਬੋਲੋ ਅਤੇ Chrome ਖੋਲ੍ਹੋ।',
      'ਹੇਠਾਂ ਦਿੱਤੇ ਬਟਨਾਂ ਵਿੱਚੋਂ "Settings" ਜਾਂ "EasyShare (Vivo)" ਖੋਲ੍ਹੋ।',
      'ਦੂਜੇ ਫੋਨ ਤੋਂ EasyShare ਰਾਹੀਂ Activity_launcher.apk ਭੇਜੋ।',
      'Activity Launcher ਵਿੱਚ Factory Test ਜਾਂ Android Setup disable ਕਰਕੇ ਬਾਈਪਾਸ ਕਰੋ।',
    ],
  },
  {
    id: 'vivo-y20',
    brand: 'vivo',
    name: 'Vivo Y20 / Y20i / Y20s / Y12s',
    series: 'Y-Series (Snapdragon)',
    chipset: 'QLM',
    socExact: 'Qualcomm Snapdragon 460',
    androidVersion: 'Android 10 / 11 / 12',
    recommendedToolIds: [
      'm-settings',
      's-easyshare',
      'm-smartlock',
      's-youtube',
      'a-quickshortcut',
      'a-gam8910',
      'a-frpbypass',
      'b-vivo-browser',
    ],
    secretCodes: [
      { code: '*#558#', label: 'Engineering Mode', labelPa: 'ਇੰਜੀਨੀਅਰਿੰਗ ਮੋਡ' },
      { code: '*#06#', label: 'IMEI Check', labelPa: 'IMEI ਨੰਬਰ ਚੈੱਕ' },
    ],
    methodTitle: 'Smart Lock PIN Set or Settings Reset',
    methodTitlePa: 'Smart Lock PIN ਜਾਂ Settings Reset ਤਰੀਕਾ',
    methodSteps: [
      'Open Chrome via YouTube Terms & Privacy.',
      'Click "Smart Lock" to directly set a new Screen Lock PIN/Pattern.',
      'If Smart Lock fails on Android 11/12, open "Settings" -> System -> Reset All Settings.',
      'Reboot and enter the newly created PIN to unlock.',
    ],
    methodStepsPa: [
      'YouTube Terms ਰਾਹੀਂ Chrome ਬ੍ਰਾਊਜ਼ਰ ਖੋਲ੍ਹੋ।',
      '"Smart Lock" ਬਟਨ ਦਬਾ ਕੇ ਸਿੱਧਾ ਨਵਾਂ Screen PIN ਜਾਂ Pattern ਲਗਾਓ।',
      'ਜੇ Android 11/12 ਤੇ Smart Lock ਨਾ ਲੱਗੇ ਤਾਂ "Settings" ਖੋਲ੍ਹ ਕੇ Reset All Settings ਕਰੋ।',
      'ਫੋਨ ਰੀਬੂਟ ਕਰਕੇ ਨਵਾਂ PIN ਭਰੋ ਤੇ ਅਨਲਾਕ ਕਰੋ।',
    ],
  },
  {
    id: 'vivo-y91',
    brand: 'vivo',
    name: 'Vivo Y91 / Y91i / Y93 / Y95 / Y15',
    series: 'Y9x / Y1x Legacy',
    chipset: 'MTK',
    socExact: 'MediaTek Helio P22 (MT6762)',
    androidVersion: 'Android 8.1 / 9',
    recommendedToolIds: [
      'a-gam8910',
      'a-frpbypass',
      'm-quicksc',
      'm-settings',
      'a-apex',
      'a-factorytest',
      's-googlesearch',
    ],
    secretCodes: [
      { code: '*#558#', label: 'Engineering Test', labelPa: 'Factory ਟੈਸਟ' },
    ],
    methodTitle: 'GAM 8-9-10 + FRP Bypass APK',
    methodTitlePa: 'GAM 8-9-10 ਅਤੇ FRP_Bypass.apk ਤਰੀਕਾ',
    methodSteps: [
      'Open Google Search or Chrome -> Download Android_8-9-10_GAM.apk first and install.',
      'Download and install FRP_Bypass.apk -> Open -> Three dots -> Browser Sign-in.',
      'Sign in with any active Gmail account and restart device.',
    ],
    methodStepsPa: [
      'ਪਹਿਲਾਂ Android_8-9-10_GAM.apk ਡਾਊਨਲੋਡ ਕਰਕੇ ਇੰਸਟਾਲ ਕਰੋ।',
      'ਫਿਰ FRP_Bypass.apk ਇੰਸਟਾਲ ਕਰਕੇ ਖੋਲ੍ਹੋ -> 3 ਡੌਟਸ -> Browser Sign-in ਕਰੋ।',
      'ਕੋਈ ਵੀ Gmail ਲੌਗਇਨ ਕਰਕੇ ਫੋਨ ਰੀਸਟਾਰਟ ਕਰੋ।',
    ],
  },
  {
    id: 'vivo-v23',
    brand: 'vivo',
    name: 'Vivo V21 / V23 / V25 / T1 / T2 5G',
    series: 'V & T 5G Series',
    chipset: 'MTK',
    socExact: 'Dimensity 800U / 920 / Snapdragon 695',
    androidVersion: 'Android 12 / 13 / 14',
    recommendedToolIds: [
      's-easyshare',
      'm-settings',
      'm-activity',
      'a-quickshortcut',
      's-assistant',
      's-chrome',
      'a-frpvnrom',
    ],
    secretCodes: [
      { code: '*#*#4838#*#*', label: 'Diagnostic Info', labelPa: 'ਡਾਇਗਨੌਸਟਿਕ ਜਾਣਕਾਰੀ' },
    ],
    methodTitle: 'EasyShare App Transfer + Activity Launcher',
    methodTitlePa: 'EasyShare ਰਾਹੀਂ ਐਪ ਟ੍ਰਾਂਸਫਰ (Android 12-14)',
    methodSteps: [
      'Open Google Assistant -> Say "Open Chrome".',
      'Click "EasyShare (Vivo)" to launch Phone Clone directly.',
      'Transfer QuickShortcutMaker or Activity_launcher.apk from working Android.',
      'Search "Android Setup" or "Factory Test" inside Activity Launcher to complete setup.',
    ],
    methodStepsPa: [
      'Google Assistant ਖੋਲ੍ਹ ਕੇ "Open Chrome" ਬੋਲੋ।',
      '"EasyShare (Vivo)" ਬਟਨ ਦਬਾ ਕੇ ਸਿੱਧਾ EasyShare ਖੋਲ੍ਹੋ।',
      'ਦੂਜੇ ਫੋਨ ਤੋਂ Activity_launcher.apk ਜਾਂ QuickShortcutMaker ਭੇਜੋ।',
      'Activity Launcher ਤੋਂ Android Setup / Factory Test ਚਲਾ ਕੇ ਬਾਈਪਾਸ ਪੂਰਾ ਕਰੋ।',
    ],
  },

  // ================= OPPO / REALME MODELS =================
  {
    id: 'oppo-a15',
    brand: 'oppo',
    name: 'Oppo A15 / A15s / A16 / A17',
    series: 'A-Series (MTK)',
    chipset: 'MTK',
    socExact: 'MediaTek Helio P35 (MT6765)',
    androidVersion: 'Android 10 / 11 / 12',
    recommendedToolIds: [
      'b-oppo-813',
      'b-oppo-clone',
      'm-settings',
      's-assistant',
      'm-activity',
      'a-frpvnrom',
      'm-smartlock',
    ],
    secretCodes: [
      { code: '*#813#', label: 'Emergency Bypass Code', labelPa: 'ਸਿੱਧਾ FRP ਬਾਈਪਾਸ ਕੋਡ' },
      { code: '*#812#', label: 'CN Emergency Bypass', labelPa: 'ਚਾਈਨਾ ਬਾਈਪਾਸ ਕੋਡ' },
      { code: '*#899#', label: 'Oppo Engineer Mode', labelPa: 'Engineer Mode' },
    ],
    methodTitle: 'Emergency Dial *#813# or Settings Reset / Clone Phone',
    methodTitlePa: 'ਐਮਰਜੈਂਸੀ ਕੋਡ *#813# ਜਾਂ Oppo Clone Phone ਤਰੀਕਾ',
    methodSteps: [
      'First try Emergency Call -> Dial *#813# (ColorOS 7/11 older patches bypass instantly!).',
      'If patched, open Settings from below -> Additional Settings -> Back up & Reset -> Erase All Data.',
      'Or launch "Oppo Clone Phone" and transfer Activity Launcher from another Android.',
    ],
    methodStepsPa: [
      'ਸਭ ਤੋਂ ਪਹਿਲਾਂ Emergency Call ਵਿੱਚ *#813# ਡਾਇਲ ਕਰੋ (ਪੁਰਾਣੇ ਪੈਚ ਸਿੱਧੇ ਖੁੱਲ੍ਹ ਜਾਂਦੇ ਹਨ)।',
      'ਜੇ ਕੋਡ ਨਾ ਚੱਲੇ ਤਾਂ ਹੇਠਾਂ "Settings" ਖੋਲ੍ਹ ਕੇ Additional Settings -> Reset Phone ਕਰੋ।',
      'ਜਾਂ "Oppo Clone Phone" ਖੋਲ੍ਹ ਕੇ ਦੂਜੇ ਫੋਨ ਤੋਂ Activity Launcher ਭੇਜੋ।',
    ],
  },
  {
    id: 'oppo-a54',
    brand: 'oppo',
    name: 'Oppo A53 / A54 / A55 / A57',
    series: 'A5x Series',
    chipset: 'QLM',
    socExact: 'Snapdragon 460 / Helio G35',
    androidVersion: 'Android 11 / 12 / 13',
    recommendedToolIds: [
      'm-settings',
      'b-oppo-clone',
      'b-oppo-813',
      's-chrome',
      's-youtube',
      'm-activity',
      'a-quickshortcut',
    ],
    secretCodes: [
      { code: '*#813#', label: 'Quick Bypass Code', labelPa: 'FRP Skip ਕੋਡ' },
      { code: '*#899#', label: 'Engineering Mode', labelPa: 'ਇੰਜੀਨੀਅਰਿੰਗ ਟੈਸਟ' },
    ],
    methodTitle: 'Settings -> Home Screen Layout / Clone Phone',
    methodTitlePa: 'Settings -> Home Layout ਜਾਂ Clone Phone ਤਰੀਕਾ',
    methodSteps: [
      'Open "Settings" shortcut below -> Go to Home Screen & Lock Screen -> Home Screen Layout (4x6).',
      'If System Reset is locked, use "Oppo Clone Phone" to migrate an APK launcher.',
      'Reset System Settings Only -> Reboot -> Wipe Data via Settings.',
    ],
    methodStepsPa: [
      'ਹੇਠਾਂ "Settings" ਖੋਲ੍ਹੋ -> Home Screen & Lock Screen -> Home Screen Layout ਤੇ ਕਲਿੱਕ ਕਰੋ।',
      'ਜਾਂ "Oppo Clone Phone" ਖੋਲ੍ਹ ਕੇ ਲਾਂਚਰ ਐਪ ਭੇਜੋ।',
      'Reset System Settings Only ਕਰਕੇ ਰੀਬੂਟ ਕਰੋ।',
    ],
  },
  {
    id: 'oppo-reno',
    brand: 'oppo',
    name: 'Oppo F19 / F21 Pro / Reno 6 / 7 / 8',
    series: 'F & Reno Series',
    chipset: 'QLM',
    socExact: 'Snapdragon 680 / Dimensity 900 / 1300',
    androidVersion: 'Android 12 / 13 / 14',
    recommendedToolIds: [
      'm-settings',
      'b-oppo-clone',
      's-assistant',
      's-chrome',
      'm-activity',
      'a-phoneclone',
      'a-quickshortcut',
    ],
    secretCodes: [
      { code: '*#899#', label: 'Engineer Mode', labelPa: 'Engineer Mode' },
      { code: '*#813#', label: 'Emergency Skip', labelPa: 'Skip ਕੋਡ' },
    ],
    methodTitle: 'ColorOS 12/13/14 Clone Phone + Settings Reset',
    methodTitlePa: 'ColorOS 12/13/14 Clone Phone ਅਤੇ Settings Reset',
    methodSteps: [
      'Launch "Settings" -> System Settings -> Back up and reset -> Reset phone -> Reset all settings.',
      'Alternatively open "Oppo Clone Phone" -> Receive data from spare phone -> Complete setup.',
    ],
    methodStepsPa: [
      '"Settings" ਖੋਲ੍ਹੋ -> System Settings -> Back up and reset -> Reset all settings ਕਰੋ।',
      'ਜਾਂ "Oppo Clone Phone" ਖੋਲ੍ਹ ਕੇ ਦੂਜੇ ਫੋਨ ਤੋਂ ਐਪ ਰੀਸਟੋਰ ਕਰੋ।',
    ],
  },
  {
    id: 'realme-c',
    brand: 'oppo',
    name: 'Realme C11 / C21 / C35 / Realme 8 / 9',
    series: 'Realme Series',
    chipset: 'MTK',
    socExact: 'Helio G35 / G95 / Snapdragon 680',
    androidVersion: 'Android 11 / 12 / 13',
    recommendedToolIds: [
      'b-oppo-813',
      'm-settings',
      'b-oppo-clone',
      'm-smartlock',
      'a-frpvnrom',
      'm-activity',
      's-chrome',
    ],
    secretCodes: [
      { code: '*#813#', label: 'Realme UI Bypass', labelPa: 'Realme Skip ਕੋਡ' },
      { code: '*#899#', label: 'Hardware Test', labelPa: 'ਹਾਰਡਵੇਅਰ ਟੈਸਟ' },
    ],
    methodTitle: 'Realme UI *#813# or Settings App Info Disable',
    methodTitlePa: 'Realme UI *#813# ਜਾਂ App Management Disable',
    methodSteps: [
      'Try *#813# on Emergency Dialer first.',
      'Open "Settings" -> Apps -> App Management -> Show System -> Disable Android Setup & Google Play Services.',
      'Or use Clone Phone / Reset all settings.',
    ],
    methodStepsPa: [
      'ਪਹਿਲਾਂ Emergency Dialer ਵਿੱਚ *#813# ਡਾਇਲ ਕਰੋ।',
      '"Settings" ਖੋਲ੍ਹ ਕੇ App Management ਵਿੱਚ Android Setup ਤੇ Play Services Disable ਕਰੋ।',
      'ਜਾਂ Clone Phone / Reset all settings ਵਰਤੋਂ।',
    ],
  },

  // ================= SAMSUNG MODELS =================
  {
    id: 'samsung-a12',
    brand: 'samsung',
    name: 'Galaxy A12 / A13 / A14 / M12',
    series: 'A1x / M1x Series',
    chipset: 'Exynos',
    socExact: 'Exynos 850 / Helio P35',
    androidVersion: 'Android 11 / 12 / 13 / 14',
    recommendedToolIds: [
      's-testcode',
      's-galaxystore',
      'm-alliance-g',
      's-allianceshield',
      'm-xmldisabler',
      's-smartswitch',
      'm-settings',
      's-myfiles',
    ],
    secretCodes: [
      { code: '*%230*%23', label: '*#0*# Test Mode (ADB)', labelPa: '*#0*# ਟੈਸਟ ਮੋਡ (USB ADB)' },
      { code: '*%230808%23', label: '*#0808# USB Settings', labelPa: '*#0808# USB ਸੈਟਿੰਗ' },
    ],
    methodTitle: '*#0*# Test Mode ADB or Galaxy Store Alliance Shield',
    methodTitlePa: '*#0*# ਟੈਸਟ ਮੋਡ ਜਾਂ Galaxy Store (Alliance Shield)',
    methodSteps: [
      'Tap "*#0*#" to open Samsung Diagnostic Menu -> Connect PC Tool to Enable ADB.',
      'For manual bypass: Open "Galaxy Store" -> Install OS / Launcher or Hidden Settings.',
      'Install Alliance Shield X ("Alliance G") or "Package_Disabler_Pro.apk" via "Samsung My Files".',
    ],
    methodStepsPa: [
      'ਸਭ ਤੋਂ ਆਸਾਨ: "*#0*#" ਦਬਾ ਕੇ Test Mode ਖੋਲ੍ਹੋ ਅਤੇ PC ਤੋਂ 1-Click ADB FRP ਕਰੋ।',
      'ਬਿਨਾਂ PC ਦੇ: "Galaxy Store" ਖੋਲ੍ਹੋ ਅਤੇ Hidden Settings / Launcher ਇੰਸਟਾਲ ਕਰੋ।',
      'ਫਿਰ "Alliance G" ਜਾਂ "Package_Disabler_Pro.apk" ਵਰਤੋਂ।',
    ],
  },
  {
    id: 'samsung-a32',
    brand: 'samsung',
    name: 'Galaxy A32 / A51 / A52 / A53 / A54',
    series: 'A3x / A5x Midrange',
    chipset: 'Exynos',
    socExact: 'Exynos 1280 / 1380 / Snapdragon 720G',
    androidVersion: 'Android 12 / 13 / 14',
    recommendedToolIds: [
      's-testcode',
      'm-knoxcheck',
      'm-alliance-p',
      's-galaxystore',
      'm-notification',
      'a-packagedisabler',
      's-securefolder',
      's-samsungbrowser',
    ],
    secretCodes: [
      { code: '*%230*%23', label: '*#0*# Test Mode', labelPa: '*#0*# ADB ਟੈਸਟ ਮੋਡ' },
      { code: '*%239900%23', label: '*#9900# SysDump', labelPa: 'SysDump ਮੀਨੂ' },
    ],
    methodTitle: 'Knox / Alliance Shield X + Notification Bar Method',
    methodTitlePa: 'Knox Check / Alliance Shield + Notification Bar',
    methodSteps: [
      'Test *#0*# first for PC ADB method.',
      'If doing on-device: Open "Samsung Browser" or "Galaxy Store" -> Download OS Launcher & Activity.',
      'Use "Alliance Shield" with Knox active or "Notification_Bar.apk" + "Package_Disabler_Pro.apk".',
    ],
    methodStepsPa: [
      'ਪਹਿਲਾਂ *#0*# ਟੈਸਟ ਮੋਡ ਚੈੱਕ ਕਰੋ।',
      'ਫੋਨ ਤੇ ਹੀ ਕਰਨ ਲਈ "Galaxy Store" ਜਾਂ "Samsung Browser" ਖੋਲ੍ਹੋ।',
      'KnoxCheck ਅਤੇ Alliance Shield / Package Disabler Pro ਰਾਹੀਂ Setup Wizard ਬੰਦ ਕਰੋ।',
    ],
  },
  {
    id: 'samsung-s22',
    brand: 'samsung',
    name: 'Galaxy S21 / S22 / S23 / S24 Ultra',
    series: 'Flagship S-Series',
    chipset: 'QLM',
    socExact: 'Snapdragon 8 Gen 1/2/3 / Exynos 2200',
    androidVersion: 'Android 13 / 14 / 15',
    recommendedToolIds: [
      's-testcode',
      's-galaxystore',
      's-smartswitch',
      's-samsungbrowser',
      'm-settings',
      's-securefolder',
      'm-xmldisabler',
    ],
    secretCodes: [
      { code: '*%230*%23', label: '*#0*# Hardware Test', labelPa: '*#0*# ਹਾਰਡਵੇਅਰ ਟੈਸਟ' },
    ],
    methodTitle: 'Test Mode *#0*# or Smart Switch / Secure Folder',
    methodTitlePa: '*#0*# ਟੈਸਟ ਮੋਡ ਜਾਂ Smart Switch / Secure Folder',
    methodSteps: [
      'Open Dialer via "*#0*#" for USB Debugging prompt.',
      'Or launch "Smart Switch" to restore backed-up launcher & settings from another Samsung phone.',
    ],
    methodStepsPa: [
      'USB Debugging ਲਈ "*#0*#" ਡਾਇਲ ਕਰੋ।',
      'ਜਾਂ "Smart Switch" ਖੋਲ੍ਹ ਕੇ ਦੂਜੇ Samsung ਤੋਂ ਡਾਟਾ ਅਤੇ ਐਪ ਰੀਸਟੋਰ ਕਰੋ।',
    ],
  },
  {
    id: 'samsung-legacy',
    brand: 'samsung',
    name: 'Galaxy J4 / J6 / J7 / A10 / A20 / A30',
    series: 'Legacy J & Ax0',
    chipset: 'Exynos',
    socExact: 'Exynos 7870 / 7884 / 7904',
    androidVersion: 'Android 8 / 9 / 10',
    recommendedToolIds: [
      'm-smartlock',
      'a-gam8910',
      'a-frpbypass',
      'm-esfile',
      'a-menubutton',
      's-galaxystore',
      'a-frp7',
    ],
    secretCodes: [
      { code: '*%230*%23', label: '*#0*# Test Mode', labelPa: '*#0*# ਟੈਸਟ ਮੋਡ' },
    ],
    methodTitle: 'Smart Lock PIN / GAM 8-9-10 + FRP_Bypass.apk',
    methodTitlePa: 'Smart Lock PIN ਜਾਂ GAM + FRP_Bypass.apk',
    methodSteps: [
      'Click "Smart Lock" -> Set a 4-digit PIN directly -> Reboot.',
      'Or install "Android_8-9-10_GAM.apk" and "FRP_Bypass.apk" via "Samsung My Files" / "ES File".',
    ],
    methodStepsPa: [
      '"Smart Lock" ਖੋਲ੍ਹ ਕੇ ਸਿੱਧਾ ਨਵਾਂ 4-ਅੰਕਾਂ ਦਾ PIN ਸੈੱਟ ਕਰੋ।',
      'ਜਾਂ Samsung My Files ਤੋਂ Android_8-9-10_GAM.apk ਅਤੇ FRP_Bypass.apk ਇੰਸਟਾਲ ਕਰੋ।',
    ],
  },

  // ================= XIAOMI / REDMI / POCO MODELS =================
  {
    id: 'xiaomi-redmi9',
    brand: 'xiaomi',
    name: 'Redmi 9 / 9A / 9C / 10A / POCO C3',
    series: 'Redmi Entry (MTK)',
    chipset: 'MTK',
    socExact: 'MediaTek Helio G25 / G35 / G80',
    androidVersion: 'Android 10 / 11 / 12 (MIUI 12/13)',
    recommendedToolIds: [
      'm-settings',
      's-mifile',
      'm-activity',
      'a-quickshortcut',
      'b-xiaomi-getapps',
      'm-smartlock',
      'a-frpvnrom',
    ],
    secretCodes: [
      { code: '*#*#6484#*#*', label: 'MIUI CIT Hardware Test', labelPa: 'MIUI CIT ਟੈਸਟ ਮੀਨੂ' },
    ],
    methodTitle: 'Activity Launcher (Second Space) or Settings Accessibility',
    methodTitlePa: 'Activity Launcher (Second Space) ਜਾਂ Settings ਤਰੀਕਾ',
    methodSteps: [
      'Open "Settings" -> Additional Settings -> Accessibility -> Accessibility Menu ON.',
      'Or install "Activity_launcher.apk" via "Mi File Manager" / "ShareMe".',
      'Search "Second Space" inside Activity Launcher -> Turn on Second Space -> Reboot.',
    ],
    methodStepsPa: [
      '"Settings" ਖੋਲ੍ਹ ਕੇ Accessibility Menu ON ਕਰੋ ਜਾਂ Mi File Manager ਤੋਂ Activity Launcher ਭੇਜੋ।',
      'Activity Launcher ਵਿੱਚ "Second Space" ਲੱਭ ਕੇ ਚਾਲੂ ਕਰੋ ਅਤੇ ਫੋਨ ਰੀਸਟਾਰਟ ਕਰੋ।',
    ],
  },
  {
    id: 'xiaomi-note10',
    brand: 'xiaomi',
    name: 'Redmi Note 8 / Note 9 / Note 10 / Note 11',
    series: 'Redmi Note Series',
    chipset: 'QLM',
    socExact: 'Snapdragon 665 / 678 / 680',
    androidVersion: 'Android 11 / 12 / 13 (MIUI 13/14)',
    recommendedToolIds: [
      'm-settings',
      's-mifile',
      's-assistant',
      'm-activity',
      'b-xiaomi-getapps',
      'a-quickshortcut',
      's-youtube',
    ],
    secretCodes: [
      { code: '*#*#6484#*#*', label: 'CIT Menu', labelPa: 'CIT ਹਾਰਡਵੇਅਰ ਟੈਸਟ' },
    ],
    methodTitle: 'MIUI 13/14 Activity Launcher + ShareMe Transfer',
    methodTitlePa: 'MIUI 13/14 Activity Launcher + ShareMe ਤਰੀਕਾ',
    methodSteps: [
      'Open Google Assistant -> Say "Open Settings" or "Open YouTube".',
      'Launch "Mi GetApps / ShareMe" to receive Activity_launcher.apk.',
      'Open Activity Launcher -> Find "Android Setup" or "Second Space Fingerprint" -> Skip.',
    ],
    methodStepsPa: [
      'Google Assistant ਤੋਂ "Open Settings" ਜਾਂ "Open YouTube" ਬੋਲੋ।',
      'ShareMe / Mi File Manager ਰਾਹੀਂ Activity_launcher.apk ਇੰਸਟਾਲ ਕਰੋ।',
      'Second Space Fingerprint ਸੈੱਟ ਕਰਕੇ FRP ਬਾਈਪਾਸ ਕਰੋ।',
    ],
  },
  {
    id: 'xiaomi-note12',
    brand: 'xiaomi',
    name: 'Redmi Note 12 / 13 / 13C / POCO X5',
    series: 'HyperOS / MIUI 14',
    chipset: 'QLM',
    socExact: 'Snapdragon 685 / 4 Gen 1 / Helio G85',
    androidVersion: 'Android 13 / 14 (HyperOS)',
    recommendedToolIds: [
      'm-settings',
      's-mifile',
      'm-activity',
      's-assistant',
      'b-xiaomi-getapps',
      's-chrome',
    ],
    secretCodes: [
      { code: '*#*#6484#*#*', label: 'CIT Diagnostic', labelPa: 'CIT ਡਾਇਗਨੌਸਟਿਕ' },
    ],
    methodTitle: 'HyperOS Settings -> Second Space / Region Swap',
    methodTitlePa: 'HyperOS Settings -> Second Space / Accessibility',
    methodSteps: [
      'Launch "Settings" -> Apps -> Manage Apps -> Find Apps -> Download Activity Launcher.',
      'Inside Activity Launcher, locate "SecondSpace" or "Setup Wizard" to complete.',
    ],
    methodStepsPa: [
      '"Settings" ਖੋਲ੍ਹ ਕੇ Apps -> Manage Apps -> GetApps ਤੋਂ Activity Launcher ਡਾਊਨਲੋਡ ਕਰੋ।',
      'Activity Launcher ਵਿੱਚ SecondSpace ਖੋਲ੍ਹ ਕੇ ਬਾਈਪਾਸ ਕਰੋ।',
    ],
  },

  // ================= HUAWEI / HONOR MODELS =================
  {
    id: 'huawei-p30',
    brand: 'huawei',
    name: 'Huawei P20 / P30 / P30 Lite / Nova 5T',
    series: 'Kirin Flagship/Mid',
    chipset: 'Kirin_Hisilicon',
    socExact: 'HiSilicon Kirin 710 / 980',
    androidVersion: 'Android 9 / 10 (EMUI 10/11)',
    recommendedToolIds: [
      'm-clonehuawei',
      'a-huaweiclone',
      'a-filecommander',
      'm-settings',
      'a-testdpc',
      'a-frpbypass',
      'a-googlesetting',
    ],
    secretCodes: [
      { code: '*#*#2846579#*#*', label: 'Huawei ProjectMenu', labelPa: 'Huawei Project Menu' },
    ],
    methodTitle: 'Safe Mode Reset or Huawei Phone Clone',
    methodTitlePa: 'Safe Mode Reset ਜਾਂ Huawei Phone Clone ਤਰੀਕਾ',
    methodSteps: [
      'For EMUI 9/10: Enter Recovery -> Wipe Cache + Safe Mode -> Open Settings -> Reset All Settings.',
      'Or tap "CloneHuawei" / "Huawei_Phone_Clone.apk" to migrate Nova/Apex Launcher and Settings.',
    ],
    methodStepsPa: [
      'EMUI 9/10 ਲਈ Recovery -> Safe Mode ਵਿੱਚ ਜਾ ਕੇ Settings ਤੋਂ Reset All Settings ਕਰੋ।',
      'ਜਾਂ "CloneHuawei" ਰਾਹੀਂ ਦੂਜੇ ਫੋਨ ਤੋਂ Launcher ਅਤੇ File Commander ਭੇਜੋ।',
    ],
  },
  {
    id: 'huawei-y9',
    brand: 'huawei',
    name: 'Huawei Y6 / Y7 / Y9 (2019) / Honor 9X',
    series: 'Y-Series / Honor',
    chipset: 'Kirin_Hisilicon',
    socExact: 'HiSilicon Kirin 710F / 810',
    androidVersion: 'Android 8.1 / 9 / 10',
    recommendedToolIds: [
      'a-huaweiclone',
      'a-gam9',
      'a-gam8910',
      'a-frpbypass',
      'a-testdpc',
      'a-esfile',
      'm-settings',
    ],
    secretCodes: [
      { code: '*#*#2846579#*#*', label: 'ProjectMenu', labelPa: 'Project Menu' },
    ],
    methodTitle: 'Emergency Backup + Phone Clone / GAM 9.0',
    methodTitlePa: 'Emergency Backup + Phone Clone / GAM 9.0',
    methodSteps: [
      'Use TalkBack or Emergency Call -> Calendar/Browser trick to reach this hub.',
      'Download "Huawei_Phone_Clone.apk" or "GAM_9.0.apk" + "FRP_Bypass.apk".',
    ],
    methodStepsPa: [
      'Emergency Backup ਜਾਂ TalkBack ਰਾਹੀਂ ਬ੍ਰਾਊਜ਼ਰ ਖੋਲ੍ਹੋ।',
      'Huawei_Phone_Clone.apk ਜਾਂ GAM_9.0.apk + FRP_Bypass.apk ਵਰਤੋਂ।',
    ],
  },

  // ================= INFINIX / TECNO / ITEL MODELS =================
  {
    id: 'infinix-hot',
    brand: 'infinix',
    name: 'Infinix Hot 10 / 11 / 12 / 30 / Smart 7',
    series: 'Hot & Smart (MTK)',
    chipset: 'MTK',
    socExact: 'MediaTek Helio G70 / G85 / G88',
    androidVersion: 'Android 11 / 12 / 13 (XOS)',
    recommendedToolIds: [
      'm-xshare',
      'a-xshare',
      'm-settings',
      'a-frpvnrom',
      'm-activity',
      'a-quickshortcut',
      'a-apex',
      'm-smartlock',
    ],
    secretCodes: [
      { code: '*#9646633#', label: 'MTK Engineer Mode', labelPa: 'MTK ਇੰਜੀਨੀਅਰ ਮੋਡ' },
    ],
    methodTitle: 'XShare Transfer + XOS Settings / Activity Launcher',
    methodTitlePa: 'XShare ਟ੍ਰਾਂਸਫਰ + XOS Settings / Activity Launcher',
    methodSteps: [
      'Connect WiFi -> Share QR Code -> Nearby Share -> Need Help -> Chrome.',
      'Launch "XShare" or download "XShare.apk" to receive Activity Launcher & QuickShortcutMaker.',
      'Open "Settings" -> App Management -> Disable Android Setup & Google Play Services.',
    ],
    methodStepsPa: [
      'WiFi Share QR -> Nearby -> Chrome ਖੋਲ੍ਹੋ।',
      '"XShare" ਰਾਹੀਂ ਦੂਜੇ ਫੋਨ ਤੋਂ Activity Launcher ਤੇ FRP_vnROM.apk ਲਓ।',
      '"Settings" ਵਿੱਚ Android Setup ਤੇ Google Play Services Disable ਕਰੋ।',
    ],
  },
  {
    id: 'tecno-spark',
    brand: 'infinix',
    name: 'Tecno Spark 8 / 9 / 10 / 20 / Camon 19',
    series: 'Spark & Camon (HiOS)',
    chipset: 'MTK',
    socExact: 'MediaTek Helio G37 / G85 / G99',
    androidVersion: 'Android 12 / 13 / 14 (HiOS)',
    recommendedToolIds: [
      'm-xshare',
      'm-settings',
      'a-quickshortcut',
      'm-activity',
      'a-frpvnrom',
      'm-calc',
      'a-factorytest',
    ],
    secretCodes: [
      { code: '*#9646633#', label: 'MTK Engineering', labelPa: 'MTK ਟੈਸਟ ਮੀਨੂ' },
    ],
    methodTitle: 'HiOS XShare / Palm Store + Smart Lock or App Disable',
    methodTitlePa: 'HiOS XShare / Palm Store + App Disable ਤਰੀਕਾ',
    methodSteps: [
      'Open "Settings" -> Security -> Screen Pinning or App Management.',
      'Use "XShare" to transfer "FRP_vnROM.apk" & "QuickShortcutMaker.apk".',
    ],
    methodStepsPa: [
      '"Settings" ਖੋਲ੍ਹ ਕੇ App Management ਜਾਂ Security Screen Pinning ਵਰਤੋਂ।',
      '"XShare" ਰਾਹੀਂ FRP_vnROM.apk ਅਤੇ QuickShortcutMaker.apk ਇੰਸਟਾਲ ਕਰੋ।',
    ],
  },

  // ================= APPLE (iOS DIAGNOSTIC REF) =================
  {
    id: 'apple-13',
    brand: 'apple',
    name: 'iPhone 13 / 13 Pro / 14 / 15 Series',
    series: 'A15 / A16 / A17 Bionic',
    chipset: 'Apple',
    socExact: 'Apple A15 Bionic / A16 / A17 Pro',
    androidVersion: 'iOS 16 / iOS 17 / iOS 18',
    recommendedToolIds: [],
    secretCodes: [
      { code: '*#06#', label: 'IMEI / EID Info', labelPa: 'IMEI / EID ਚੈੱਕ' },
      { code: '*3001#12345#*', label: 'Field Test Mode', labelPa: 'Field Test Mode' },
    ],
    methodTitle: 'DC Power Supply Boot Current & DFU / Recovery Reference',
    methodTitlePa: 'DC ਪਾਵਰ ਸਪਲਾਈ ਬੂਟ ਕਰੰਟ (80-110mA) ਅਤੇ DFU ਜਾਣਕਾਰੀ',
    methodSteps: [
      'DC Power Check: Normal initial trigger draws 80–110mA on A15 Bionic board.',
      'Recovery Mode: Quick press Vol+, quick press Vol-, hold Side button until Connect to Computer.',
      'DFU Mode: Hold Side + Vol- for 10s, release Side and keep holding Vol- for 5s.',
    ],
    methodStepsPa: [
      'DC Power ਟੈਸਟ: ਸਹੀ iPhone A15 Bionic ਬੋਰਡ ਬਟਨ ਦਬਾਉਣ ਤੇ 80–110mA ਕਰੰਟ ਲੈਂਦਾ ਹੈ।',
      'Recovery Mode: Vol+ ਦਬਾ ਕੇ ਛੱਡੋ, Vol- ਦਬਾ ਕੇ ਛੱਡੋ, ਫਿਰ Side ਬਟਨ ਦਬਾ ਕੇ ਰੱਖੋ।',
      'DFU Mode: Side + Vol- 10 ਸਕਿੰਟ ਦਬਾਓ, Side ਛੱਡ ਕੇ Vol- 5 ਸਕਿੰਟ ਹੋਰ ਦਬਾ ਕੇ ਰੱਖੋ।',
    ],
  },
];
