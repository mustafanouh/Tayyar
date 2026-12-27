import React, { useState } from 'react';
import { Zap } from 'lucide-react';

interface ImageWithFallbackProps {
  src?: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export const ImageWithFallback: React.FC<ImageWithFallbackProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
}) => {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-3 p-6 text-center ${className}`}
        style={{
          background:
            'radial-gradient(circle at 25% 20%, var(--tayar-accent-soft), transparent 60%), var(--tayar-surface-elevated)',
        }}
        role="img"
        aria-label={alt}
      >
        <div
          className="flex h-12 w-12 items-center justify-center border"
          style={{
            borderRadius: 'var(--tayar-radius-btn)',
            borderColor: 'var(--tayar-border-strong)',
            color: 'var(--tayar-accent)',
          }}
        >
          <Zap className="h-5 w-5" />
        </div>
        {fallbackLabel && (
          <span
            className="text-xs font-medium"
            style={{ color: 'var(--tayar-text-muted)' }}
          >
            {fallbackLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      loading="lazy"
    />
  );
};
