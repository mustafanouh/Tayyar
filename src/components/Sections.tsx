import React from 'react';
import {
  ArrowDown,
  ArrowUpLeft,
  ArrowUpRight,
  Check,
  Clock,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import {
  IMAGES,
  ProjectCategory,
  SERVICES,
  UI_COPY,
} from '../data/content';
import { Lang } from '../data/themes';
import { ImageWithFallback } from './ImageWithFallback';

/* -------------------------------------------------------------------------- */
/*                                Hero Section                                */
/* -------------------------------------------------------------------------- */

interface HeroSectionProps {
  lang: Lang;
  onOpenRequest: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ lang, onOpenRequest }) => {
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
                href="#request"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenRequest();
                }}
                className="tayar-btn-primary inline-flex h-12 items-center justify-center gap-2 px-6 text-sm font-semibold whitespace-nowrap shrink-0"
              >
                <span>{copy.primaryCta}</span>
                <ArrowIcon className="h-4 w-4" />
              </a>
              <a
                href="#services"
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
  onOpenCategoryProjects: (category: Exclude<ProjectCategory, 'all'>) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  lang,
  onOpenCategoryProjects,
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
                      onClick={() => onOpenCategoryProjects(service.id)}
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
/*                                About Section                               */
/* -------------------------------------------------------------------------- */

interface AboutSectionProps {
  lang: Lang;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ lang }) => {
  const copy = UI_COPY[lang].about;

  return (
    <section id="about" className="tayar-section relative">
      <div className="tayar-container">
        <div className="tayar-card flex flex-col justify-between p-6 sm:p-8 lg:p-10">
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
              className="mt-4 max-w-[70ch] text-sm sm:text-base leading-relaxed"
              style={{ color: 'var(--tayar-text-muted)' }}
            >
              {copy.p1}
            </p>
            <p
              className="mt-3 max-w-[70ch] text-sm sm:text-base leading-relaxed"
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
            className="mt-8 grid grid-cols-1 gap-6 border-t pt-6 sm:grid-cols-2 lg:grid-cols-12 lg:items-end"
            style={{ borderColor: 'var(--tayar-border)' }}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:col-span-2 lg:col-span-7">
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

            <div className="sm:col-span-2 lg:col-span-5 lg:text-end">
              <div className="text-xs font-medium" style={{ color: 'var(--tayar-text-muted)' }}>
                {copy.certTitle}
              </div>
              <div
                className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-roboto lg:justify-end"
                style={{ color: 'var(--tayar-text)' }}
              >
                {copy.certList.map((cert, i) => (
                  <React.Fragment key={cert}>
                    <span>{cert}</span>
                    {i < copy.certList.length - 1 && (
                      <span style={{ color: 'var(--tayar-border-strong)' }} aria-hidden="true">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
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
      href: 'https://www.facebook.com/share/1EcwLN9RKe/',
      brandColor: '#1877F2',
      icon: SocialIcons.facebook,
      data: copy.social.facebook,
    },
    {
      key: 'instagram' as const,
      href: 'https://www.instagram.com/tay_ar11?utm_source=qr&cnvx=bHlub2NtZ3M4eTFh',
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
                  className={`group flex flex-col justify-between border p-5 transition-colors hover:border-[var(--tayar-accent)] ${
                    key === 'whatsapp' ? 'sm:col-span-2' : ''
                  }`}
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
              <img
                src="/assets/tayar-logo.png"
                alt={copy.brand}
                className="h-10 w-10 shrink-0 object-contain select-none"
                draggable={false}
              />
              <span>{lang === 'ar' ? 'تيار' : 'tayar'}</span>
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
