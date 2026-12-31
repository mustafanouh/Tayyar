import React, { useEffect, useState } from 'react';
import { Menu, Moon, SlidersHorizontal, Sun, X } from 'lucide-react';
import { UI_COPY } from '../data/content';
import { Lang, ThemeMode } from '../data/themes';

interface HeaderProps {
  lang: Lang;
  themeMode: ThemeMode;
  onToggleTheme: () => void;
  onToggleLang: () => void;
  onOpenSettings: () => void;
  onOpenRequest: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  lang,
  themeMode,
  onToggleTheme,
  onToggleLang,
  onOpenSettings,
  onOpenRequest,
  onNavigateSection,
}) => {
  const copy = UI_COPY[lang];
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { href: '#services', label: copy.nav.services },
    { href: '#about', label: copy.nav.about },
    { href: '#contact', label: copy.nav.contact },
  ];

  return (
    <header
      className="fixed top-0 inset-x-0 z-40 transition-colors duration-200"
      style={{
        backgroundColor: scrolled ? 'var(--tayar-header-bg)' : 'var(--tayar-header-bg)',
        borderBottom: `1px solid ${scrolled ? 'var(--tayar-border-strong)' : 'var(--tayar-border)'}`,
      }}
    >
      <div className="tayar-container flex h-16 items-center justify-between gap-2 sm:gap-6">
        {/* Zone 1: Single clean Brand Wordmark */}
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            onNavigateSection('hero');
          }}
          className="inline-flex items-center gap-1.5 sm:gap-2.5 text-base sm:text-lg font-bold tracking-tight whitespace-nowrap shrink-0"
          style={{ color: 'var(--tayar-text)' }}
        >
          <img
            src="/assets/tayar-logo.png"
            alt={copy.brand}
            className="h-9 w-9 sm:h-10 sm:w-10 shrink-0 object-contain select-none"
            draggable={false}
          />
          <span>{lang === 'ar' ? 'تيار' : 'tayar'}</span>
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                onNavigateSection(item.href.slice(1));
              }}
              className="tayar-nav-link whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Theme switch, Language switch, Settings trigger, Primary CTA */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            className="tayar-btn-secondary inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center shrink-0"
            aria-label={
              themeMode === 'dark'
                ? lang === 'ar'
                  ? 'التبديل إلى الوضع الفاتح'
                  : 'Switch to light mode'
                : lang === 'ar'
                ? 'التبديل إلى الوضع الداكن'
                : 'Switch to dark mode'
            }
            title={
              themeMode === 'dark'
                ? lang === 'ar'
                  ? 'الوضع الفاتح'
                  : 'Light mode'
                : lang === 'ar'
                ? 'الوضع الداكن'
                : 'Dark mode'
            }
          >
            {themeMode === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleLang}
            className="tayar-btn-secondary inline-flex h-8 sm:h-9 items-center justify-center px-2.5 sm:px-3 text-xs font-medium font-roboto whitespace-nowrap shrink-0"
            aria-label={lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية'}
          >
            {copy.langSwitch}
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            className="tayar-btn-secondary inline-flex h-8 w-8 sm:h-9 sm:w-auto items-center justify-center gap-1.5 sm:px-3 text-xs font-medium whitespace-nowrap shrink-0"
            aria-label={copy.settingsLabel}
            title={copy.settingsLabel}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{copy.settingsLabel}</span>
          </button>

          <a
            href="#request"
            onClick={(e) => {
              e.preventDefault();
              onOpenRequest();
            }}
            className="tayar-btn-primary hidden sm:inline-flex h-9 items-center justify-center px-4 text-xs font-semibold whitespace-nowrap shrink-0"
          >
            {copy.ctaQuote}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="tayar-btn-secondary inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center md:hidden shrink-0"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          className="md:hidden border-t px-4 py-4"
          style={{
            backgroundColor: 'var(--tayar-surface-solid)',
            borderColor: 'var(--tayar-border)',
          }}
        >
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  setMobileOpen(false);
                  onNavigateSection(item.href.slice(1));
                }}
                className="py-1.5 text-sm font-medium"
                style={{ color: 'var(--tayar-text)' }}
              >
                {item.label}
              </a>
            ))}
            <a
              href="#request"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                onOpenRequest();
              }}
              className="tayar-btn-primary mt-2 inline-flex h-10 items-center justify-center text-sm font-semibold"
            >
              {copy.ctaQuote}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};
