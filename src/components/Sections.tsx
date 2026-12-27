import React, { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowUpLeft,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  GalleryHorizontal,
  LayoutGrid,
  List,
  Mail,
  MapPin,
  Phone,
  Rows3,
  Search,
  X,
  Zap,
} from 'lucide-react';
import {
  IMAGES,
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  SERVICES,
  UI_COPY,
} from '../data/content';
import { Lang, ProjectsLayoutOption } from '../data/themes';
import { ImageWithFallback } from './ImageWithFallback';
import { SchematicCard } from './SchematicCard';

/* -------------------------------------------------------------------------- */
/*                                Hero Section                                */
/* -------------------------------------------------------------------------- */

interface HeroSectionProps {
  lang: Lang;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang }) => {
  const copy = UI_COPY[lang].hero;
  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowUpLeft : ArrowUpRight;

  return (
    <section
      id="hero"
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-center pt-28 pb-14 lg:pt-32 lg:pb-16"
    >
      <div className="tayar-container">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Bold open typography column letting the 3D scene breathe clearly behind it */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <div
              className="mb-4 inline-flex w-fit items-center gap-2 text-xs sm:text-sm font-semibold tracking-wide"
              style={{ color: 'var(--tayar-accent)' }}
            >
              <span>{copy.kicker}</span>
            </div>

            <h1
              className="tayar-headline font-bold tracking-tight leading-[1.12]"
              style={{
                fontSize: 'clamp(2.35rem, 4.6vw, 4.1rem)',
                color: 'var(--tayar-text)',
              }}
            >
              {copy.title}
            </h1>

            <p
              className="mt-6 max-w-[58ch] text-base leading-relaxed sm:text-lg"
              style={{ color: 'var(--tayar-text-muted)' }}
            >
              {copy.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#contact"
                className="tayar-btn-primary inline-flex h-12 items-center justify-center gap-2 px-6 text-sm font-semibold whitespace-nowrap shrink-0"
              >
                <span>{copy.primaryCta}</span>
                <ArrowIcon className="h-4 w-4" />
              </a>
              <a
                href="#projects"
                className="tayar-btn-secondary inline-flex h-12 items-center justify-center px-6 text-sm font-medium whitespace-nowrap shrink-0"
              >
                {copy.secondaryCta}
              </a>
            </div>

            <a
              href="#services"
              className="mt-12 inline-flex w-fit items-center gap-2 text-xs font-medium transition-opacity hover:opacity-80"
              style={{ color: 'var(--tayar-text-muted)' }}
            >
              <ArrowDown className="h-3.5 w-3.5" style={{ color: 'var(--tayar-accent)' }} />
              <span>{copy.scrollHint}</span>
            </a>
          </div>

          {/* Crisp Framed Architectural Showcase Card */}
          <div className="lg:col-span-5 flex">
            <div
              className="tayar-card relative w-full overflow-hidden min-h-[300px] sm:min-h-[360px] lg:h-full"
              style={{ borderColor: 'var(--tayar-border-strong)' }}
            >
              <ImageWithFallback
                src={IMAGES.hero}
                alt={copy.title}
                className="h-full w-full object-cover"
                fallbackLabel={UI_COPY[lang].brand}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/82 via-black/20 to-transparent" />
              <div className="absolute bottom-5 inset-x-5 flex items-end justify-between gap-4 text-white">
                <div>
                  <div className="text-xs text-white/80">
                    {isAr ? 'محطات شمسية وشبكات طاقة' : 'Solar Plants & Power Grids'}
                  </div>
                  <div className="mt-1 text-base font-bold">
                    {isAr ? 'هندسة معتمدة وفق IEC 60364' : 'Certified to IEC 60364'}
                  </div>
                </div>
                <span className="font-roboto tabular-nums text-xs text-white/90 whitespace-nowrap shrink-0">
                  18.5 MW
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width hairline metrics band below hero split */}
        <div
          className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-y"
          style={{
            borderColor: 'var(--tayar-border-strong)',
            backgroundColor: 'var(--tayar-header-bg)',
          }}
        >
          {copy.stats.map((item, idx) => (
            <div
              key={idx}
              className={`px-5 py-6 sm:px-6 ${idx > 0 ? 'lg:border-s' : ''} ${
                idx % 2 === 1 ? 'border-s' : ''
              } ${idx >= 2 ? 'border-t lg:border-t-0' : ''}`}
              style={{ borderColor: 'var(--tayar-border)' }}
            >
              <div
                className="font-roboto tabular-nums text-2xl sm:text-3xl font-bold tracking-tight"
                style={{ color: 'var(--tayar-accent)' }}
              >
                {item.value}
              </div>
              <div
                className="mt-1.5 text-xs sm:text-sm"
                style={{ color: 'var(--tayar-text-muted)' }}
              >
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/*                              Services Section                              */
/* -------------------------------------------------------------------------- */

interface ServicesSectionProps {
  lang: Lang;
  onSelectCategory: (cat: ProjectCategory) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  lang,
  onSelectCategory,
}) => {
  const copy = UI_COPY[lang].services;
  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowUpLeft : ArrowUpRight;

  return (
    <section id="services" className="tayar-section relative">
      <div className="tayar-container">
        <div className="mb-12 max-w-2xl">
          <div
            className="text-xs sm:text-sm font-semibold"
            style={{ color: 'var(--tayar-accent)' }}
          >
            {copy.kicker}
          </div>
          <h2
            className="tayar-headline mt-2 text-2xl sm:text-4xl font-bold tracking-tight"
            style={{ color: 'var(--tayar-text)' }}
          >
            {copy.title}
          </h2>
          <p className="mt-3 text-base leading-relaxed" style={{ color: 'var(--tayar-text-muted)' }}>
            {copy.subtitle}
          </p>
        </div>

        <div className="flex flex-col gap-6">
          {SERVICES.map((service, index) => {
            const reverse = index === 1;
            return (
              <article
                key={service.id}
                className="tayar-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
              >
                <div
                  className={`relative lg:col-span-5 min-h-[240px] sm:min-h-[290px] ${
                    reverse ? 'lg:order-2' : ''
                  }`}
                >
                  <ImageWithFallback
                    src={service.image}
                    alt={isAr ? service.titleAr : service.titleEn}
                    className="h-full w-full object-cover"
                    fallbackLabel={isAr ? service.titleAr : service.titleEn}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                </div>

                <div
                  className={`lg:col-span-7 flex flex-col justify-between p-6 sm:p-8 lg:p-10 ${
                    reverse ? 'lg:order-1' : ''
                  }`}
                >
                  <div>
                    <div
                      className="font-roboto tabular-nums text-sm font-bold"
                      style={{ color: 'var(--tayar-accent)' }}
                    >
                      {service.number}.
                    </div>
                    <h3
                      className="mt-2 text-xl sm:text-2xl font-bold tracking-tight"
                      style={{ color: 'var(--tayar-text)' }}
                    >
                      {isAr ? service.titleAr : service.titleEn}
                    </h3>
                    <p
                      className="mt-3 max-w-[62ch] text-sm sm:text-base leading-relaxed"
                      style={{ color: 'var(--tayar-text-muted)' }}
                    >
                      {isAr ? service.descAr : service.descEn}
                    </p>

                    <ul
                      className="mt-6 grid grid-cols-1 gap-2.5 border-t pt-5 sm:grid-cols-2"
                      style={{ borderColor: 'var(--tayar-border)' }}
                    >
                      {(isAr ? service.deliverablesAr : service.deliverablesEn).map(
                        (item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 text-sm"
                            style={{ color: 'var(--tayar-text)' }}
                          >
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0"
                              style={{ color: 'var(--tayar-accent)' }}
                            />
                            <span>{item}</span>
                          </li>
                        )
                      )}
                    </ul>
                  </div>

                  <div className="mt-7">
                    <button
                      type="button"
                      onClick={() => onSelectCategory(service.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold transition-opacity hover:opacity-80 whitespace-nowrap shrink-0"
                      style={{ color: 'var(--tayar-accent)' }}
                    >
                      <span>{copy.viewProjects}</span>
                      <ArrowIcon className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/*                       Flexible Projects Showcase Section                   */
/* -------------------------------------------------------------------------- */

type SortOption = 'featured' | 'newest' | 'oldest';

interface ProjectsSectionProps {
  lang: Lang;
  layout: ProjectsLayoutOption;
  onLayoutChange: (layout: ProjectsLayoutOption) => void;
  category: ProjectCategory;
  onCategoryChange: (cat: ProjectCategory) => void;
  onOpenProject: (project: ProjectItem, listContext: ProjectItem[]) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  lang,
  layout,
  onLayoutChange,
  category,
  onCategoryChange,
  onOpenProject,
}) => {
  const copy = UI_COPY[lang].projects;
  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowUpLeft : ArrowUpRight;

  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [slideIdx, setSlideIdx] = useState(0);

  const counts = useMemo(() => {
    return {
      all: PROJECTS.length,
      solar: PROJECTS.filter((p) => p.category === 'solar').length,
      industrial: PROJECTS.filter((p) => p.category === 'industrial').length,
      residential: PROJECTS.filter((p) => p.category === 'residential').length,
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PROJECTS.filter((p) => {
      if (category !== 'all' && p.category !== category) return false;
      if (!q) return true;
      const hay = [
        p.titleAr,
        p.titleEn,
        p.locationAr,
        p.locationEn,
        p.capacityAr,
        p.capacityEn,
        p.year,
        p.summaryAr,
        p.summaryEn,
      ]
        .join(' ')
        .toLowerCase();
      return hay.includes(q);
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'newest') return parseInt(b.year, 10) - parseInt(a.year, 10);
      if (sortBy === 'oldest') return parseInt(a.year, 10) - parseInt(b.year, 10);
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    });
  }, [category, query, sortBy]);

  const safeSlideIdx = filtered.length > 0 ? slideIdx % filtered.length : 0;
  const activeSlide = filtered[safeSlideIdx];

  const handleCategoryChange = (key: ProjectCategory) => {
    onCategoryChange(key);
    setSlideIdx(0);
  };

  const resetFilters = () => {
    onCategoryChange('all');
    setQuery('');
    setSortBy('featured');
    setSlideIdx(0);
  };

  const filterKeys: ProjectCategory[] = ['all', 'solar', 'industrial', 'residential'];
  const viewModes: Array<{ id: ProjectsLayoutOption; icon: React.ReactNode }> = [
    { id: 'carousel', icon: <GalleryHorizontal className="h-4 w-4" /> },
    { id: 'bento', icon: <LayoutGrid className="h-4 w-4" /> },
    { id: 'grid', icon: <Rows3 className="h-4 w-4" /> },
    { id: 'list', icon: <List className="h-4 w-4" /> },
  ];

  return (
    <section id="projects" className="tayar-section relative">
      <div className="tayar-container">
        {/* Heading + View Switcher */}
        <div className="mb-7 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div
              className="text-xs sm:text-sm font-semibold"
              style={{ color: 'var(--tayar-accent)' }}
            >
              {copy.kicker}
            </div>
            <h2
              className="tayar-headline mt-2 text-2xl sm:text-4xl font-bold tracking-tight"
              style={{ color: 'var(--tayar-text)' }}
            >
              {copy.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed" style={{ color: 'var(--tayar-text-muted)' }}>
              {copy.subtitle}
            </p>
          </div>

          {/* 4-Way Flexible View Mode Switcher */}
          <div
            className="flex flex-wrap items-center gap-1 p-1 border w-fit shrink-0"
            style={{
              backgroundColor: 'var(--tayar-surface-solid)',
              borderColor: 'var(--tayar-border-strong)',
              borderRadius: 'var(--tayar-radius-btn)',
            }}
          >
            {viewModes.map(({ id, icon }) => {
              const active = layout === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onLayoutChange(id)}
                  className="inline-flex h-9 items-center gap-1.5 px-3 text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
                  style={{
                    borderRadius: 'calc(var(--tayar-radius-btn) - 2px)',
                    backgroundColor: active ? 'var(--tayar-accent)' : 'transparent',
                    color: active ? 'var(--tayar-accent-contrast)' : 'var(--tayar-text-muted)',
                  }}
                >
                  {icon}
                  <span>{copy.viewModes[id]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Flexible Toolbar: Categories with Counts + Search + Sort */}
        <div
          className="tayar-card mb-8 flex flex-col gap-4 p-3.5 lg:flex-row lg:items-center lg:justify-between"
          style={{ backgroundColor: 'var(--tayar-surface-solid)' }}
        >
          <div className="flex flex-wrap items-center gap-1.5">
            {filterKeys.map((key) => {
              const active = category === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleCategoryChange(key)}
                  className="inline-flex h-9 items-center gap-2 px-3.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0"
                  style={{
                    borderRadius: 'var(--tayar-radius-btn)',
                    backgroundColor: active ? 'var(--tayar-accent-soft)' : 'transparent',
                    color: active ? 'var(--tayar-accent)' : 'var(--tayar-text-muted)',
                    border: `1px solid ${active ? 'var(--tayar-accent)' : 'transparent'}`,
                  }}
                >
                  <span>{copy.filters[key]}</span>
                  <span className="font-roboto tabular-nums opacity-75">{counts[key]}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:flex-initial">
              <Search
                className="pointer-events-none absolute top-1/2 start-3 h-4 w-4 -translate-y-1/2"
                style={{ color: 'var(--tayar-text-muted)' }}
              />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSlideIdx(0);
                }}
                placeholder={copy.searchPlaceholder}
                className="h-9 w-full sm:w-64 border ps-9 pe-8 text-xs outline-none focus:border-[var(--tayar-accent)]"
                style={{
                  backgroundColor: 'var(--tayar-bg)',
                  borderColor: 'var(--tayar-border-strong)',
                  borderRadius: 'var(--tayar-radius-btn)',
                  color: 'var(--tayar-text)',
                }}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={copy.close}
                  className="absolute top-1/2 end-2 -translate-y-1/2 p-1"
                  style={{ color: 'var(--tayar-text-muted)' }}
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label={copy.sortLabel}
              className="h-9 border px-3 text-xs font-medium outline-none focus:border-[var(--tayar-accent)]"
              style={{
                backgroundColor: 'var(--tayar-bg)',
                borderColor: 'var(--tayar-border-strong)',
                borderRadius: 'var(--tayar-radius-btn)',
                color: 'var(--tayar-text)',
              }}
            >
              <option value="featured">{copy.sortOptions.featured}</option>
              <option value="newest">{copy.sortOptions.newest}</option>
              <option value="oldest">{copy.sortOptions.oldest}</option>
            </select>
          </div>
        </div>

        {/* Empty State */}
        {filtered.length === 0 ? (
          <div className="tayar-card flex flex-col items-center justify-center gap-4 py-16 text-center px-6">
            <p className="text-sm font-medium" style={{ color: 'var(--tayar-text-muted)' }}>
              {copy.emptyTitle}
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="tayar-btn-secondary h-9 px-5 text-xs font-semibold"
            >
              {copy.resetFilters}
            </button>
          </div>
        ) : layout === 'carousel' && activeSlide ? (
          /* -------------------- Mode 1: Cinematic Showcase Slider -------------------- */
          <div className="space-y-4">
            <div
              className="tayar-card overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
              style={{ borderColor: 'var(--tayar-border-strong)' }}
            >
              <div className="relative lg:col-span-7 min-h-[290px] sm:min-h-[380px] lg:min-h-[440px]">
                {activeSlide.image ? (
                  <ImageWithFallback
                    src={activeSlide.image}
                    alt={isAr ? activeSlide.titleAr : activeSlide.titleEn}
                    className="h-full w-full object-cover"
                    fallbackLabel={isAr ? activeSlide.titleAr : activeSlide.titleEn}
                  />
                ) : (
                  <SchematicCard lang={lang} />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                <div className="absolute bottom-4 inset-x-4 flex items-center justify-between gap-3">
                  <span className="rounded bg-black/65 px-3 py-1.5 text-xs font-roboto tabular-nums text-white border border-white/20">
                    {String(safeSlideIdx + 1).padStart(2, '0')} /{' '}
                    {String(filtered.length).padStart(2, '0')}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIdx((prev) => (prev - 1 + filtered.length) % filtered.length)
                      }
                      aria-label={copy.prev}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white border border-white/25 hover:bg-black transition-colors"
                    >
                      {isAr ? (
                        <ChevronRight className="h-4 w-4" />
                      ) : (
                        <ChevronLeft className="h-4 w-4" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setSlideIdx((prev) => (prev + 1) % filtered.length)}
                      aria-label={copy.next}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white border border-white/25 hover:bg-black transition-colors"
                    >
                      {isAr ? (
                        <ChevronLeft className="h-4 w-4" />
                      ) : (
                        <ChevronRight className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col justify-between p-6 sm:p-8 lg:p-10">
                <div>
                  <div
                    className="flex flex-wrap items-center gap-2 text-xs font-medium"
                    style={{ color: 'var(--tayar-text-muted)' }}
                  >
                    <span style={{ color: 'var(--tayar-accent)' }}>
                      {copy.filters[activeSlide.category]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-roboto tabular-nums">{activeSlide.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{isAr ? activeSlide.locationAr : activeSlide.locationEn}</span>
                  </div>

                  <h3 className="mt-3 text-xl sm:text-3xl font-bold tracking-tight tayar-headline">
                    {isAr ? activeSlide.titleAr : activeSlide.titleEn}
                  </h3>

                  <p
                    className="mt-4 text-sm sm:text-base leading-relaxed"
                    style={{ color: 'var(--tayar-text-muted)' }}
                  >
                    {isAr ? activeSlide.summaryAr : activeSlide.summaryEn}
                  </p>

                  <div
                    className="mt-6 grid grid-cols-2 gap-4 border-t pt-5"
                    style={{ borderColor: 'var(--tayar-border)' }}
                  >
                    <div>
                      <div className="text-xs" style={{ color: 'var(--tayar-text-muted)' }}>
                        {copy.capacityLabel}
                      </div>
                      <div
                        className="mt-1 font-roboto tabular-nums text-base font-bold"
                        style={{ color: 'var(--tayar-accent)' }}
                      >
                        {isAr ? activeSlide.capacityAr : activeSlide.capacityEn}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs" style={{ color: 'var(--tayar-text-muted)' }}>
                        {copy.durationLabel}
                      </div>
                      <div className="mt-1 tabular-nums text-base font-bold">
                        {isAr ? activeSlide.durationAr : activeSlide.durationEn}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => onOpenProject(activeSlide, filtered)}
                    className="tayar-btn-primary inline-flex h-11 items-center gap-2 px-6 text-sm font-semibold whitespace-nowrap shrink-0"
                  >
                    <span>{copy.viewDetails}</span>
                    <ArrowIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Thumbnail Strip Selector */}
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {filtered.map((item, idx) => {
                const active = idx === safeSlideIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    className="group overflow-hidden border text-start transition-colors"
                    style={{
                      borderRadius: 'var(--tayar-radius-btn)',
                      backgroundColor: 'var(--tayar-surface-solid)',
                      borderColor: active ? 'var(--tayar-accent)' : 'var(--tayar-border)',
                      boxShadow: active ? '0 0 0 1px var(--tayar-accent)' : 'none',
                    }}
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden">
                      {item.image ? (
                        <ImageWithFallback
                          src={item.image}
                          alt={isAr ? item.titleAr : item.titleEn}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div
                          className="flex h-full w-full items-center justify-center text-[11px] font-roboto font-semibold"
                          style={{
                            backgroundColor: 'var(--tayar-surface-elevated)',
                            color: 'var(--tayar-accent)',
                          }}
                        >
                          16U · 3P
                        </div>
                      )}
                    </div>
                    <div className="p-2.5">
                      <div className="truncate text-xs font-semibold">
                        {isAr ? item.titleAr : item.titleEn}
                      </div>
                      <div
                        className="mt-0.5 text-[11px] font-roboto tabular-nums truncate"
                        style={{ color: active ? 'var(--tayar-accent)' : 'var(--tayar-text-muted)' }}
                      >
                        {isAr ? item.capacityAr : item.capacityEn}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ) : layout === 'list' ? (
          /* -------------------- Mode 2: Structured Index List -------------------- */
          <div
            className="tayar-card divide-y overflow-hidden"
            style={{ borderColor: 'var(--tayar-border)' }}
          >
            {filtered.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onOpenProject(project, filtered)}
                className="group flex w-full flex-col gap-4 p-5 text-start transition-colors hover:bg-[var(--tayar-surface-elevated)] sm:flex-row sm:items-center sm:justify-between sm:p-6"
              >
                <div className="flex items-center gap-4 min-w-0">
                  <div
                    className="h-16 w-24 shrink-0 overflow-hidden border"
                    style={{
                      borderRadius: 'var(--tayar-radius-btn)',
                      borderColor: 'var(--tayar-border)',
                    }}
                  >
                    {project.image ? (
                      <ImageWithFallback
                        src={project.image}
                        alt={isAr ? project.titleAr : project.titleEn}
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div
                        className="flex h-full w-full items-center justify-center text-[10px] font-roboto"
                        style={{
                          backgroundColor: 'var(--tayar-surface-elevated)',
                          color: 'var(--tayar-accent)',
                        }}
                      >
                        16U · 3P
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <div
                      className="flex flex-wrap items-center gap-2 text-xs"
                      style={{ color: 'var(--tayar-text-muted)' }}
                    >
                      <span style={{ color: 'var(--tayar-accent)' }}>
                        {copy.filters[project.category]}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-roboto tabular-nums">{project.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{isAr ? project.locationAr : project.locationEn}</span>
                    </div>
                    <h3 className="mt-1 truncate text-base sm:text-lg font-bold">
                      {isAr ? project.titleAr : project.titleEn}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-6 sm:justify-end shrink-0">
                  <div className="text-start sm:text-end">
                    <div
                      className="font-roboto tabular-nums text-sm font-semibold"
                      style={{ color: 'var(--tayar-accent)' }}
                    >
                      {isAr ? project.capacityAr : project.capacityEn}
                    </div>
                    <div className="text-xs" style={{ color: 'var(--tayar-text-muted)' }}>
                      {isAr ? project.durationAr : project.durationEn}
                    </div>
                  </div>
                  <ArrowIcon
                    className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    style={{ color: 'var(--tayar-accent)' }}
                  />
                </div>
              </button>
            ))}
          </div>
        ) : (
          /* -------------------- Modes 3 & 4: Bento / Balanced Grid -------------------- */
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((project, index) => {
              const isWideBento =
                layout === 'bento' && category === 'all' && !query && index === 0;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onOpenProject(project, filtered)}
                  className={`tayar-card tayar-card-interactive group flex flex-col overflow-hidden text-start ${
                    isWideBento ? 'md:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div
                    className={`relative w-full overflow-hidden ${
                      isWideBento ? 'aspect-[16/9] lg:aspect-[21/10]' : 'aspect-[4/3]'
                    }`}
                  >
                    {project.image ? (
                      <ImageWithFallback
                        src={project.image}
                        alt={isAr ? project.titleAr : project.titleEn}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        fallbackLabel={isAr ? project.titleAr : project.titleEn}
                      />
                    ) : (
                      <SchematicCard lang={lang} />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                    <div>
                      <div
                        className="flex flex-wrap items-center gap-2 text-xs font-medium"
                        style={{ color: 'var(--tayar-text-muted)' }}
                      >
                        <span style={{ color: 'var(--tayar-accent)' }}>
                          {copy.filters[project.category]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-roboto tabular-nums">{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{isAr ? project.locationAr : project.locationEn}</span>
                      </div>

                      <h3 className="mt-2 text-lg font-bold tracking-tight leading-snug">
                        {isAr ? project.titleAr : project.titleEn}
                      </h3>
                      <p
                        className="mt-2 text-sm leading-relaxed line-clamp-2"
                        style={{ color: 'var(--tayar-text-muted)' }}
                      >
                        {isAr ? project.outcomeAr : project.outcomeEn}
                      </p>
                    </div>

                    <div
                      className="mt-5 flex items-center justify-between border-t pt-4 text-xs"
                      style={{ borderColor: 'var(--tayar-border)' }}
                    >
                      <span className="font-roboto tabular-nums font-semibold">
                        {isAr ? project.capacityAr : project.capacityEn}
                      </span>
                      <span
                        className="inline-flex items-center gap-1 font-semibold"
                        style={{ color: 'var(--tayar-accent)' }}
                      >
                        <span>{copy.viewDetails}</span>
                        <ArrowIcon className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/*                                About Section                               */
/* -------------------------------------------------------------------------- */

interface AboutSectionProps {
  lang: Lang;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ lang }) => {
  const copy = UI_COPY[lang].about;
  const isAr = lang === 'ar';

  return (
    <section id="about" className="tayar-section relative">
      <div className="tayar-container">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5 flex">
            <div
              className="tayar-card relative w-full overflow-hidden min-h-[300px] lg:h-full"
              style={{ borderColor: 'var(--tayar-border-strong)' }}
            >
              <ImageWithFallback
                src={IMAGES.team}
                alt={isAr ? 'فريق مهندسي شركة تيار' : 'Tayar electrical engineering team'}
                className="h-full w-full object-cover object-top"
                fallbackLabel={UI_COPY[lang].brand}
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-5 inset-x-5 text-white">
                <div className="text-xs font-medium text-white/80">
                  {copy.certTitle}
                </div>
                <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-roboto text-white/95">
                  {copy.certList.map((cert, i) => (
                    <React.Fragment key={cert}>
                      <span>{cert}</span>
                      {i < copy.certList.length - 1 && (
                        <span className="text-white/45" aria-hidden="true">
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="tayar-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-7 lg:p-10">
            <div>
              <div
                className="text-xs sm:text-sm font-semibold"
                style={{ color: 'var(--tayar-accent)' }}
              >
                {copy.kicker}
              </div>
              <h2 className="tayar-headline mt-2 text-2xl sm:text-3xl font-bold tracking-tight">
                {copy.title}
              </h2>
              <p
                className="mt-4 max-w-[65ch] text-sm sm:text-base leading-relaxed"
                style={{ color: 'var(--tayar-text-muted)' }}
              >
                {copy.p1}
              </p>
              <p
                className="mt-3 max-w-[65ch] text-sm sm:text-base leading-relaxed"
                style={{ color: 'var(--tayar-text-muted)' }}
              >
                {copy.p2}
              </p>

              <div
                className="mt-8 grid grid-cols-1 gap-6 border-t pt-6 sm:grid-cols-3"
                style={{ borderColor: 'var(--tayar-border)' }}
              >
                {copy.principles.map((pr) => (
                  <div key={pr.num}>
                    <div
                      className="font-roboto tabular-nums text-xs font-bold"
                      style={{ color: 'var(--tayar-accent)' }}
                    >
                      {pr.num}.
                    </div>
                    <h3 className="mt-1.5 text-sm font-bold">{pr.title}</h3>
                    <p
                      className="mt-1.5 text-xs sm:text-sm leading-relaxed"
                      style={{ color: 'var(--tayar-text-muted)' }}
                    >
                      {pr.body}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="mt-8 grid grid-cols-1 gap-4 border-t pt-6 sm:grid-cols-2"
              style={{ borderColor: 'var(--tayar-border)' }}
            >
              {copy.metrics.map((m) => (
                <div key={m.label}>
                  <div
                    className="font-roboto tabular-nums text-2xl font-bold"
                    style={{ color: 'var(--tayar-accent)' }}
                  >
                    {m.value}
                  </div>
                  <div className="mt-1 text-xs sm:text-sm" style={{ color: 'var(--tayar-text-muted)' }}>
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/*                              Contact Section                               */
/* -------------------------------------------------------------------------- */

interface ContactSectionProps {
  lang: Lang;
  prefillMessage?: string;
}

const SocialIcons = {
  whatsapp: () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.84 9.84 0 0 0 12.04 2Zm5.82 14.12c-.25.69-1.45 1.32-2.01 1.41-.51.08-1.17.11-1.88-.12a17.2 17.2 0 0 1-1.71-.63c-3.01-1.3-4.97-4.33-5.12-4.53-.15-.2-1.22-1.62-1.22-3.09s.77-2.2 1.04-2.5c.27-.3.6-.37.8-.37h.57c.18 0 .43-.07.67.51.25.6.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.6.17.3.77 1.27 1.66 2.06 1.14 1.02 2.1 1.33 2.4 1.48.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.35.07.12.07.72-.18 1.41Z" />
    </svg>
  ),
  facebook: () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M13.5 22v-8.2h2.76l.41-3.2H13.5V8.55c0-.93.26-1.56 1.59-1.56h1.7V4.12a22.8 22.8 0 0 0-2.48-.13c-2.46 0-4.14 1.5-4.14 4.26v2.35H7.38v3.2h2.79V22h3.33Z" />
    </svg>
  ),
  x: () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117l11.966 15.644Z" />
    </svg>
  ),
  instagram: () => (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5" />
      <circle cx="12" cy="12" r="4.25" />
      <circle cx="17.5" cy="6.5" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  ),
};

export const ContactSection: React.FC<ContactSectionProps> = ({
  lang,
  prefillMessage = '',
}) => {
  const copy = UI_COPY[lang].contact;
  const isAr = lang === 'ar';
  const ArrowIcon = isAr ? ArrowUpLeft : ArrowUpRight;

  const waDigits = copy.phoneValue.replace(/[^\d]/g, '');
  const waHref = prefillMessage
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent(prefillMessage)}`
    : `https://wa.me/${waDigits}`;

  const socialChannels = [
    {
      key: 'whatsapp' as const,
      href: waHref,
      brandColor: '#25D366',
      icon: SocialIcons.whatsapp,
      data: copy.social.whatsapp,
    },
    {
      key: 'facebook' as const,
      href: 'https://facebook.com',
      brandColor: '#1877F2',
      icon: SocialIcons.facebook,
      data: copy.social.facebook,
    },
    {
      key: 'x' as const,
      href: 'https://x.com',
      brandColor: 'var(--tayar-text)',
      icon: SocialIcons.x,
      data: copy.social.x,
    },
    {
      key: 'instagram' as const,
      href: 'https://instagram.com',
      brandColor: '#E1306C',
      icon: SocialIcons.instagram,
      data: copy.social.instagram,
    },
  ];

  return (
    <section id="contact" className="tayar-section relative">
      <div className="tayar-container">
        <div className="mb-10 max-w-2xl">
          <div
            className="text-xs sm:text-sm font-semibold"
            style={{ color: 'var(--tayar-accent)' }}
          >
            {copy.kicker}
          </div>
          <h2 className="tayar-headline mt-2 text-2xl sm:text-4xl font-bold tracking-tight">
            {copy.title}
          </h2>
          <p
            className="mt-4 max-w-[58ch] text-sm sm:text-base leading-relaxed"
            style={{ color: 'var(--tayar-text-muted)' }}
          >
            {copy.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Direct info column */}
          <div className="tayar-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 space-y-5">
            <h3 className="text-base font-bold">{copy.infoTitle}</h3>

            <div className="space-y-5">
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: 'var(--tayar-accent)' }}
                />
                <div>
                  <div className="text-xs" style={{ color: 'var(--tayar-text-muted)' }}>
                    {copy.addressLabel}
                  </div>
                  <div className="mt-0.5 text-sm font-medium">{copy.addressValue}</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: 'var(--tayar-accent)' }}
                />
                <div>
                  <div className="text-xs" style={{ color: 'var(--tayar-text-muted)' }}>
                    {copy.phoneLabel}
                  </div>
                  <a
                    href={`tel:${copy.phoneValue.replace(/\s+/g, '')}`}
                    dir="ltr"
                    className="mt-0.5 inline-block text-sm font-medium font-roboto tabular-nums hover:underline"
                  >
                    {copy.phoneValue}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: 'var(--tayar-accent)' }}
                />
                <div>
                  <div className="text-xs" style={{ color: 'var(--tayar-text-muted)' }}>
                    {copy.emailLabel}
                  </div>
                  <a
                    href={`mailto:${copy.emailValue}`}
                    className="mt-0.5 inline-block text-sm font-medium font-roboto hover:underline"
                  >
                    {copy.emailValue}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: 'var(--tayar-accent)' }}
                />
                <div>
                  <div className="text-xs" style={{ color: 'var(--tayar-text-muted)' }}>
                    {copy.hoursLabel}
                  </div>
                  <div className="mt-0.5 text-sm font-medium">{copy.hoursValue}</div>
                </div>
              </div>
            </div>
          </div>

          {/* Social Media Channels Grid */}
          <div className="tayar-card flex flex-col justify-between p-6 sm:p-8 lg:col-span-7">
            <div>
              <h3 className="text-base font-bold">{copy.socialTitle}</h3>
              <p className="mt-1.5 text-sm" style={{ color: 'var(--tayar-text-muted)' }}>
                {copy.socialSubtitle}
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {socialChannels.map(({ key, href, brandColor, icon: Icon, data }) => (
                <a
                  key={key}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col justify-between border p-5 transition-colors hover:border-[var(--tayar-accent)]"
                  style={{
                    borderRadius: 'var(--tayar-radius-btn)',
                    borderColor: 'var(--tayar-border)',
                    backgroundColor: 'var(--tayar-bg)',
                  }}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="inline-flex h-11 w-11 items-center justify-center border"
                      style={{
                        borderRadius: 'var(--tayar-radius-btn)',
                        borderColor: 'var(--tayar-border-strong)',
                        backgroundColor: 'var(--tayar-surface-solid)',
                        color: brandColor,
                      }}
                    >
                      <Icon />
                    </span>
                    <ArrowIcon
                      className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      style={{ color: 'var(--tayar-text-muted)' }}
                    />
                  </div>

                  <div className="mt-4">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="text-sm font-bold" style={{ color: 'var(--tayar-text)' }}>
                        {data.name}
                      </span>
                      <span
                        dir="ltr"
                        className="text-xs font-roboto tabular-nums truncate"
                        style={{ color: 'var(--tayar-accent)' }}
                      >
                        {data.handle}
                      </span>
                    </div>
                    <p
                      className="mt-1.5 text-xs leading-relaxed"
                      style={{ color: 'var(--tayar-text-muted)' }}
                    >
                      {data.desc}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

/* -------------------------------------------------------------------------- */
/*                                Quiet Footer                                */
/* -------------------------------------------------------------------------- */

interface FooterProps {
  lang: Lang;
}

export const Footer: React.FC<FooterProps> = ({ lang }) => {
  const copy = UI_COPY[lang];

  return (
    <footer
      className="relative border-t py-12"
      style={{
        backgroundColor: 'var(--tayar-header-bg)',
        borderColor: 'var(--tayar-border)',
      }}
    >
      <div className="tayar-container">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <a href="#hero" className="inline-flex items-center gap-2.5 text-lg font-bold">
              <span
                className="inline-flex h-8 w-8 items-center justify-center"
                style={{
                  backgroundColor: 'var(--tayar-accent)',
                  color: 'var(--tayar-accent-contrast)',
                  borderRadius: 'var(--tayar-radius-btn)',
                }}
              >
                <Zap className="h-4 w-4" strokeWidth={2.5} />
              </span>
              <span>{copy.brand}</span>
            </a>
            <p
              className="mt-3 max-w-sm text-sm leading-relaxed"
              style={{ color: 'var(--tayar-text-muted)' }}
            >
              {copy.footer.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <div className="text-xs font-semibold" style={{ color: 'var(--tayar-text)' }}>
              {copy.footer.linksTitle}
            </div>
            <ul className="mt-3 flex flex-col gap-2 text-sm" style={{ color: 'var(--tayar-text-muted)' }}>
              <li>
                <a href="#services" className="hover:text-[var(--tayar-text)] transition-colors">
                  {copy.nav.services}
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[var(--tayar-text)] transition-colors">
                  {copy.nav.projects}
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[var(--tayar-text)] transition-colors">
                  {copy.nav.about}
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[var(--tayar-text)] transition-colors">
                  {copy.nav.contact}
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <div className="text-xs font-semibold" style={{ color: 'var(--tayar-text)' }}>
              {copy.footer.contactTitle}
            </div>
            <div className="mt-3 flex flex-col gap-2 text-sm" style={{ color: 'var(--tayar-text-muted)' }}>
              <span dir="ltr" className="font-roboto tabular-nums w-fit">
                {copy.contact.phoneValue}
              </span>
              <span className="font-roboto">{copy.contact.emailValue}</span>
              <span>{copy.contact.addressValue}</span>
            </div>
          </div>
        </div>

        <div
          className="mt-10 border-t pt-6 text-xs"
          style={{
            borderColor: 'var(--tayar-border)',
            color: 'var(--tayar-text-muted)',
          }}
        >
          {copy.footer.rights}
        </div>
      </div>
    </footer>
  );
};
