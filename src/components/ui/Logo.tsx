import React from 'react';

interface LogoProps {
  className?: string;
  compact?: boolean;
}

/**
 * Transparent-background Namasté Tour & Travels logo featuring
 * Buddha silhouette, Mahabodhi spire, golden crescent swoop, and airplane.
 */
export const Logo: React.FC<LogoProps> = ({ className = '', compact = false }) => {
  return (
    <img
      src="/assets/namaste-logo-transparent.png"
      alt="Namasté Tour & Travels"
      className={`block object-contain object-left select-none max-w-full ${
        compact ? 'h-8 min-[420px]:h-9 xl:h-10 w-auto' : 'h-10 xl:h-12 w-auto'
      } ${className}`}
    />
  );
};
