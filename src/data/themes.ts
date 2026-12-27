export type ThemeMode = 'dark' | 'light';
export type Lang = 'ar' | 'en';
export type DensityOption = 'compact' | 'comfortable' | 'spacious';
export type RadiusOption = 'sharp' | 'soft' | 'rounded';
export type ProjectsLayoutOption = 'carousel' | 'bento' | 'grid' | 'list';
export type ContainerWidthOption = 'standard' | 'wide';
export type BgModeOption = 'grid' | 'minimal';

export interface ThemePalette {
  id: string;
  nameAr: string;
  nameEn: string;
  mode: ThemeMode;
  bg: string;
  headerBg: string;
  surface: string;
  surfaceSolid: string;
  surfaceElevated: string;
  border: string;
  borderStrong: string;
  text: string;
  textMuted: string;
  accent: string;
  secondary: string;
  sceneBg: string;
  sceneGrid: string;
  sceneMetal: string;
}

export interface UserSettings {
  lang: Lang;
  paletteId: string;
  customAccent: string | null;
  density: DensityOption;
  radius: RadiusOption;
  projectsLayout: ProjectsLayoutOption;
  containerWidth: ContainerWidthOption;
  bgMode: BgModeOption;
  bgIntensity: number; // 0.25 to 1
  motionEnabled: boolean;
}

export const DEFAULT_SETTINGS: UserSettings = {
  lang: 'ar',
  paletteId: 'obsidian-solar',
  customAccent: null,
  density: 'comfortable',
  radius: 'soft',
  projectsLayout: 'carousel',
  containerWidth: 'standard',
  bgMode: 'grid',
  bgIntensity: 0.85,
  motionEnabled: true,
};

export const THEME_PALETTES: ThemePalette[] = [
  // 9 Dark Curated Engineering Palettes
  {
    id: 'obsidian-solar',
    nameAr: 'أوبسيديان شمسي',
    nameEn: 'Obsidian Solar',
    mode: 'dark',
    bg: '#0b0d11',
    headerBg: 'rgba(11, 13, 17, 0.94)',
    surface: 'rgba(19, 23, 30, 0.92)',
    surfaceSolid: '#13171e',
    surfaceElevated: '#1b212b',
    border: 'rgba(255, 255, 255, 0.11)',
    borderStrong: 'rgba(255, 255, 255, 0.22)',
    text: '#f3f4f6',
    textMuted: '#a6afbe',
    accent: '#f59e0b',
    secondary: '#38bdf8',
    sceneBg: '#0b0d11',
    sceneGrid: '#283244',
    sceneMetal: '#8b95a5',
  },
  {
    id: 'midnight-cobalt',
    nameAr: 'كحلي كوبالت',
    nameEn: 'Midnight Cobalt',
    mode: 'dark',
    bg: '#07111e',
    headerBg: 'rgba(7, 17, 30, 0.94)',
    surface: 'rgba(12, 26, 44, 0.92)',
    surfaceSolid: '#0c1a2c',
    surfaceElevated: '#13253d',
    border: 'rgba(186, 214, 255, 0.13)',
    borderStrong: 'rgba(186, 214, 255, 0.25)',
    text: '#eff6ff',
    textMuted: '#9db3cf',
    accent: '#38bdf8',
    secondary: '#f59e0b',
    sceneBg: '#07111e',
    sceneGrid: '#1e3a5f',
    sceneMetal: '#7ea2c7',
  },
  {
    id: 'graphite-copper',
    nameAr: 'غرافيت نحاسي',
    nameEn: 'Graphite Copper',
    mode: 'dark',
    bg: '#111214',
    headerBg: 'rgba(17, 18, 20, 0.94)',
    surface: 'rgba(26, 28, 32, 0.92)',
    surfaceSolid: '#1a1c20',
    surfaceElevated: '#24272d',
    border: 'rgba(255, 240, 232, 0.11)',
    borderStrong: 'rgba(255, 240, 232, 0.22)',
    text: '#f5f2f0',
    textMuted: '#b0a9a3',
    accent: '#e07a5f',
    secondary: '#eab308',
    sceneBg: '#111214',
    sceneGrid: '#3b3330',
    sceneMetal: '#b8826e',
  },
  {
    id: 'forest-volt',
    nameAr: 'زمردي صناعي',
    nameEn: 'Forest Emerald',
    mode: 'dark',
    bg: '#091412',
    headerBg: 'rgba(9, 20, 18, 0.94)',
    surface: 'rgba(14, 30, 27, 0.92)',
    surfaceSolid: '#0e1e1b',
    surfaceElevated: '#162c28',
    border: 'rgba(209, 250, 229, 0.11)',
    borderStrong: 'rgba(209, 250, 229, 0.23)',
    text: '#ecfdf5',
    textMuted: '#99b8ad',
    accent: '#10b981',
    secondary: '#f59e0b',
    sceneBg: '#091412',
    sceneGrid: '#1d4038',
    sceneMetal: '#76a095',
  },
  {
    id: 'carbon-signal',
    nameAr: 'كربون برتقالي',
    nameEn: 'Carbon Signal',
    mode: 'dark',
    bg: '#0d0d0f',
    headerBg: 'rgba(13, 13, 15, 0.94)',
    surface: 'rgba(23, 23, 26, 0.92)',
    surfaceSolid: '#17171a',
    surfaceElevated: '#212126',
    border: 'rgba(255, 255, 255, 0.12)',
    borderStrong: 'rgba(255, 255, 255, 0.24)',
    text: '#f4f4f5',
    textMuted: '#a8a8b3',
    accent: '#f97316',
    secondary: '#38bdf8',
    sceneBg: '#0d0d0f',
    sceneGrid: '#35353c',
    sceneMetal: '#9a9aa6',
  },
  {
    id: 'petrol-mint',
    nameAr: 'بترولي نعناعي',
    nameEn: 'Petrol Mint',
    mode: 'dark',
    bg: '#08171b',
    headerBg: 'rgba(8, 23, 27, 0.94)',
    surface: 'rgba(13, 35, 41, 0.92)',
    surfaceSolid: '#0d2329',
    surfaceElevated: '#14323b',
    border: 'rgba(204, 251, 241, 0.12)',
    borderStrong: 'rgba(204, 251, 241, 0.24)',
    text: '#f0fdfa',
    textMuted: '#93b9bd',
    accent: '#2dd4bf',
    secondary: '#fbbf24',
    sceneBg: '#08171b',
    sceneGrid: '#1a424b',
    sceneMetal: '#6ea7b0',
  },
  {
    id: 'indigo-night',
    nameAr: 'ليلي نيلي',
    nameEn: 'Indigo Night',
    mode: 'dark',
    bg: '#0b0f1e',
    headerBg: 'rgba(11, 15, 30, 0.94)',
    surface: 'rgba(18, 24, 46, 0.92)',
    surfaceSolid: '#12182e',
    surfaceElevated: '#1b2442',
    border: 'rgba(224, 231, 255, 0.12)',
    borderStrong: 'rgba(224, 231, 255, 0.24)',
    text: '#eef2ff',
    textMuted: '#a2accb',
    accent: '#818cf8',
    secondary: '#38bdf8',
    sceneBg: '#0b0f1e',
    sceneGrid: '#283259',
    sceneMetal: '#8b96bd',
  },
  {
    id: 'espresso-brass',
    nameAr: 'برونزي دافئ',
    nameEn: 'Espresso Brass',
    mode: 'dark',
    bg: '#13100d',
    headerBg: 'rgba(19, 16, 13, 0.94)',
    surface: 'rgba(30, 25, 20, 0.92)',
    surfaceSolid: '#1e1914',
    surfaceElevated: '#2a221b',
    border: 'rgba(254, 243, 199, 0.12)',
    borderStrong: 'rgba(254, 243, 199, 0.23)',
    text: '#faf6ef',
    textMuted: '#b7ab9a',
    accent: '#eab308',
    secondary: '#d97706',
    sceneBg: '#13100d',
    sceneGrid: '#3d3328',
    sceneMetal: '#b59d6e',
  },
  {
    id: 'titanium-steel',
    nameAr: 'فولاذ تيتانيوم',
    nameEn: 'Titanium Steel',
    mode: 'dark',
    bg: '#0f141a',
    headerBg: 'rgba(15, 20, 26, 0.94)',
    surface: 'rgba(24, 31, 40, 0.92)',
    surfaceSolid: '#181f28',
    surfaceElevated: '#222b37',
    border: 'rgba(226, 232, 240, 0.12)',
    borderStrong: 'rgba(226, 232, 240, 0.24)',
    text: '#f1f5f9',
    textMuted: '#9eaec2',
    accent: '#60a5fa',
    secondary: '#22d3ee',
    sceneBg: '#0f141a',
    sceneGrid: '#2c394b',
    sceneMetal: '#93a3b8',
  },

  // 9 Light Curated Architectural Palettes
  {
    id: 'alabaster-cobalt',
    nameAr: 'أبيض كوبالت',
    nameEn: 'Alabaster Cobalt',
    mode: 'light',
    bg: '#f6f8fb',
    headerBg: 'rgba(246, 248, 251, 0.95)',
    surface: 'rgba(255, 255, 255, 0.94)',
    surfaceSolid: '#ffffff',
    surfaceElevated: '#edf2f7',
    border: 'rgba(15, 23, 42, 0.12)',
    borderStrong: 'rgba(15, 23, 42, 0.24)',
    text: '#0f172a',
    textMuted: '#475569',
    accent: '#1d4ed8',
    secondary: '#0284c7',
    sceneBg: '#eef3f9',
    sceneGrid: '#cbd5e1',
    sceneMetal: '#64748b',
  },
  {
    id: 'daylight-amber',
    nameAr: 'نهاري عنبري',
    nameEn: 'Daylight Amber',
    mode: 'light',
    bg: '#faf9f7',
    headerBg: 'rgba(250, 249, 247, 0.95)',
    surface: 'rgba(255, 255, 255, 0.94)',
    surfaceSolid: '#ffffff',
    surfaceElevated: '#f2efe9',
    border: 'rgba(28, 25, 23, 0.12)',
    borderStrong: 'rgba(28, 25, 23, 0.24)',
    text: '#1c1917',
    textMuted: '#57534e',
    accent: '#b45309',
    secondary: '#0369a1',
    sceneBg: '#f3f0ea',
    sceneGrid: '#d6d3cd',
    sceneMetal: '#78716c',
  },
  {
    id: 'arctic-teal',
    nameAr: 'ثلجي فيروزي',
    nameEn: 'Arctic Teal',
    mode: 'light',
    bg: '#f2f7f7',
    headerBg: 'rgba(242, 247, 247, 0.95)',
    surface: 'rgba(255, 255, 255, 0.94)',
    surfaceSolid: '#ffffff',
    surfaceElevated: '#e6f0f0',
    border: 'rgba(17, 46, 48, 0.12)',
    borderStrong: 'rgba(17, 46, 48, 0.24)',
    text: '#112e30',
    textMuted: '#466163',
    accent: '#0f766e',
    secondary: '#0284c7',
    sceneBg: '#e9f2f2',
    sceneGrid: '#c2d8d8',
    sceneMetal: '#52787a',
  },
  {
    id: 'architectural-slate',
    nameAr: 'رمادي معماري',
    nameEn: 'Architectural Slate',
    mode: 'light',
    bg: '#f1f5f9',
    headerBg: 'rgba(241, 245, 249, 0.95)',
    surface: 'rgba(255, 255, 255, 0.94)',
    surfaceSolid: '#ffffff',
    surfaceElevated: '#e2e8f0',
    border: 'rgba(15, 23, 42, 0.12)',
    borderStrong: 'rgba(15, 23, 42, 0.24)',
    text: '#0f172a',
    textMuted: '#475569',
    accent: '#0f172a',
    secondary: '#0284c7',
    sceneBg: '#e9eef4',
    sceneGrid: '#c5cfdc',
    sceneMetal: '#58697e',
  },
  {
    id: 'warm-limestone',
    nameAr: 'حجر جيري دافئ',
    nameEn: 'Warm Limestone',
    mode: 'light',
    bg: '#f6f5f0',
    headerBg: 'rgba(246, 245, 240, 0.95)',
    surface: 'rgba(255, 254, 252, 0.94)',
    surfaceSolid: '#fffefc',
    surfaceElevated: '#eceae1',
    border: 'rgba(41, 37, 36, 0.12)',
    borderStrong: 'rgba(41, 37, 36, 0.23)',
    text: '#292524',
    textMuted: '#5e5652',
    accent: '#92400e',
    secondary: '#3f6212',
    sceneBg: '#efece4',
    sceneGrid: '#d3cfc4',
    sceneMetal: '#7a7267',
  },
  {
    id: 'nordic-sage',
    nameAr: 'أخضر هادئ',
    nameEn: 'Nordic Sage',
    mode: 'light',
    bg: '#f3f7f4',
    headerBg: 'rgba(243, 247, 244, 0.95)',
    surface: 'rgba(255, 255, 255, 0.94)',
    surfaceSolid: '#ffffff',
    surfaceElevated: '#e5eee8',
    border: 'rgba(20, 48, 32, 0.12)',
    borderStrong: 'rgba(20, 48, 32, 0.24)',
    text: '#143020',
    textMuted: '#466151',
    accent: '#15803d',
    secondary: '#0f766e',
    sceneBg: '#eaf2ec',
    sceneGrid: '#c2d6c8',
    sceneMetal: '#557561',
  },
  {
    id: 'blueprint-sky',
    nameAr: 'مخطط هندسي',
    nameEn: 'Blueprint Sky',
    mode: 'light',
    bg: '#f0f6fc',
    headerBg: 'rgba(240, 246, 252, 0.95)',
    surface: 'rgba(255, 255, 255, 0.94)',
    surfaceSolid: '#ffffff',
    surfaceElevated: '#e1edf9',
    border: 'rgba(12, 74, 110, 0.13)',
    borderStrong: 'rgba(12, 74, 110, 0.25)',
    text: '#0c2d48',
    textMuted: '#3f5f78',
    accent: '#0369a1',
    secondary: '#0284c7',
    sceneBg: '#e7f0fa',
    sceneGrid: '#bad0e6',
    sceneMetal: '#4e7699',
  },
  {
    id: 'silver-crimson',
    nameAr: 'فضي قرمزي',
    nameEn: 'Silver Crimson',
    mode: 'light',
    bg: '#f6f6f8',
    headerBg: 'rgba(246, 246, 248, 0.95)',
    surface: 'rgba(255, 255, 255, 0.94)',
    surfaceSolid: '#ffffff',
    surfaceElevated: '#ebebf0',
    border: 'rgba(24, 24, 27, 0.12)',
    borderStrong: 'rgba(24, 24, 27, 0.24)',
    text: '#18181b',
    textMuted: '#52525b',
    accent: '#be123c',
    secondary: '#0f172a',
    sceneBg: '#ededf2',
    sceneGrid: '#cccdd6',
    sceneMetal: '#6d6f7c',
  },
  {
    id: 'chalk-indigo',
    nameAr: 'طباشيري نيلي',
    nameEn: 'Chalk Indigo',
    mode: 'light',
    bg: '#f7f7fc',
    headerBg: 'rgba(247, 247, 252, 0.95)',
    surface: 'rgba(255, 255, 255, 0.94)',
    surfaceSolid: '#ffffff',
    surfaceElevated: '#ebecf7',
    border: 'rgba(30, 27, 75, 0.12)',
    borderStrong: 'rgba(30, 27, 75, 0.24)',
    text: '#1e1b4b',
    textMuted: '#4c4a73',
    accent: '#4338ca',
    secondary: '#0284c7',
    sceneBg: '#ededf8',
    sceneGrid: '#c8c9e2',
    sceneMetal: '#626391',
  },
];

export const CUSTOM_ACCENT_SWATCHES: string[] = [
  '#f59e0b', // Solar Amber
  '#eab308', // Brass Yellow
  '#f97316', // Signal Orange
  '#e07a5f', // Brushed Copper
  '#be123c', // Crimson
  '#dc2626', // Volt Red
  '#10b981', // Emerald
  '#15803d', // Forest Green
  '#2dd4bf', // Mint Teal
  '#0f766e', // Deep Teal
  '#06b6d4', // Cyan
  '#38bdf8', // Electric Sky
  '#0284c7', // Steel Blue
  '#1d4ed8', // Cobalt
  '#4338ca', // Deep Indigo
  '#818cf8', // Periwinkle
];

export function getPaletteById(id: string): ThemePalette {
  return THEME_PALETTES.find((p) => p.id === id) ?? THEME_PALETTES[0];
}

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const clean = hex.replace('#', '').trim();
  const full = clean.length === 3 ? clean.split('').map((c) => c + c).join('') : clean;
  if (!/^[0-9a-fA-F]{6}$/.test(full)) return null;
  const num = parseInt(full, 16);
  return {
    r: (num >> 16) & 255,
    g: (num >> 8) & 255,
    b: num & 255,
  };
}

export function getReadableContrast(hex: string): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return '#111318';
  // Relative luminance (WCAG)
  const channels = [rgb.r, rgb.g, rgb.b].map((v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  });
  const luminance = 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
  return luminance > 0.42 ? '#0e1116' : '#f8fafc';
}

export function hexToRgba(hex: string, alpha: number): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return `rgba(245, 158, 11, ${alpha})`;
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
}

export function getEffectiveAccent(settings: UserSettings): string {
  if (settings.customAccent && /^#[0-9a-fA-F]{6}$/.test(settings.customAccent)) {
    return settings.customAccent;
  }
  return getPaletteById(settings.paletteId).accent;
}

export function applySettingsToDocument(settings: UserSettings): void {
  const root = document.documentElement;
  const palette = getPaletteById(settings.paletteId);
  const accent = getEffectiveAccent(settings);
  const accentContrast = getReadableContrast(accent);

  root.lang = settings.lang;
  root.dir = settings.lang === 'ar' ? 'rtl' : 'ltr';

  if (palette.mode === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }

  const radiusMap: Record<RadiusOption, { card: string; btn: string }> = {
    sharp: { card: '2px', btn: '2px' },
    soft: { card: '12px', btn: '8px' },
    rounded: { card: '22px', btn: '14px' },
  };

  const densityMap: Record<DensityOption, string> = {
    compact: '3.75rem',
    comfortable: '5.5rem',
    spacious: '7.25rem',
  };

  const widthMap: Record<ContainerWidthOption, string> = {
    standard: '1240px',
    wide: '1420px',
  };

  const r = radiusMap[settings.radius];

  root.style.setProperty('--tayar-bg', palette.bg);
  root.style.setProperty('--tayar-header-bg', palette.headerBg);
  root.style.setProperty('--tayar-surface', palette.surface);
  root.style.setProperty('--tayar-surface-solid', palette.surfaceSolid);
  root.style.setProperty('--tayar-surface-elevated', palette.surfaceElevated);
  root.style.setProperty('--tayar-border', palette.border);
  root.style.setProperty('--tayar-border-strong', palette.borderStrong);
  root.style.setProperty('--tayar-text', palette.text);
  root.style.setProperty('--tayar-text-muted', palette.textMuted);
  root.style.setProperty('--tayar-accent', accent);
  root.style.setProperty('--tayar-accent-contrast', accentContrast);
  root.style.setProperty('--tayar-accent-soft', hexToRgba(accent, palette.mode === 'dark' ? 0.16 : 0.11));
  root.style.setProperty('--tayar-secondary', palette.secondary);
  root.style.setProperty('--tayar-radius-card', r.card);
  root.style.setProperty('--tayar-radius-btn', r.btn);
  root.style.setProperty('--tayar-section-py', densityMap[settings.density]);
  root.style.setProperty('--tayar-container-max', widthMap[settings.containerWidth]);
}
