import React from 'react';
import { BhikkhuMeditatingIcon } from './BuddhistIcons';

type SacredLoaderVariant = 'page' | 'section' | 'overlay' | 'inline';

interface SacredLoaderProps {
  variant?: SacredLoaderVariant;
  label?: string;
  sublabel?: string;
  className?: string;
}

const RingSpinner: React.FC<{ dark?: boolean; size?: 'sm' | 'md' | 'lg' }> = ({
  dark = false,
  size = 'md',
}) => {
  const outerSize =
    size === 'sm' ? 'w-12 h-12' : size === 'lg' ? 'w-20 h-20' : 'w-16 h-16';
  const iconSize =
    size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-9 h-9' : 'w-7 h-7';
  const trackColor = dark ? 'border-gold/20' : 'border-primary/15';
  const arcColor = dark
    ? 'border-t-gold border-r-gold-light/80'
    : 'border-t-gold-dark border-r-primary';
  const innerColor = dark
    ? 'border-gold-light/40'
    : 'border-gold-dark/45';
  const glowBg = dark ? 'bg-gold/18' : 'bg-gold/22';
  const iconColor = dark ? 'text-gold-light' : 'text-primary-deep';

  return (
    <div className={`relative inline-flex items-center justify-center shrink-0 ${outerSize}`}>
      {/* Soft ambient temple-gold aura */}
      <span
        aria-hidden="true"
        className={`absolute inset-1 rounded-full blur-md sacred-pulse-soft ${glowBg}`}
      />
      {/* Static base halo ring */}
      <span
        aria-hidden="true"
        className={`absolute inset-0 rounded-full border-2 ${trackColor}`}
      />
      {/* Outer clockwise gold spinner arc */}
      <span
        aria-hidden="true"
        className={`absolute inset-0 rounded-full border-2 border-transparent ${arcColor} sacred-spin-smooth`}
      />
      {/* Inner counter-rotating dashed dharma halo */}
      <span
        aria-hidden="true"
        className={`absolute inset-[6px] rounded-full border border-dashed ${innerColor} sacred-spin-reverse`}
      />
      {/* Center brand Buddha emblem */}
      <span
        className={`relative z-10 inline-flex items-center justify-center rounded-full ${
          dark ? 'bg-primary-deep/90' : 'bg-ivory/95'
        } ${
          size === 'sm' ? 'w-7 h-7' : size === 'lg' ? 'w-12 h-12' : 'w-10 h-10'
        } shadow-sm`}
      >
        <BhikkhuMeditatingIcon className={`${iconSize} ${iconColor}`} />
      </span>
    </div>
  );
};

const PulseDots: React.FC<{ dark?: boolean }> = ({ dark = false }) => (
  <span className="inline-flex items-center gap-1.5" aria-hidden="true">
    <span
      className={`w-1.5 h-1.5 rounded-full sacred-dot-1 ${
        dark ? 'bg-gold' : 'bg-gold-dark'
      }`}
    />
    <span
      className={`w-1.5 h-1.5 rounded-full sacred-dot-2 ${
        dark ? 'bg-gold-light' : 'bg-primary'
      }`}
    />
    <span
      className={`w-1.5 h-1.5 rounded-full sacred-dot-3 ${
        dark ? 'bg-gold' : 'bg-gold-dark'
      }`}
    />
  </span>
);

/**
 * Project-wide Sacred Teal & Burnished Temple Gold loader.
 * Supports full-page transitions, dark section placeholders, modal Suspense overlays, and inline states.
 */
export const SacredLoader: React.FC<SacredLoaderProps> = ({
  variant = 'page',
  label = 'Loading',
  sublabel,
  className = '',
}) => {
  if (variant === 'inline') {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`inline-flex items-center gap-3 ${className}`}
      >
        <RingSpinner size="sm" />
        <span className="font-heading text-[11px] font-bold uppercase tracking-[0.1em] text-primary-deep">
          {label}
        </span>
      </div>
    );
  }

  if (variant === 'overlay') {
    return (
      <div
        role="status"
        aria-live="polite"
        className={`fixed inset-0 z-[65] flex items-center justify-center p-4 bg-primary-deep/60 backdrop-blur-md ${className}`}
      >
        <div className="flex flex-col items-center gap-3.5 px-8 py-6 rounded-[20px] bg-primary-deep/95 border border-gold/55 shadow-[0_28px_72px_rgba(4,40,44,0.68)] text-center">
          <RingSpinner dark size="md" />
          <div className="space-y-1.5">
            <p className="font-heading text-[11px] font-bold uppercase tracking-[0.14em] text-gold-light">
              {label}
            </p>
            <div className="flex justify-center">
              <PulseDots dark />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'section') {
    return (
      <section
        role="status"
        aria-live="polite"
        className={`relative overflow-hidden bg-primary-deep py-20 sm:py-24 px-4 border-y border-gold/25 flex flex-col items-center justify-center text-center gap-4 ${className}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(235,195,75,0.09),transparent_60%)]"
        />
        <RingSpinner dark size="lg" />
        <div className="relative z-10 space-y-2 max-w-[360px]">
          <p className="font-heading text-[11.5px] font-bold uppercase tracking-[0.14em] text-gold-light">
            {label}
          </p>
          {sublabel && (
            <p className="font-script italic text-[17px] text-ivory/75">
              {sublabel}
            </p>
          )}
          <div className="flex justify-center pt-0.5">
            <PulseDots dark />
          </div>
        </div>
      </section>
    );
  }

  // Default: full-page ivory sacred loader
  return (
    <div
      role="status"
      aria-live="polite"
      className={`relative min-h-[440px] sm:min-h-[520px] w-full flex flex-col items-center justify-center gap-4 bg-ivory px-4 py-16 text-center overflow-hidden ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(235,195,75,0.14),transparent_58%)]"
      />
      <RingSpinner size="lg" />
      <div className="relative z-10 space-y-1.5">
        <p className="font-heading text-[11.5px] font-bold uppercase tracking-[0.14em] text-primary-deep">
          {label}
        </p>
        {sublabel && (
          <p className="font-script italic text-[17px] text-muted">
            {sublabel}
          </p>
        )}
        <div className="flex justify-center pt-1">
          <PulseDots />
        </div>
      </div>
    </div>
  );
};
