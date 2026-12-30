import React from 'react';

interface BadgeProps {
  variant: 'domestic' | 'international';
  children: React.ReactNode;
  className?: string;
}

/**
 * Tour category badge matching the reference screenshot:
 * green for domestic tours, warm orange for international tours.
 */
export const Badge: React.FC<BadgeProps> = ({
  variant,
  children,
  className = '',
}) => {
  const colorClass =
    variant === 'domestic'
      ? 'bg-accent-green text-white'
      : 'bg-accent-orange text-white';

  return (
    <span
      className={`inline-flex items-center rounded-full px-3.5 py-1.5 font-heading text-[10.5px] font-extrabold uppercase tracking-[0.05em] shadow-sm whitespace-nowrap ${colorClass} ${className}`}
    >
      {children}
    </span>
  );
};
