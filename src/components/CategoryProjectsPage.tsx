import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  PROJECTS,
  ProjectCategory,
  ProjectItem,
  SERVICES,
  UI_COPY,
} from '../data/content';
import { Lang, ProjectsLayoutOption } from '../data/themes';
import { ImageWithFallback } from './ImageWithFallback';
import { SchematicCard } from './SchematicCard';

export type ProjectCategoryId = Exclude<ProjectCategory, 'all'>;

interface CategoryProjectsPageProps {
  category: ProjectCategoryId;
  lang: Lang;
  layout: ProjectsLayoutOption;
  onBackHome: () => void;
  onOpenProject: (project: ProjectItem, listContext: ProjectItem[]) => void;
  onRequestService: (category: ProjectCategoryId) => void;
}

export const CategoryProjectsPage: React.FC<CategoryProjectsPageProps> = ({
  category,
  lang,
  layout,
  onBackHome,
  onOpenProject,
  onRequestService,
}) => {
  const isAr = lang === 'ar';
  const copy = UI_COPY[lang].projects;
  const service = SERVICES.find((s) => s.id === category) ?? SERVICES[0];
  const ArrowIcon = isAr ? ArrowUpLeft : ArrowUpRight;
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  const categoryProjects = useMemo(
    () => PROJECTS.filter((p) => p.category === category),
    [category]
  );

  const [slideIdx, setSlideIdx] = useState(0);
  const safeSlideIdx =
    categoryProjects.length > 0 ? slideIdx % categoryProjects.length : 0;
  const activeSlide = categoryProjects[safeSlideIdx];

  return (
    <section className="relative min-h-[calc(100vh-4rem)] pt-24 pb-16 sm:pt-28 sm:pb-20">
      <div className="tayar-container">
        {/* Back Link */}
        <button
          type="button"
          onClick={onBackHome}
          className="mb-6 inline-flex items-center gap-2 text-xs sm:text-sm font-medium transition-opacity hover:opacity-80"
          style={{ color: 'var(--tayar-text-muted)' }}
        >
          <BackArrow className="h-4 w-4" style={{ color: 'var(--tayar-accent)' }} />
          <span>{isAr ? 'العودة إلى الرئيسية' : 'Back to Home'}</span>
        </button>

        {/* Category Header */}
        <div className="mb-10 max-w-3xl">
          <div
            className="text-xs sm:text-sm font-semibold"
            style={{ color: 'var(--tayar-accent)' }}
          >
            {isAr
              ? `${copy.filters[category]} · ${categoryProjects.length} ${
                  categoryProjects.length === 1 ? 'مشروع' : 'مشاريع'
                }`
              : `${copy.filters[category]} · ${categoryProjects.length} ${
                  categoryProjects.length === 1 ? 'Project' : 'Projects'
                }`}
          </div>
          <h1
            className="tayar-headline mt-2 font-bold tracking-tight leading-tight"
            style={{
              fontSize: 'clamp(1.85rem, 3.8vw, 3rem)',
              color: 'var(--tayar-text)',
            }}
          >
            {isAr ? service.titleAr : service.titleEn}
          </h1>
          <p
            className="mt-3 text-sm sm:text-base leading-relaxed"
            style={{ color: 'var(--tayar-text-muted)' }}
          >
            {isAr ? service.descAr : service.descEn}
          </p>
        </div>

        {/* Category Projects Display */}
        {layout === 'carousel' && activeSlide ? (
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
                    {String(categoryProjects.length).padStart(2, '0')}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setSlideIdx(
                          (prev) =>
                            (prev - 1 + categoryProjects.length) %
                            categoryProjects.length
                        )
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
                      onClick={() =>
                        setSlideIdx((prev) => (prev + 1) % categoryProjects.length)
                      }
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

                  <h2 className="mt-3 text-xl sm:text-3xl font-bold tracking-tight tayar-headline">
                    {isAr ? activeSlide.titleAr : activeSlide.titleEn}
                  </h2>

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
                    onClick={() => onOpenProject(activeSlide, categoryProjects)}
                    className="tayar-btn-primary inline-flex h-11 items-center gap-2 px-6 text-sm font-semibold whitespace-nowrap shrink-0"
                  >
                    <span>{copy.viewDetails}</span>
                    <ArrowIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {categoryProjects.map((item, idx) => {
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
          <div
            className="tayar-card divide-y overflow-hidden"
            style={{ borderColor: 'var(--tayar-border)' }}
          >
            {categoryProjects.map((project) => (
              <button
                key={project.id}
                type="button"
                onClick={() => onOpenProject(project, categoryProjects)}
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
                      <span className="font-roboto tabular-nums">{project.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{isAr ? project.locationAr : project.locationEn}</span>
                    </div>
                    <h2 className="mt-1 truncate text-base sm:text-lg font-bold">
                      {isAr ? project.titleAr : project.titleEn}
                    </h2>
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
          /* Bento (default) / Balanced Grid */
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {categoryProjects.map((project, index) => {
              const isWideBento =
                layout === 'bento' && index === 0 && categoryProjects.length > 2;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onOpenProject(project, categoryProjects)}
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
                        <span className="font-roboto tabular-nums">{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span>{isAr ? project.locationAr : project.locationEn}</span>
                      </div>

                      <h2 className="mt-2 text-lg font-bold tracking-tight leading-snug">
                        {isAr ? project.titleAr : project.titleEn}
                      </h2>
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

        {/* Bottom CTA Strip */}
        <div
          className="tayar-card mt-12 flex flex-col items-start justify-between gap-5 p-6 sm:flex-row sm:items-center sm:p-8"
          style={{
            backgroundColor: 'var(--tayar-surface-solid)',
            borderColor: 'var(--tayar-border-strong)',
          }}
        >
          <div>
            <h3 className="text-lg font-bold">
              {isAr ? 'هل لديك مشروع مشابه؟' : 'Planning a similar project?'}
            </h3>
            <p className="mt-1 text-sm" style={{ color: 'var(--tayar-text-muted)' }}>
              {isAr
                ? 'أرسل تفاصيل موقعك خلال دقيقة وسيجهز لك فريق تيار دراسة فنية مبدئية.'
                : 'Share your site details in a minute and our team will prepare an initial assessment.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onRequestService(category)}
            className="tayar-btn-primary inline-flex h-11 items-center justify-center gap-2 px-6 text-sm font-semibold whitespace-nowrap shrink-0"
          >
            <span>{UI_COPY[lang].ctaQuote}</span>
            <ArrowIcon className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
};
