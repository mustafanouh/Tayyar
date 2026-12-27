import React from 'react';
import { UI_COPY } from '../data/content';
import { Lang } from '../data/themes';

interface SchematicCardProps {
  lang: Lang;
  className?: string;
}

export const SchematicCard: React.FC<SchematicCardProps> = ({ lang, className = '' }) => {
  const badge = UI_COPY[lang].projects.schematicBadge;

  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden p-6 ${className}`}
      style={{
        background:
          'linear-gradient(135deg, var(--tayar-surface-elevated) 0%, var(--tayar-surface-solid) 100%)',
      }}
    >
      <div className="flex items-center justify-between text-xs font-medium" style={{ color: 'var(--tayar-text-muted)' }}>
        <span>{badge}</span>
        <span className="font-roboto tabular-nums">16U · 3P · 400V</span>
      </div>

      {/* Crisp single-line distribution diagram SVG */}
      <svg
        viewBox="0 0 420 190"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="my-4 w-full flex-1"
        aria-hidden="true"
      >
        {/* Subtle technical grid */}
        <g stroke="currentColor" strokeOpacity="0.1" strokeWidth="1">
          {[35, 70, 105, 140, 175, 210, 245, 280, 315, 350, 385].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="190" />
          ))}
          {[32, 64, 96, 128, 160].map((y) => (
            <line key={y} x1="0" y1={y} x2="420" y2={y} />
          ))}
        </g>

        {/* Main utility incoming bus */}
        <line x1="210" y1="14" x2="210" y2="54" stroke="var(--tayar-accent)" strokeWidth="2.5" />
        <rect
          x="184"
          y="22"
          width="52"
          height="20"
          rx="3"
          fill="var(--tayar-surface-solid)"
          stroke="var(--tayar-accent)"
          strokeWidth="1.5"
        />
        <text
          x="210"
          y="36"
          textAnchor="middle"
          fill="var(--tayar-text)"
          fontSize="9"
          fontFamily="Roboto, sans-serif"
          fontWeight="600"
        >
          MDB
        </text>

        {/* Horizontal busbar */}
        <line x1="46" y1="54" x2="374" y2="54" stroke="var(--tayar-text)" strokeWidth="3" />

        {/* 4 distribution feeders with breakers and unit blocks */}
        {[72, 164, 256, 348].map((x, idx) => (
          <g key={x}>
            <line x1={x} y1="54" x2={x} y2="112" stroke="var(--tayar-text-muted)" strokeWidth="1.5" />
            <circle
              cx={x}
              cy="82"
              r="7"
              fill="var(--tayar-surface-solid)"
              stroke="var(--tayar-accent)"
              strokeWidth="1.5"
            />
            <rect
              x={x - 28}
              y="112"
              width="56"
              height="44"
              rx="4"
              fill="var(--tayar-surface-solid)"
              stroke="var(--tayar-border-strong)"
              strokeWidth="1.25"
            />
            <text
              x={x}
              y="131"
              textAnchor="middle"
              fill="var(--tayar-text)"
              fontSize="10"
              fontFamily="Roboto, sans-serif"
              fontWeight="600"
            >
              {`B${idx + 1}`}
            </text>
            <text
              x={x}
              y="146"
              textAnchor="middle"
              fill="var(--tayar-text-muted)"
              fontSize="8.5"
              fontFamily="Roboto, sans-serif"
            >
              4 Units
            </text>
          </g>
        ))}

        {/* Solar lighting auxiliary line */}
        <line
          x1="46"
          y1="176"
          x2="374"
          y2="176"
          stroke="var(--tayar-secondary)"
          strokeWidth="1.5"
          strokeDasharray="5 4"
        />
      </svg>

      <div className="flex items-center justify-between text-xs font-roboto tabular-nums" style={{ color: 'var(--tayar-text-muted)' }}>
        <span>R_earth &lt; 1.5 Ω</span>
        <span>IEC 60364</span>
      </div>
    </div>
  );
};
