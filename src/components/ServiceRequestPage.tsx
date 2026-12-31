import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  Check,
  Clock,
  ExternalLink,
  Factory,
  Home,
  Loader2,
  Lock,
  MapPin,
  Navigation,
  Sun,
  Trash2,
  Wrench,
} from 'lucide-react';
import { UI_COPY } from '../data/content';
import { Lang } from '../data/themes';

export type RequestServiceId = 'residential' | 'industrial' | 'solar' | 'maintenance';
export type RequestTimingId = 'asap' | 'today' | 'tomorrow' | 'this_week' | 'custom';
export type RequestTimeSlotId = 'morning' | 'afternoon' | 'evening';

export interface ServiceRequestPrefill {
  service?: RequestServiceId;
  description?: string;
}

interface GpsCoords {
  lat: number;
  lng: number;
  accuracy?: number;
}

interface ServiceRequestPageProps {
  lang: Lang;
  prefill?: ServiceRequestPrefill | null;
  onBackHome: () => void;
}

const WhatsAppGlyph: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.84 9.84 0 0 0 12.04 2Zm5.82 14.12c-.25.69-1.45 1.32-2.01 1.41-.51.08-1.17.11-1.88-.12a17.2 17.2 0 0 1-1.71-.63c-3.01-1.3-4.97-4.33-5.12-4.53-.15-.2-1.22-1.62-1.22-3.09s.77-2.2 1.04-2.5c.27-.3.6-.37.8-.37h.57c.18 0 .43-.07.67.51.25.6.84 2.05.91 2.2.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.6.17.3.77 1.27 1.66 2.06 1.14 1.02 2.1 1.33 2.4 1.48.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.35.07.12.07.72-.18 1.41Z" />
  </svg>
);

const SERVICE_ICONS: Record<RequestServiceId, React.ReactNode> = {
  residential: <Home className="h-4 w-4 shrink-0" />,
  industrial: <Factory className="h-4 w-4 shrink-0" />,
  solar: <Sun className="h-4 w-4 shrink-0" />,
  maintenance: <Wrench className="h-4 w-4 shrink-0" />,
};

export const ServiceRequestPage: React.FC<ServiceRequestPageProps> = ({
  lang,
  prefill,
  onBackHome,
}) => {
  const isAr = lang === 'ar';
  const copy = UI_COPY[lang].serviceRequest;
  const phoneDigits = UI_COPY[lang].contact.phoneValue.replace(/[^\d]/g, '');
  const BackArrow = isAr ? ArrowRight : ArrowLeft;

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [service, setService] = useState<RequestServiceId>(prefill?.service ?? 'residential');
  const [description, setDescription] = useState(prefill?.description ?? '');
  const [timing, setTiming] = useState<RequestTimingId>('asap');
  const [customDate, setCustomDate] = useState('');
  const [timeSlot, setTimeSlot] = useState<RequestTimeSlotId>('morning');

  const [cityKey, setCityKey] = useState<'aleppo' | 'aleppo_countryside' | 'other'>('aleppo');
  const [customCity, setCustomCity] = useState('');
  const [district, setDistrict] = useState('');
  const [name, setName] = useState('');
  const [note, setNote] = useState('');
  const [manualMapUrl, setManualMapUrl] = useState('');
  const [gps, setGps] = useState<GpsCoords | null>(null);
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [copied, setCopied] = useState(false);

  const cityDisplay = useMemo(() => {
    if (cityKey === 'other') return customCity.trim();
    return copy.cities[cityKey];
  }, [cityKey, customCity, copy.cities]);

  const timingDisplay = useMemo(() => {
    if (timing !== 'custom') return copy.timings[timing];
    const parts = [customDate || copy.timings.custom, copy.timeSlots[timeSlot]];
    return parts.filter(Boolean).join(' · ');
  }, [timing, customDate, timeSlot, copy.timings, copy.timeSlots]);

  const gpsLink = useMemo(() => {
    if (gps) {
      return `https://maps.google.com/?q=${gps.lat.toFixed(6)},${gps.lng.toFixed(6)}`;
    }
    const trimmed = manualMapUrl.trim();
    return trimmed ? trimmed : '';
  }, [gps, manualMapUrl]);

  const locationDisplay = useMemo(() => {
    return [cityDisplay, district.trim()].filter(Boolean).join(isAr ? '، ' : ', ');
  }, [cityDisplay, district, isAr]);

  const whatsappMessage = useMemo(() => {
    const lines: string[] = [];
    if (isAr) {
      lines.push('*طلب خدمة جديد — تيار*');
      lines.push('──────────────');
      lines.push(`• *الخدمة:* ${copy.services[service]}`);
      lines.push(`• *الوصف:* ${description.trim()}`);
      lines.push(`• *الموعد المفضّل:* ${timingDisplay}`);
      lines.push(`• *الموقع:* ${locationDisplay}`);
      if (gps) {
        lines.push(
          `• *إحداثيات GPS:* ${gps.lat.toFixed(6)}, ${gps.lng.toFixed(6)}`
        );
      }
      if (gpsLink) {
        lines.push(`• *رابط الخريطة:* ${gpsLink}`);
      }
      lines.push(`• *الاسم:* ${name.trim()}`);
      if (note.trim()) {
        lines.push(`• *ملاحظة:* ${note.trim()}`);
      }
      lines.push('──────────────');
      lines.push('تم تجهيز الطلب عبر موقع تيار');
    } else {
      lines.push('*New Service Request — tayar*');
      lines.push('──────────────');
      lines.push(`• *Service:* ${copy.services[service]}`);
      lines.push(`• *Details:* ${description.trim()}`);
      lines.push(`• *Preferred Timing:* ${timingDisplay}`);
      lines.push(`• *Location:* ${locationDisplay}`);
      if (gps) {
        lines.push(
          `• *GPS Coords:* ${gps.lat.toFixed(6)}, ${gps.lng.toFixed(6)}`
        );
      }
      if (gpsLink) {
        lines.push(`• *Map Link:* ${gpsLink}`);
      }
      lines.push(`• *Name:* ${name.trim()}`);
      if (note.trim()) {
        lines.push(`• *Note:* ${note.trim()}`);
      }
      lines.push('──────────────');
      lines.push('Prepared via tayar website');
    }
    return lines.join('\n');
  }, [
    isAr,
    copy.services,
    service,
    description,
    timingDisplay,
    locationDisplay,
    gps,
    gpsLink,
    name,
    note,
  ]);

  const whatsappUrl = `https://wa.me/${phoneDigits}?text=${encodeURIComponent(whatsappMessage)}`;

  const handleLocateGps = () => {
    setGpsError('');
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      setGpsError(copy.gpsUnsupported);
      return;
    }
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setGps({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
          accuracy: Math.round(position.coords.accuracy),
        });
        setManualMapUrl('');
        setGpsLoading(false);
      },
      (err) => {
        setGpsLoading(false);
        if (err.code === err.PERMISSION_DENIED) {
          setGpsError(copy.gpsDenied);
        } else {
          setGpsError(copy.gpsError);
        }
      },
      {
        enableHighAccuracy: true,
        timeout: 12000,
        maximumAge: 30000,
      }
    );
  };

  const handlePickPreset = (preset: {
    service: RequestServiceId;
    text: string;
  }) => {
    setService(preset.service);
    setDescription(preset.text);
    setErrorMsg('');
  };

  const handleNextStep1 = () => {
    if (description.trim().length < 5) {
      setErrorMsg(copy.validation.description);
      return;
    }
    setErrorMsg('');
    setStep(2);
  };

  const handleNextStep2 = () => {
    if (timing === 'custom' && !customDate) {
      setErrorMsg(copy.validation.date);
      return;
    }
    setErrorMsg('');
    setStep(3);
  };

  const handleNextStep3 = () => {
    if (cityKey === 'other' && !customCity.trim()) {
      setErrorMsg(copy.validation.city);
      return;
    }
    if (!district.trim()) {
      setErrorMsg(copy.validation.district);
      return;
    }
    if (!name.trim()) {
      setErrorMsg(copy.validation.name);
      return;
    }
    setErrorMsg('');
    setStep(4);
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard restrictions
    }
  };

  const serviceKeys: RequestServiceId[] = ['residential', 'industrial', 'solar', 'maintenance'];
  const timingKeys: RequestTimingId[] = ['asap', 'today', 'tomorrow', 'this_week', 'custom'];
  const slotKeys: RequestTimeSlotId[] = ['morning', 'afternoon', 'evening'];
  const cityKeys: Array<'aleppo' | 'aleppo_countryside' | 'other'> = [
    'aleppo',
    'aleppo_countryside',
    'other',
  ];

  return (
    <section className="relative min-h-[calc(100vh-4rem)] pt-24 pb-16 sm:pt-28 sm:pb-20">
      <div className="tayar-container max-w-2xl">
        {/* Top back link */}
        <button
          type="button"
          onClick={onBackHome}
          className="mb-5 inline-flex items-center gap-2 text-xs sm:text-sm font-medium transition-opacity hover:opacity-80"
          style={{ color: 'var(--tayar-text-muted)' }}
        >
          <BackArrow className="h-4 w-4" style={{ color: 'var(--tayar-accent)' }} />
          <span>{copy.backHome}</span>
        </button>

        {/* Main Card Container */}
        <div
          className="tayar-card overflow-hidden p-5 sm:p-8 shadow-2xl"
          style={{
            backgroundColor: 'var(--tayar-surface-solid)',
            borderColor: 'var(--tayar-border-strong)',
          }}
        >
          {/* Card Header + 4-Segment Progress Bar */}
          <div className="flex items-start justify-between gap-4">
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight" style={{ color: 'var(--tayar-text)' }}>
                {copy.pageTitle}
              </h1>
              <p className="mt-1 text-xs sm:text-sm" style={{ color: 'var(--tayar-text-muted)' }}>
                {copy.stepCounter.replace('{current}', String(step)).replace('{total}', '4')}
              </p>
            </div>
            <img
              src="/assets/tayar-logo.png"
              alt={isAr ? 'تيار' : 'tayar'}
              className="h-10 w-10 shrink-0 object-contain select-none"
              draggable={false}
            />
          </div>

          <div className="mt-4 grid grid-cols-4 gap-2" aria-hidden="true">
            {[1, 2, 3, 4].map((seg) => (
              <div
                key={seg}
                className="h-1.5 rounded-full transition-colors duration-300"
                style={{
                  backgroundColor:
                    seg <= step ? 'var(--tayar-accent)' : 'var(--tayar-border-strong)',
                }}
              />
            ))}
          </div>

          {/* Step Heading */}
          <div className="mt-6">
            <h2 className="text-lg sm:text-xl font-bold" style={{ color: 'var(--tayar-text)' }}>
              {step === 1
                ? copy.stepTitles.s1
                : step === 2
                ? copy.stepTitles.s2
                : step === 3
                ? copy.stepTitles.s3
                : copy.stepTitles.s4}
            </h2>
          </div>

          {/* Inline Error Alert */}
          {errorMsg && (
            <div
              role="alert"
              className="mt-4 border px-3.5 py-2.5 text-xs sm:text-sm font-medium"
              style={{
                borderRadius: 'var(--tayar-radius-btn)',
                borderColor: '#ef4444',
                backgroundColor: 'rgba(239, 68, 68, 0.12)',
                color: '#ef4444',
              }}
            >
              {errorMsg}
            </div>
          )}

          {/* -------------------- Step 1: Service & Description -------------------- */}
          {step === 1 && (
            <div className="mt-5 space-y-5">
              {/* Service Category Selector */}
              <div>
                <label className="mb-2 block text-xs font-semibold" style={{ color: 'var(--tayar-text-muted)' }}>
                  {copy.serviceLabel}
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {serviceKeys.map((key) => {
                    const active = service === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => setService(key)}
                        className="flex items-center gap-2 border px-3 py-2.5 text-xs sm:text-sm font-medium transition-colors text-start"
                        style={{
                          borderRadius: 'var(--tayar-radius-btn)',
                          borderColor: active ? 'var(--tayar-accent)' : 'var(--tayar-border)',
                          backgroundColor: active ? 'var(--tayar-accent-soft)' : 'var(--tayar-bg)',
                          color: active ? 'var(--tayar-accent)' : 'var(--tayar-text)',
                        }}
                      >
                        {SERVICE_ICONS[key]}
                        <span className="truncate">{copy.services[key]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Description Textarea */}
              <div>
                <label
                  htmlFor="tayar-req-desc"
                  className="mb-2 block text-xs font-semibold"
                  style={{ color: 'var(--tayar-text-muted)' }}
                >
                  {copy.descriptionLabel}
                </label>
                <textarea
                  id="tayar-req-desc"
                  rows={4}
                  value={description}
                  onChange={(e) => {
                    setDescription(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder={copy.descriptionPlaceholder}
                  className="w-full resize-y border px-3.5 py-3 text-sm leading-relaxed outline-none transition-colors focus:border-[var(--tayar-accent)]"
                  style={{
                    borderRadius: 'var(--tayar-radius-btn)',
                    backgroundColor: 'var(--tayar-bg)',
                    borderColor: 'var(--tayar-border-strong)',
                    color: 'var(--tayar-text)',
                  }}
                />
              </div>

              {/* Quick Suggestions */}
              <div>
                <div className="flex flex-wrap gap-2">
                  {copy.presets.map((preset) => {
                    const isSelected = description.trim() === preset.text;
                    return (
                      <button
                        key={preset.label}
                        type="button"
                        onClick={() => handlePickPreset(preset)}
                        className="border px-3.5 py-1.5 text-xs font-medium transition-colors"
                        style={{
                          borderRadius: '9999px',
                          borderColor: isSelected
                            ? 'var(--tayar-accent)'
                            : 'var(--tayar-border-strong)',
                          backgroundColor: isSelected
                            ? 'var(--tayar-accent-soft)'
                            : 'var(--tayar-bg)',
                          color: isSelected ? 'var(--tayar-accent)' : 'var(--tayar-text)',
                        }}
                      >
                        {preset.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={handleNextStep1}
                className="tayar-btn-primary mt-2 inline-flex h-12 w-full items-center justify-center text-sm font-bold"
              >
                {copy.continueBtn}
              </button>
            </div>
          )}

          {/* -------------------- Step 2: Preferred Timing -------------------- */}
          {step === 2 && (
            <div className="mt-5 space-y-5">
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {timingKeys.map((key) => {
                  const active = timing === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => {
                        setTiming(key);
                        if (errorMsg) setErrorMsg('');
                      }}
                      className={`flex items-center justify-between gap-3 border px-4 py-3.5 text-sm font-medium transition-colors text-start ${
                        key === 'custom' ? 'sm:col-span-2' : ''
                      }`}
                      style={{
                        borderRadius: 'var(--tayar-radius-btn)',
                        borderColor: active ? 'var(--tayar-accent)' : 'var(--tayar-border)',
                        backgroundColor: active ? 'var(--tayar-accent-soft)' : 'var(--tayar-bg)',
                        color: active ? 'var(--tayar-accent)' : 'var(--tayar-text)',
                      }}
                    >
                      <span className="inline-flex items-center gap-2.5">
                        {key === 'custom' ? (
                          <Calendar className="h-4 w-4 shrink-0" />
                        ) : (
                          <Clock className="h-4 w-4 shrink-0" />
                        )}
                        <span>{copy.timings[key]}</span>
                      </span>
                      {active && <Check className="h-4 w-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {timing === 'custom' && (
                <div
                  className="space-y-4 border p-4"
                  style={{
                    borderRadius: 'var(--tayar-radius-btn)',
                    borderColor: 'var(--tayar-border)',
                    backgroundColor: 'var(--tayar-bg)',
                  }}
                >
                  <div>
                    <label
                      htmlFor="tayar-req-date"
                      className="mb-1.5 block text-xs font-semibold"
                      style={{ color: 'var(--tayar-text-muted)' }}
                    >
                      {copy.customDateLabel}
                    </label>
                    <input
                      id="tayar-req-date"
                      type="date"
                      value={customDate}
                      onChange={(e) => {
                        setCustomDate(e.target.value);
                        if (errorMsg) setErrorMsg('');
                      }}
                      className="h-11 w-full border px-3 text-sm font-roboto outline-none focus:border-[var(--tayar-accent)]"
                      style={{
                        borderRadius: 'var(--tayar-radius-btn)',
                        borderColor: 'var(--tayar-border-strong)',
                        backgroundColor: 'var(--tayar-surface-solid)',
                        color: 'var(--tayar-text)',
                      }}
                    />
                  </div>
                  <div>
                    <span className="mb-1.5 block text-xs font-semibold" style={{ color: 'var(--tayar-text-muted)' }}>
                      {copy.timeSlotLabel}
                    </span>
                    <div className="grid grid-cols-3 gap-2">
                      {slotKeys.map((slot) => {
                        const active = timeSlot === slot;
                        return (
                          <button
                            key={slot}
                            type="button"
                            onClick={() => setTimeSlot(slot)}
                            className="h-10 border text-xs font-medium transition-colors"
                            style={{
                              borderRadius: 'var(--tayar-radius-btn)',
                              borderColor: active ? 'var(--tayar-accent)' : 'var(--tayar-border)',
                              backgroundColor: active
                                ? 'var(--tayar-accent-soft)'
                                : 'var(--tayar-surface-solid)',
                              color: active ? 'var(--tayar-accent)' : 'var(--tayar-text)',
                            }}
                          >
                            {copy.timeSlots[slot]}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}

              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg('');
                    setStep(1);
                  }}
                  className="tayar-btn-secondary inline-flex h-12 items-center justify-center px-6 text-sm font-semibold shrink-0"
                >
                  {copy.backBtn}
                </button>
                <button
                  type="button"
                  onClick={handleNextStep2}
                  className="tayar-btn-primary inline-flex h-12 flex-1 items-center justify-center text-sm font-bold"
                >
                  {copy.continueBtn}
                </button>
              </div>
            </div>
          )}

          {/* -------------------- Step 3: Location, GPS & Contact -------------------- */}
          {step === 3 && (
            <div className="mt-5 space-y-5">
              {/* City Selector */}
              <div>
                <label className="mb-2 block text-xs font-semibold" style={{ color: 'var(--tayar-text-muted)' }}>
                  {copy.cityLabel}
                </label>
                <div className="flex flex-wrap gap-2">
                  {cityKeys.map((key) => {
                    const active = cityKey === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          setCityKey(key);
                          if (errorMsg) setErrorMsg('');
                        }}
                        className="border px-4 py-2 text-xs sm:text-sm font-medium transition-colors"
                        style={{
                          borderRadius: '9999px',
                          borderColor: active
                            ? 'var(--tayar-accent)'
                            : 'var(--tayar-border-strong)',
                          backgroundColor: active ? 'var(--tayar-accent-soft)' : 'var(--tayar-bg)',
                          color: active ? 'var(--tayar-accent)' : 'var(--tayar-text)',
                        }}
                      >
                        {copy.cities[key]}
                      </button>
                    );
                  })}
                </div>
                {cityKey === 'other' && (
                  <input
                    type="text"
                    value={customCity}
                    onChange={(e) => {
                      setCustomCity(e.target.value);
                      if (errorMsg) setErrorMsg('');
                    }}
                    placeholder={copy.customCityPlaceholder}
                    className="mt-2.5 h-11 w-full border px-3.5 text-sm outline-none focus:border-[var(--tayar-accent)]"
                    style={{
                      borderRadius: 'var(--tayar-radius-btn)',
                      borderColor: 'var(--tayar-border-strong)',
                      backgroundColor: 'var(--tayar-bg)',
                      color: 'var(--tayar-text)',
                    }}
                  />
                )}
              </div>

              {/* District / Neighborhood */}
              <div>
                <label
                  htmlFor="tayar-req-district"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: 'var(--tayar-text-muted)' }}
                >
                  {copy.districtLabel}
                </label>
                <input
                  id="tayar-req-district"
                  type="text"
                  value={district}
                  onChange={(e) => {
                    setDistrict(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder={copy.districtPlaceholder}
                  className="h-11 w-full border px-3.5 text-sm outline-none focus:border-[var(--tayar-accent)]"
                  style={{
                    borderRadius: 'var(--tayar-radius-btn)',
                    borderColor: 'var(--tayar-border-strong)',
                    backgroundColor: 'var(--tayar-bg)',
                    color: 'var(--tayar-text)',
                  }}
                />
              </div>

              {/* GPS Location Field */}
              <div
                className="space-y-3 border p-4"
                style={{
                  borderRadius: 'var(--tayar-radius-btn)',
                  borderColor: gps ? 'var(--tayar-accent)' : 'var(--tayar-border)',
                  backgroundColor: 'var(--tayar-bg)',
                }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 text-xs font-semibold" style={{ color: 'var(--tayar-text)' }}>
                    <MapPin className="h-4 w-4" style={{ color: 'var(--tayar-accent)' }} />
                    <span>{copy.gpsLabel}</span>
                    <span className="font-normal" style={{ color: 'var(--tayar-text-muted)' }}>
                      ({copy.optionalTag})
                    </span>
                  </div>

                  {gps && (
                    <button
                      type="button"
                      onClick={() => setGps(null)}
                      className="inline-flex items-center gap-1 text-xs font-medium hover:opacity-80"
                      style={{ color: '#ef4444' }}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      <span>{copy.gpsClear}</span>
                    </button>
                  )}
                </div>

                {gps ? (
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-0.5">
                    <div className="space-y-0.5">
                      <div
                        dir="ltr"
                        className="font-roboto tabular-nums text-xs sm:text-sm font-semibold"
                        style={{ color: 'var(--tayar-accent)' }}
                      >
                        {gps.lat.toFixed(6)}, {gps.lng.toFixed(6)}
                      </div>
                      {gps.accuracy !== undefined && (
                        <div className="text-[11px]" style={{ color: 'var(--tayar-text-muted)' }}>
                          {copy.gpsAccuracy.replace('{m}', String(gps.accuracy))}
                        </div>
                      )}
                    </div>
                    <a
                      href={gpsLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="tayar-btn-secondary inline-flex h-8 items-center gap-1.5 px-3 text-xs font-medium whitespace-nowrap shrink-0"
                    >
                      <span>{copy.gpsOpenMap}</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    <button
                      type="button"
                      onClick={handleLocateGps}
                      disabled={gpsLoading}
                      className="tayar-btn-secondary inline-flex h-10 w-full items-center justify-center gap-2 px-4 text-xs sm:text-sm font-semibold disabled:opacity-65"
                      style={{
                        borderColor: 'var(--tayar-accent)',
                        color: 'var(--tayar-accent)',
                      }}
                    >
                      {gpsLoading ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Navigation className="h-4 w-4" />
                      )}
                      <span>{gpsLoading ? copy.gpsLocating : copy.gpsButton}</span>
                    </button>

                    {gpsError && (
                      <p className="text-xs leading-relaxed" style={{ color: '#ef4444' }}>
                        {gpsError}
                      </p>
                    )}

                    <input
                      type="url"
                      dir="ltr"
                      value={manualMapUrl}
                      onChange={(e) => setManualMapUrl(e.target.value)}
                      placeholder={copy.gpsManualPlaceholder}
                      className="h-10 w-full border px-3 text-xs font-roboto outline-none focus:border-[var(--tayar-accent)]"
                      style={{
                        borderRadius: 'var(--tayar-radius-btn)',
                        borderColor: 'var(--tayar-border)',
                        backgroundColor: 'var(--tayar-surface-solid)',
                        color: 'var(--tayar-text)',
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Customer Name */}
              <div>
                <label
                  htmlFor="tayar-req-name"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: 'var(--tayar-text-muted)' }}
                >
                  {copy.nameLabel}
                </label>
                <input
                  id="tayar-req-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errorMsg) setErrorMsg('');
                  }}
                  placeholder={copy.namePlaceholder}
                  className="h-11 w-full border px-3.5 text-sm outline-none focus:border-[var(--tayar-accent)]"
                  style={{
                    borderRadius: 'var(--tayar-radius-btn)',
                    borderColor: 'var(--tayar-border-strong)',
                    backgroundColor: 'var(--tayar-bg)',
                    color: 'var(--tayar-text)',
                  }}
                />
              </div>

              {/* Optional Note */}
              <div>
                <label
                  htmlFor="tayar-req-note"
                  className="mb-1.5 block text-xs font-semibold"
                  style={{ color: 'var(--tayar-text-muted)' }}
                >
                  {copy.noteLabel}{' '}
                  <span className="font-normal">({copy.optionalTag})</span>
                </label>
                <input
                  id="tayar-req-note"
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={copy.notePlaceholder}
                  className="h-11 w-full border px-3.5 text-sm outline-none focus:border-[var(--tayar-accent)]"
                  style={{
                    borderRadius: 'var(--tayar-radius-btn)',
                    borderColor: 'var(--tayar-border-strong)',
                    backgroundColor: 'var(--tayar-bg)',
                    color: 'var(--tayar-text)',
                  }}
                />
              </div>

              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setErrorMsg('');
                    setStep(2);
                  }}
                  className="tayar-btn-secondary inline-flex h-12 items-center justify-center px-6 text-sm font-semibold shrink-0"
                >
                  {copy.backBtn}
                </button>
                <button
                  type="button"
                  onClick={handleNextStep3}
                  className="tayar-btn-primary inline-flex h-12 flex-1 items-center justify-center text-sm font-bold"
                >
                  {copy.reviewBtn}
                </button>
              </div>
            </div>
          )}

          {/* -------------------- Step 4: Review & Send via WhatsApp -------------------- */}
          {step === 4 && (
            <div className="mt-5 space-y-5">
              {/* Summary Table */}
              <div
                className="divide-y overflow-hidden border"
                style={{
                  borderRadius: 'var(--tayar-radius-btn)',
                  borderColor: 'var(--tayar-border-strong)',
                  backgroundColor: 'var(--tayar-bg)',
                }}
              >
                <div className="grid grid-cols-12 gap-3 px-4 py-3.5 text-sm">
                  <span className="col-span-4 font-medium" style={{ color: 'var(--tayar-text-muted)' }}>
                    {copy.summary.service}
                  </span>
                  <span className="col-span-8 font-bold">{copy.services[service]}</span>
                </div>

                <div className="grid grid-cols-12 gap-3 px-4 py-3.5 text-sm">
                  <span className="col-span-4 font-medium" style={{ color: 'var(--tayar-text-muted)' }}>
                    {copy.summary.description}
                  </span>
                  <span className="col-span-8 whitespace-pre-wrap leading-relaxed font-medium">
                    {description.trim()}
                  </span>
                </div>

                <div className="grid grid-cols-12 gap-3 px-4 py-3.5 text-sm">
                  <span className="col-span-4 font-medium" style={{ color: 'var(--tayar-text-muted)' }}>
                    {copy.summary.timing}
                  </span>
                  <span className="col-span-8 font-bold">{timingDisplay}</span>
                </div>

                <div className="grid grid-cols-12 gap-3 px-4 py-3.5 text-sm">
                  <span className="col-span-4 font-medium" style={{ color: 'var(--tayar-text-muted)' }}>
                    {copy.summary.location}
                  </span>
                  <span className="col-span-8 font-bold">{locationDisplay}</span>
                </div>

                {gpsLink && (
                  <div className="grid grid-cols-12 gap-3 px-4 py-3.5 text-sm">
                    <span className="col-span-4 font-medium" style={{ color: 'var(--tayar-text-muted)' }}>
                      {copy.summary.gps}
                    </span>
                    <span className="col-span-8 flex flex-col gap-1">
                      {gps && (
                        <span dir="ltr" className="font-roboto tabular-nums text-xs font-semibold w-fit">
                          {gps.lat.toFixed(6)}, {gps.lng.toFixed(6)}
                        </span>
                      )}
                      <a
                        href={gpsLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-fit items-center gap-1 text-xs font-semibold underline"
                        style={{ color: 'var(--tayar-accent)' }}
                      >
                        <span>{copy.gpsOpenMap}</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </span>
                  </div>
                )}

                <div className="grid grid-cols-12 gap-3 px-4 py-3.5 text-sm">
                  <span className="col-span-4 font-medium" style={{ color: 'var(--tayar-text-muted)' }}>
                    {copy.summary.name}
                  </span>
                  <span className="col-span-8 font-bold">{name.trim()}</span>
                </div>

                {note.trim() && (
                  <div className="grid grid-cols-12 gap-3 px-4 py-3.5 text-sm">
                    <span className="col-span-4 font-medium" style={{ color: 'var(--tayar-text-muted)' }}>
                      {copy.summary.note}
                    </span>
                    <span className="col-span-8 font-medium">{note.trim()}</span>
                  </div>
                )}
              </div>

              {/* Privacy Reassurance Box */}
              <div
                className="flex items-start gap-3 border p-4 text-xs sm:text-sm leading-relaxed"
                style={{
                  borderRadius: 'var(--tayar-radius-btn)',
                  borderColor: 'var(--tayar-border)',
                  backgroundColor: 'var(--tayar-accent-soft)',
                  color: 'var(--tayar-text)',
                }}
              >
                <Lock
                  className="mt-0.5 h-4 w-4 shrink-0"
                  style={{ color: 'var(--tayar-accent)' }}
                />
                <span>{copy.privacyNote}</span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center pt-1">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="tayar-btn-secondary inline-flex h-12 min-h-[48px] w-full sm:w-auto items-center justify-center px-6 text-sm font-semibold shrink-0"
                >
                  {copy.editBtn}
                </button>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tayar-btn-primary inline-flex h-12 min-h-[48px] w-full sm:w-auto sm:flex-1 items-center justify-center gap-2.5 px-6 text-sm font-bold whitespace-nowrap"
                  style={{
                    backgroundColor: '#16a34a',
                    color: '#ffffff',
                  }}
                >
                  <WhatsAppGlyph className="h-5 w-5 shrink-0" />
                  <span>{copy.sendWhatsappBtn}</span>
                </a>
              </div>

              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={handleCopyMessage}
                  className="text-xs font-medium underline transition-opacity hover:opacity-80"
                  style={{ color: 'var(--tayar-text-muted)' }}
                >
                  {copied ? copy.copiedBtn : copy.copyBtn}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
