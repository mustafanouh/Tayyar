import React, { useEffect } from 'react';
import {
  ArrowUpLeft,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { ProjectItem, UI_COPY } from '../data/content';
import { Lang } from '../data/themes';
import { ImageWithFallback } from './ImageWithFallback';
import { SchematicCard } from './SchematicCard';

interface ProjectModalProps {
  project: ProjectItem | null;
  lang: Lang;
  onClose: () => void;
  onRequestSimilar: (project: ProjectItem) => void;
  onNavigate?: (direction: 'prev' | 'next') => void;
  currentIndex?: number;
  totalCount?: number;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  project,
  lang,
  onClose,
  onRequestSimilar,
  onNavigate,
  currentIndex = 0,
  totalCount = 0,
}) => {
  const isAr = lang === 'ar';

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (onNavigate && e.key === 'ArrowRight') onNavigate(isAr ? 'prev' : 'next');
      if (onNavigate && e.key === 'ArrowLeft') onNavigate(isAr ? 'next' : 'prev');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [project, onClose, onNavigate, isAr]);

  if (!project) return null;

  const copy = UI_COPY[lang].projects;
  const ArrowIcon = isAr ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={isAr ? project.titleAr : project.titleEn}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={copy.close}
        className="fixed inset-0 bg-black/72"
      />

      <div
        className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden border shadow-2xl"
        style={{
          backgroundColor: 'var(--tayar-surface-solid)',
          borderColor: 'var(--tayar-border-strong)',
          borderRadius: 'var(--tayar-radius-card)',
        }}
      >
        <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden">
          {project.image ? (
            <ImageWithFallback
              src={project.image}
              alt={isAr ? project.titleAr : project.titleEn}
              className="h-full w-full object-cover"
              fallbackLabel={isAr ? project.titleAr : project.titleEn}
            />
          ) : (
            <SchematicCard lang={lang} />
          )}

          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

          <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-3">
            {totalCount > 1 && (
              <span className="rounded bg-black/65 px-3 py-1.5 text-xs font-roboto tabular-nums text-white border border-white/20">
                {String(currentIndex + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
              </span>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={copy.close}
              className="ms-auto inline-flex h-10 w-10 items-center justify-center rounded-full bg-black/70 text-white border border-white/20 hover:bg-black transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="absolute bottom-5 inset-x-6 text-white">
            <div className="flex flex-wrap items-center gap-2 text-xs text-white/80 font-medium">
              <span>{copy.filters[project.category]}</span>
              <span aria-hidden="true">·</span>
              <span className="font-roboto tabular-nums">{project.year}</span>
              <span aria-hidden="true">·</span>
              <span>{isAr ? project.locationAr : project.locationEn}</span>
            </div>
            <h3 className="mt-1.5 text-xl sm:text-2xl font-bold tayar-headline">
              {isAr ? project.titleAr : project.titleEn}
            </h3>
          </div>
        </div>

        <div className="overflow-y-auto p-6 sm:p-7">
          <div
            className="grid grid-cols-1 gap-4 border-b pb-5 sm:grid-cols-3"
            style={{ borderColor: 'var(--tayar-border)' }}
          >
            <div>
              <div className="text-xs" style={{ color: 'var(--tayar-text-muted)' }}>
                {copy.capacityLabel}
              </div>
              <div className="mt-1 text-sm font-semibold font-roboto tabular-nums">
                {isAr ? project.capacityAr : project.capacityEn}
              </div>
            </div>
            <div>
              <div className="text-xs" style={{ color: 'var(--tayar-text-muted)' }}>
                {copy.durationLabel}
              </div>
              <div className="mt-1 text-sm font-semibold tabular-nums">
                {isAr ? project.durationAr : project.durationEn}
              </div>
            </div>
            <div>
              <div className="text-xs" style={{ color: 'var(--tayar-text-muted)' }}>
                {copy.locationLabel}
              </div>
              <div className="mt-1 text-sm font-semibold">
                {isAr ? project.locationAr : project.locationEn}
              </div>
            </div>
          </div>

          <p className="mt-5 text-sm leading-relaxed" style={{ color: 'var(--tayar-text-muted)' }}>
            {isAr ? project.summaryAr : project.summaryEn}
          </p>

          <div
            className="mt-5 border p-4"
            style={{
              borderRadius: 'var(--tayar-radius-btn)',
              borderColor: 'var(--tayar-border)',
              backgroundColor: 'var(--tayar-accent-soft)',
            }}
          >
            <div className="text-xs font-semibold" style={{ color: 'var(--tayar-accent)' }}>
              {copy.outcomeLabel}
            </div>
            <p className="mt-1 text-sm font-medium" style={{ color: 'var(--tayar-text)' }}>
              {isAr ? project.outcomeAr : project.outcomeEn}
            </p>
          </div>

          <div className="mt-6">
            <h4 className="text-sm font-bold">{copy.specsTitle}</h4>
            <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {(isAr ? project.specsAr : project.specsEn).map((spec, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2.5 text-sm"
                  style={{ color: 'var(--tayar-text-muted)' }}
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0"
                    style={{ color: 'var(--tayar-accent)' }}
                  />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>

          <div
            className="mt-7 flex flex-wrap items-center justify-between gap-3 border-t pt-5"
            style={{ borderColor: 'var(--tayar-border)' }}
          >
            {onNavigate && totalCount > 1 ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onNavigate('prev')}
                  className="tayar-btn-secondary inline-flex h-10 items-center gap-1.5 px-3.5 text-xs font-medium whitespace-nowrap shrink-0"
                >
                  {isAr ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
                  <span>{copy.prev}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('next')}
                  className="tayar-btn-secondary inline-flex h-10 items-center gap-1.5 px-3.5 text-xs font-medium whitespace-nowrap shrink-0"
                >
                  <span>{copy.next}</span>
                  {isAr ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
                </button>
              </div>
            ) : (
              <div />
            )}

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onClose}
                className="tayar-btn-secondary h-10 px-5 text-sm font-medium whitespace-nowrap shrink-0"
              >
                {copy.close}
              </button>
              <button
                type="button"
                onClick={() => onRequestSimilar(project)}
                className="tayar-btn-primary inline-flex h-10 items-center gap-2 px-5 text-sm font-semibold whitespace-nowrap shrink-0"
              >
                <span>{copy.requestSimilar}</span>
                <ArrowIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
