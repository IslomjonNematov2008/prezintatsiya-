import React, { useId } from 'react';
import { PatternKind, SlideTheme } from '../data/presentationData';

interface OrnamentalBackdropProps {
  pattern: PatternKind;
  theme: SlideTheme;
}

export const OrnamentalBackdrop: React.FC<OrnamentalBackdropProps> = ({ pattern, theme }) => {
  const uid = useId().replace(/:/g, '');
  const patternId = `ornament-${pattern}-${uid}`;

  const renderPatternTile = () => {
    switch (pattern) {
      case 'girih':
        // Classic Uzbek 8-pointed Girih star tessellation
        return (
          <pattern id={patternId} width="120" height="120" patternUnits="userSpaceOnUse">
            <path
              d="M60 8 L74 34 L102 22 L88 48 L112 60 L88 72 L102 98 L74 86 L60 112 L46 86 L18 98 L32 72 L8 60 L32 48 L18 22 L46 34 Z"
              fill="none"
              stroke={theme.patternStroke}
              strokeWidth="1.2"
            />
            <circle cx="60" cy="60" r="16" fill="none" stroke={theme.patternStroke} strokeWidth="1" />
            <path
              d="M0 0 L24 24 M120 0 L96 24 M0 120 L24 96 M120 120 L96 96"
              stroke={theme.patternStroke}
              strokeWidth="0.9"
            />
            <rect
              x="44"
              y="44"
              width="32"
              height="32"
              transform="rotate(45 60 60)"
              fill="none"
              stroke={theme.patternStroke}
              strokeWidth="0.8"
            />
          </pattern>
        );

      case 'rosette':
        // Octagonal rosette + concentric arcs
        return (
          <pattern id={patternId} width="140" height="140" patternUnits="userSpaceOnUse">
            <circle cx="70" cy="70" r="46" fill="none" stroke={theme.patternStroke} strokeWidth="1.1" />
            <circle cx="70" cy="70" r="24" fill="none" stroke={theme.patternStroke} strokeWidth="1" />
            <path
              d="M70 10 L82 58 L130 70 L82 82 L70 130 L58 82 L10 70 L58 58 Z"
              fill="none"
              stroke={theme.patternStroke}
              strokeWidth="1.1"
            />
            <path
              d="M27 27 L113 113 M113 27 L27 113"
              stroke={theme.patternStroke}
              strokeWidth="0.7"
              strokeDasharray="4 4"
            />
          </pattern>
        );

      case 'hex-lattice':
        // Hexagonal mathematical lattice
        return (
          <pattern id={patternId} width="104" height="90" patternUnits="userSpaceOnUse">
            <polygon
              points="52,4 96,26 96,64 52,86 8,64 8,26"
              fill="none"
              stroke={theme.patternStroke}
              strokeWidth="1.1"
            />
            <polygon
              points="52,18 82,34 82,56 52,72 22,56 22,34"
              fill="none"
              stroke={theme.patternStroke}
              strokeWidth="0.8"
            />
            <circle cx="52" cy="45" r="4" fill="none" stroke={theme.patternStroke} strokeWidth="1" />
          </pattern>
        );

      case 'compass-tangent':
        // Geometric compass arcs & diagonal tangent grid
        return (
          <pattern id={patternId} width="128" height="128" patternUnits="userSpaceOnUse">
            <circle cx="0" cy="0" r="64" fill="none" stroke={theme.patternStroke} strokeWidth="1" />
            <circle cx="128" cy="0" r="64" fill="none" stroke={theme.patternStroke} strokeWidth="1" />
            <circle cx="0" cy="128" r="64" fill="none" stroke={theme.patternStroke} strokeWidth="1" />
            <circle cx="128" cy="128" r="64" fill="none" stroke={theme.patternStroke} strokeWidth="1" />
            <circle cx="64" cy="64" r="32" fill="none" stroke={theme.patternStroke} strokeWidth="1.1" />
            <line x1="0" y1="64" x2="128" y2="64" stroke={theme.patternStroke} strokeWidth="0.6" />
            <line x1="64" y1="0" x2="64" y2="128" stroke={theme.patternStroke} strokeWidth="0.6" />
          </pattern>
        );

      case 'hydro-wave':
        // Flowing sinusoidal hydrodynamic wave contours
        return (
          <pattern id={patternId} width="160" height="80" patternUnits="userSpaceOnUse">
            <path
              d="M0 20 Q40 0 80 20 T160 20"
              fill="none"
              stroke={theme.patternStroke}
              strokeWidth="1.3"
            />
            <path
              d="M0 45 Q40 25 80 45 T160 45"
              fill="none"
              stroke={theme.patternStroke}
              strokeWidth="1"
            />
            <path
              d="M0 70 Q40 50 80 70 T160 70"
              fill="none"
              stroke={theme.patternStroke}
              strokeWidth="0.8"
              strokeDasharray="6 4"
            />
          </pattern>
        );

      case 'arabesque-field':
        // Interlocking botanical arabesque curves + vector dashes
        return (
          <pattern id={patternId} width="120" height="120" patternUnits="userSpaceOnUse">
            <path
              d="M0 60 C30 20, 90 100, 120 60"
              fill="none"
              stroke={theme.patternStroke}
              strokeWidth="1.2"
            />
            <path
              d="M60 0 C20 30, 100 90, 60 120"
              fill="none"
              stroke={theme.patternStroke}
              strokeWidth="1.2"
            />
            <circle cx="60" cy="60" r="20" fill="none" stroke={theme.patternStroke} strokeWidth="0.9" />
            <circle cx="30" cy="30" r="3" fill={theme.patternStroke} />
            <circle cx="90" cy="90" r="3" fill={theme.patternStroke} />
          </pattern>
        );

      case 'isometric-diamond':
        // 3D isometric diamond cube lattice
        return (
          <pattern id={patternId} width="96" height="110" patternUnits="userSpaceOnUse">
            <path
              d="M48 4 L92 30 L92 80 L48 106 L4 80 L4 30 Z"
              fill="none"
              stroke={theme.patternStroke}
              strokeWidth="1.1"
            />
            <path
              d="M48 4 L48 55 L92 80 M48 55 L4 80 M48 55 L92 30 M48 55 L4 30"
              fill="none"
              stroke={theme.patternStroke}
              strokeWidth="0.85"
            />
          </pattern>
        );

      case 'riemann-tile':
      default:
        // Stepped geometric mosaic & star diamond border
        return (
          <pattern id={patternId} width="100" height="100" patternUnits="userSpaceOnUse">
            <rect x="6" y="6" width="88" height="88" fill="none" stroke={theme.patternStroke} strokeWidth="0.8" />
            <polygon
              points="50,12 88,50 50,88 12,50"
              fill="none"
              stroke={theme.patternStroke}
              strokeWidth="1.2"
            />
            <polygon
              points="50,26 74,50 50,74 26,50"
              fill="none"
              stroke={theme.patternStroke}
              strokeWidth="0.9"
            />
            <circle cx="50" cy="50" r="6" fill="none" stroke={theme.patternStroke} strokeWidth="1" />
          </pattern>
        );
    }
  };

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden transition-colors duration-500"
      style={{
        background: `linear-gradient(135deg, ${theme.bgFrom} 0%, ${theme.bgVia} 52%, ${theme.bgTo} 100%)`,
      }}
    >
      {/* Ambient colored light fields */}
      <div
        className="absolute -top-28 -left-28 h-[480px] w-[480px] rounded-full blur-3xl transition-all duration-700"
        style={{ background: theme.glowPrimary }}
      />
      <div
        className="absolute -bottom-32 -right-24 h-[520px] w-[520px] rounded-full blur-3xl transition-all duration-700"
        style={{ background: theme.glowSecondary }}
      />

      {/* Tiled geometric / Uzbek girih / math pattern */}
      <svg className="absolute inset-0 h-full w-full opacity-95" xmlns="http://www.w3.org/2000/svg">
        <defs>{renderPatternTile()}</defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>

      {/* Subtle corner ornamental vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, transparent 35%, rgba(4, 9, 20, 0.42) 100%)',
        }}
      />
    </div>
  );
};
