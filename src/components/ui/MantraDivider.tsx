import React from 'react';
import { DharmaWheel } from './DharmaWheel';
import { LotusBlossomIcon } from './BuddhistIcons';

interface MantraDividerProps {
  label?: string;
  className?: string;
}

/**
 * Refined hairline gold divider centered around a delicate Dharmachakra
 * and sacred lotus emblem.
 */
export const MantraDivider: React.FC<MantraDividerProps> = ({
  label,
  className = '',
}) => {
  return (
    <div
      className={`flex items-center justify-center gap-3.5 select-none ${className}`}
      aria-hidden={!label}
    >
      <span className="h-px flex-1 max-w-[140px] bg-gradient-to-r from-transparent to-gold-dark/55" />
      {label ? (
        <>
          <LotusBlossomIcon className="w-5 h-5 shrink-0 opacity-85" color="#C99622" />
          <DharmaWheel className="w-6 h-6 shrink-0 opacity-90" color="#C99622" strokeWidth={4} />
          <span className="font-script italic text-[17px] text-primary/90 whitespace-nowrap">
            {label}
          </span>
          <DharmaWheel className="w-6 h-6 shrink-0 opacity-90" color="#C99622" strokeWidth={4} />
          <LotusBlossomIcon className="w-5 h-5 shrink-0 opacity-85" color="#C99622" />
        </>
      ) : (
        <DharmaWheel className="w-7 h-7 shrink-0 opacity-90" color="#C99622" strokeWidth={4} />
      )}
      <span className="h-px flex-1 max-w-[140px] bg-gradient-to-l from-transparent to-gold-dark/55" />
    </div>
  );
};
