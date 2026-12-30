import React from 'react';
import { DharmaWheel } from './DharmaWheel';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  rightSlot?: React.ReactNode;
  className?: string;
  dark?: boolean;
}

/**
 * Sacred editorial section heading accented with a delicate golden Dharma wheel eyebrow.
 */
export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  rightSlot,
  className = '',
  dark = false,
}) => {
  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-end justify-between gap-3 ${className}`}
    >
      <div>
        <p
          className={`inline-flex items-center gap-2 font-heading text-[11.5px] font-bold uppercase tracking-[0.12em] mb-1.5 ${
            dark ? 'text-gold-light' : 'text-gold-dark'
          }`}
        >
          <DharmaWheel
            className="w-4 h-4 shrink-0"
            color={dark ? '#EBC34B' : '#C99622'}
            strokeWidth={5.2}
          />
          <span>{eyebrow}</span>
        </p>
        <h2
          className={`font-display text-[24px] sm:text-[31px] font-bold uppercase tracking-[0.01em] leading-[1.15] ${
            dark ? 'text-ivory' : 'text-primary-deep'
          }`}
        >
          {title}
        </h2>
      </div>
      {rightSlot && <div className="shrink-0">{rightSlot}</div>}
    </div>
  );
};
