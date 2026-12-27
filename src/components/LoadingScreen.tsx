import React, { useEffect, useState } from 'react';
import { Lang, ThemeMode } from '../data/themes';

interface LoadingScreenProps {
  lang: Lang;
  themeMode: ThemeMode;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ lang, themeMode }) => {
  const [fading, setFading] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const fadeDelay = prefersReduced ? 350 : 1250;
    const hideDelay = prefersReduced ? 550 : 1750;

    const fadeTimer = window.setTimeout(() => setFading(true), fadeDelay);
    const hideTimer = window.setTimeout(() => setHidden(true), hideDelay);

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, []);

  if (hidden) return null;

  const isDark = themeMode === 'dark';
  const isAr = lang === 'ar';

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={isAr ? 'جاري تحميل موقع تيار' : 'Loading tayar'}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center transition-opacity duration-500 ease-out ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      style={{
        backgroundColor: isDark ? '#000000' : '#ffffff',
        color: isDark ? '#ecfdf5' : '#0f291c',
      }}
    >
      {/* Logo Mark + Soft Emerald Ground Glow */}
      <div className="relative flex flex-col items-center">
        <div className="relative tayar-splash-logo flex items-center justify-center">
          <img
            src="/assets/tayar-logo.png"
            alt={isAr ? 'شعار تيار' : 'tayar logo'}
            className="h-32 w-32 sm:h-40 sm:w-40 object-contain select-none"
            draggable={false}
          />
        </div>

        {/* Clean CSS radial ground glow matching logo aesthetic in both black and white modes */}
        <div
          aria-hidden="true"
          className="tayar-splash-glow -mt-2 h-3.5 w-32 sm:w-40 rounded-full"
          style={{
            background: isDark
              ? 'radial-gradient(ellipse at center, rgba(132, 235, 35, 0.55) 0%, rgba(16, 185, 129, 0.25) 45%, transparent 75%)'
              : 'radial-gradient(ellipse at center, rgba(101, 214, 24, 0.5) 0%, rgba(21, 128, 61, 0.18) 48%, transparent 75%)',
          }}
        />

        {/* Brand Wordmark: تيار (Arabic) / tayar (English) */}
        <div
          className={`tayar-splash-word mt-6 font-bold leading-none select-none ${
            isAr
              ? 'text-3xl sm:text-4xl tracking-normal'
              : 'font-roboto text-3xl sm:text-4xl tracking-[0.18em] lowercase'
          }`}
          style={{
            color: isDark ? '#ecfdf5' : '#0f291c',
          }}
        >
          {isAr ? 'تيار' : 'tayar'}
        </div>

        {/* Minimal Green Progress Line */}
        <div
          className="mt-7 h-[2px] w-36 sm:w-44 overflow-hidden rounded-full"
          style={{
            backgroundColor: isDark ? 'rgba(16, 185, 129, 0.18)' : 'rgba(21, 128, 61, 0.14)',
          }}
        >
          <div
            className="tayar-splash-bar h-full w-full origin-start rounded-full"
            style={{
              background: isDark
                ? 'linear-gradient(90deg, #10b981, #84cc16)'
                : 'linear-gradient(90deg, #15803d, #65a30d)',
            }}
          />
        </div>
      </div>
    </div>
  );
};
