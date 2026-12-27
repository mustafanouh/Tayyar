import React, { useState } from 'react';
import { Check, Moon, RotateCcw, Sun, X } from 'lucide-react';
import { UI_COPY } from '../data/content';
import {
  BgModeOption,
  CUSTOM_ACCENT_SWATCHES,
  ContainerWidthOption,
  DensityOption,
  ProjectsLayoutOption,
  RadiusOption,
  THEME_PALETTES,
  ThemeMode,
  UserSettings,
  getEffectiveAccent,
  getPaletteById,
} from '../data/themes';

interface SettingsDrawerProps {
  open: boolean;
  settings: UserSettings;
  onClose: () => void;
  onUpdate: (patch: Partial<UserSettings>) => void;
  onSelectMode: (mode: ThemeMode) => void;
  onReset: () => void;
}

export const SettingsDrawer: React.FC<SettingsDrawerProps> = ({
  open,
  settings,
  onClose,
  onUpdate,
  onSelectMode,
  onReset,
}) => {
  const [paletteFilter, setPaletteFilter] = useState<'all' | 'dark' | 'light'>('all');

  if (!open) return null;

  const copy = UI_COPY[settings.lang].settings;
  const isRtl = settings.lang === 'ar';
  const effectiveAccent = getEffectiveAccent(settings);

  const visiblePalettes = THEME_PALETTES.filter((p) =>
    paletteFilter === 'all' ? true : p.mode === paletteFilter
  );

  const densityItems: DensityOption[] = ['compact', 'comfortable', 'spacious'];
  const radiusItems: RadiusOption[] = ['sharp', 'soft', 'rounded'];
  const layoutItems: ProjectsLayoutOption[] = ['carousel', 'bento', 'grid', 'list'];
  const widthItems: ContainerWidthOption[] = ['standard', 'wide'];
  const bgItems: BgModeOption[] = ['grid', 'minimal'];

  return (
    <div
      className="fixed inset-0 z-50 flex"
      role="dialog"
      aria-modal="true"
      aria-label={copy.title}
    >
      {/* Opaque tinted scrim without backdrop-blur for smooth WebGL performance */}
      <button
        type="button"
        onClick={onClose}
        aria-label={copy.close}
        className="fixed inset-0 bg-black/55 transition-opacity"
      />

      <aside
        className={`relative z-10 flex h-full w-full max-w-md flex-col overflow-y-auto border-x shadow-2xl ${
          isRtl ? 'mr-auto' : 'ml-auto'
        }`}
        style={{
          backgroundColor: 'var(--tayar-surface-solid)',
          borderColor: 'var(--tayar-border-strong)',
          color: 'var(--tayar-text)',
        }}
      >
        {/* Drawer header */}
        <div
          className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b px-6 py-5"
          style={{
            backgroundColor: 'var(--tayar-surface-solid)',
            borderColor: 'var(--tayar-border)',
          }}
        >
          <div>
            <h2 className="text-lg font-bold">{copy.title}</h2>
            <p className="mt-1 text-xs" style={{ color: 'var(--tayar-text-muted)' }}>
              {copy.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.close}
            className="tayar-btn-secondary inline-flex h-9 w-9 shrink-0 items-center justify-center"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer body */}
        <div className="flex flex-col gap-7 px-6 py-6">
          {/* Dark / Light Mode Switch */}
          <section>
            <label className="mb-2.5 block text-xs font-semibold" style={{ color: 'var(--tayar-text-muted)' }}>
              {settings.lang === 'ar' ? 'المظهر' : 'Appearance'}
            </label>
            <div
              className="grid grid-cols-2 gap-1 p-1 border"
              style={{
                borderColor: 'var(--tayar-border)',
                borderRadius: 'var(--tayar-radius-btn)',
                backgroundColor: 'var(--tayar-bg)',
              }}
            >
              {(['dark', 'light'] as const).map((mode) => {
                const active = getPaletteById(settings.paletteId).mode === mode;
                const Icon = mode === 'dark' ? Moon : Sun;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => onSelectMode(mode)}
                    className="inline-flex h-9 items-center justify-center gap-2 text-xs font-semibold transition-colors"
                    style={{
                      borderRadius: 'calc(var(--tayar-radius-btn) - 2px)',
                      backgroundColor: active ? 'var(--tayar-accent)' : 'transparent',
                      color: active ? 'var(--tayar-accent-contrast)' : 'var(--tayar-text-muted)',
                    }}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    <span>
                      {mode === 'dark'
                        ? settings.lang === 'ar'
                          ? 'داكن'
                          : 'Dark'
                        : settings.lang === 'ar'
                        ? 'فاتح'
                        : 'Light'}
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Language */}
          <section>
            <label className="mb-2.5 block text-xs font-semibold" style={{ color: 'var(--tayar-text-muted)' }}>
              {copy.language}
            </label>
            <div
              className="grid grid-cols-2 gap-1 p-1 border"
              style={{
                borderColor: 'var(--tayar-border)',
                borderRadius: 'var(--tayar-radius-btn)',
                backgroundColor: 'var(--tayar-bg)',
              }}
            >
              {(['ar', 'en'] as const).map((lng) => {
                const active = settings.lang === lng;
                return (
                  <button
                    key={lng}
                    type="button"
                    onClick={() => onUpdate({ lang: lng })}
                    className="h-9 text-xs font-semibold transition-colors"
                    style={{
                      borderRadius: 'calc(var(--tayar-radius-btn) - 2px)',
                      backgroundColor: active ? 'var(--tayar-accent)' : 'transparent',
                      color: active ? 'var(--tayar-accent-contrast)' : 'var(--tayar-text-muted)',
                    }}
                  >
                    {lng === 'ar' ? 'العربية (RTL)' : 'English (LTR)'}
                  </button>
                );
              })}
            </div>
          </section>

          {/* 18 Curated Harmonious Color Palettes */}
          <section>
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold" style={{ color: 'var(--tayar-text-muted)' }}>
                {copy.colorTheme}
              </span>
              <div className="flex items-center gap-1">
                {(['all', 'dark', 'light'] as const).map((tab) => {
                  const active = paletteFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setPaletteFilter(tab)}
                      className="px-2.5 py-1 text-xs font-medium transition-colors"
                      style={{
                        borderRadius: 'var(--tayar-radius-btn)',
                        backgroundColor: active ? 'var(--tayar-accent-soft)' : 'transparent',
                        color: active ? 'var(--tayar-accent)' : 'var(--tayar-text-muted)',
                      }}
                    >
                      {tab === 'all'
                        ? copy.filterAll
                        : tab === 'dark'
                        ? copy.filterDark
                        : copy.filterLight}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {visiblePalettes.map((palette) => {
                const isSelected = settings.paletteId === palette.id;
                return (
                  <button
                    key={palette.id}
                    type="button"
                    onClick={() => onUpdate({ paletteId: palette.id, customAccent: null })}
                    className="flex items-center gap-2.5 border p-2.5 text-start transition-colors"
                    style={{
                      borderRadius: 'var(--tayar-radius-btn)',
                      backgroundColor: palette.bg,
                      borderColor: isSelected ? palette.accent : palette.borderStrong,
                      boxShadow: isSelected ? `0 0 0 1px ${palette.accent}` : 'none',
                    }}
                  >
                    <span className="flex shrink-0 items-center -space-x-1 rtl:space-x-reverse">
                      <span
                        className="h-4 w-4 rounded-full border border-black/20"
                        style={{ backgroundColor: palette.surfaceSolid }}
                      />
                      <span
                        className="h-4 w-4 rounded-full border border-black/20"
                        style={{ backgroundColor: palette.accent }}
                      />
                    </span>
                    <span
                      className="min-w-0 flex-1 truncate text-xs font-medium"
                      style={{ color: palette.text }}
                    >
                      {settings.lang === 'ar' ? palette.nameAr : palette.nameEn}
                    </span>
                    {isSelected && (
                      <Check
                        className="h-3.5 w-3.5 shrink-0"
                        style={{ color: palette.accent }}
                      />
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Custom Accent Override */}
          <section>
            <div className="mb-2.5 flex items-center justify-between gap-2">
              <span className="text-xs font-semibold" style={{ color: 'var(--tayar-text-muted)' }}>
                {copy.customAccent}
              </span>
              {settings.customAccent && (
                <button
                  type="button"
                  onClick={() => onUpdate({ customAccent: null })}
                  className="text-xs font-medium underline"
                  style={{ color: 'var(--tayar-accent)' }}
                >
                  {copy.clearAccent}
                </button>
              )}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              {CUSTOM_ACCENT_SWATCHES.map((hex) => {
                const active = effectiveAccent.toLowerCase() === hex.toLowerCase();
                return (
                  <button
                    key={hex}
                    type="button"
                    onClick={() => onUpdate({ customAccent: hex })}
                    aria-label={hex}
                    className="flex h-7 w-7 items-center justify-center rounded-full border transition-transform hover:scale-110"
                    style={{
                      backgroundColor: hex,
                      borderColor: active ? 'var(--tayar-text)' : 'rgba(128,128,128,0.35)',
                    }}
                  >
                    {active && (
                      <Check className="h-3.5 w-3.5 text-white drop-shadow" />
                    )}
                  </button>
                );
              })}
              <label
                className="flex h-7 items-center gap-1.5 border px-2 text-xs font-roboto cursor-pointer"
                style={{
                  borderColor: 'var(--tayar-border-strong)',
                  borderRadius: 'var(--tayar-radius-btn)',
                }}
              >
                <input
                  type="color"
                  value={effectiveAccent}
                  onChange={(e) => onUpdate({ customAccent: e.target.value })}
                  className="h-4 w-4 cursor-pointer border-0 bg-transparent p-0"
                />
                <span>{effectiveAccent.toUpperCase()}</span>
              </label>
            </div>
          </section>

          {/* Layout Formatting */}
          <section className="border-t pt-6" style={{ borderColor: 'var(--tayar-border)' }}>
            <h3 className="mb-4 text-sm font-bold">{copy.layoutTitle}</h3>

            <div className="flex flex-col gap-4">
              {/* Section Density */}
              <div>
                <span className="mb-2 block text-xs" style={{ color: 'var(--tayar-text-muted)' }}>
                  {copy.density}
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {densityItems.map((val) => {
                    const active = settings.density === val;
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => onUpdate({ density: val })}
                        className="h-9 border text-xs font-medium transition-colors"
                        style={{
                          borderRadius: 'var(--tayar-radius-btn)',
                          borderColor: active ? 'var(--tayar-accent)' : 'var(--tayar-border)',
                          backgroundColor: active ? 'var(--tayar-accent-soft)' : 'transparent',
                          color: active ? 'var(--tayar-accent)' : 'var(--tayar-text)',
                        }}
                      >
                        {copy.densityOptions[val]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Corner Radius */}
              <div>
                <span className="mb-2 block text-xs" style={{ color: 'var(--tayar-text-muted)' }}>
                  {copy.radius}
                </span>
                <div className="grid grid-cols-3 gap-1.5">
                  {radiusItems.map((val) => {
                    const active = settings.radius === val;
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => onUpdate({ radius: val })}
                        className="h-9 border text-xs font-medium transition-colors"
                        style={{
                          borderRadius: 'var(--tayar-radius-btn)',
                          borderColor: active ? 'var(--tayar-accent)' : 'var(--tayar-border)',
                          backgroundColor: active ? 'var(--tayar-accent-soft)' : 'transparent',
                          color: active ? 'var(--tayar-accent)' : 'var(--tayar-text)',
                        }}
                      >
                        {copy.radiusOptions[val]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Projects Layout */}
              <div>
                <span className="mb-2 block text-xs" style={{ color: 'var(--tayar-text-muted)' }}>
                  {copy.projectsLayout}
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                  {layoutItems.map((val) => {
                    const active = settings.projectsLayout === val;
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => onUpdate({ projectsLayout: val })}
                        className="h-9 border text-xs font-medium transition-colors"
                        style={{
                          borderRadius: 'var(--tayar-radius-btn)',
                          borderColor: active ? 'var(--tayar-accent)' : 'var(--tayar-border)',
                          backgroundColor: active ? 'var(--tayar-accent-soft)' : 'transparent',
                          color: active ? 'var(--tayar-accent)' : 'var(--tayar-text)',
                        }}
                      >
                        {copy.projectsLayoutOptions[val]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Container Width */}
              <div>
                <span className="mb-2 block text-xs" style={{ color: 'var(--tayar-text-muted)' }}>
                  {copy.containerWidth}
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {widthItems.map((val) => {
                    const active = settings.containerWidth === val;
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => onUpdate({ containerWidth: val })}
                        className="h-9 border text-xs font-medium transition-colors"
                        style={{
                          borderRadius: 'var(--tayar-radius-btn)',
                          borderColor: active ? 'var(--tayar-accent)' : 'var(--tayar-border)',
                          backgroundColor: active ? 'var(--tayar-accent-soft)' : 'transparent',
                          color: active ? 'var(--tayar-accent)' : 'var(--tayar-text)',
                        }}
                      >
                        {copy.containerWidthOptions[val]}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* 3D Background Controls */}
          <section className="border-t pt-6" style={{ borderColor: 'var(--tayar-border)' }}>
            <h3 className="mb-4 text-sm font-bold">{copy.bgTitle}</h3>
            <div className="flex flex-col gap-4">
              <div>
                <span className="mb-2 block text-xs" style={{ color: 'var(--tayar-text-muted)' }}>
                  {copy.bgMode}
                </span>
                <div className="grid grid-cols-2 gap-1.5">
                  {bgItems.map((val) => {
                    const active = settings.bgMode === val;
                    return (
                      <button
                        key={val}
                        type="button"
                        onClick={() => onUpdate({ bgMode: val })}
                        className="h-9 border text-xs font-medium transition-colors"
                        style={{
                          borderRadius: 'var(--tayar-radius-btn)',
                          borderColor: active ? 'var(--tayar-accent)' : 'var(--tayar-border)',
                          backgroundColor: active ? 'var(--tayar-accent-soft)' : 'transparent',
                          color: active ? 'var(--tayar-accent)' : 'var(--tayar-text)',
                        }}
                      >
                        {copy.bgModeOptions[val]}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="mb-2 flex items-center justify-between text-xs">
                  <span style={{ color: 'var(--tayar-text-muted)' }}>
                    {copy.bgIntensity}
                  </span>
                  <span className="font-roboto tabular-nums font-medium">
                    {Math.round(settings.bgIntensity * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={0.25}
                  max={1}
                  step={0.05}
                  value={settings.bgIntensity}
                  onChange={(e) => onUpdate({ bgIntensity: parseFloat(e.target.value) })}
                  className="w-full accent-[var(--tayar-accent)]"
                />
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs" style={{ color: 'var(--tayar-text-muted)' }}>
                  {copy.motion}
                </span>
                <button
                  type="button"
                  onClick={() => onUpdate({ motionEnabled: !settings.motionEnabled })}
                  className="h-8 border px-3 text-xs font-medium transition-colors"
                  style={{
                    borderRadius: 'var(--tayar-radius-btn)',
                    borderColor: settings.motionEnabled
                      ? 'var(--tayar-accent)'
                      : 'var(--tayar-border-strong)',
                    backgroundColor: settings.motionEnabled
                      ? 'var(--tayar-accent-soft)'
                      : 'transparent',
                    color: settings.motionEnabled
                      ? 'var(--tayar-accent)'
                      : 'var(--tayar-text-muted)',
                  }}
                >
                  {settings.motionEnabled ? copy.motionOn : copy.motionOff}
                </button>
              </div>
            </div>
          </section>
        </div>

        {/* Sticky footer reset */}
        <div
          className="sticky bottom-0 mt-auto border-t px-6 py-4"
          style={{
            backgroundColor: 'var(--tayar-surface-solid)',
            borderColor: 'var(--tayar-border)',
          }}
        >
          <button
            type="button"
            onClick={onReset}
            className="tayar-btn-secondary inline-flex h-10 w-full items-center justify-center gap-2 text-xs font-semibold"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{copy.reset}</span>
          </button>
        </div>
      </aside>
    </div>
  );
};
