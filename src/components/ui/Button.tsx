import React from 'react';

type ButtonVariant = 'primary' | 'outline' | 'outlineGold' | 'green' | 'compact' | 'gold';
type ButtonSize = 'xs' | 'sm' | 'md';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  pill?: boolean;
  children: React.ReactNode;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    'bg-primary text-ivory hover:bg-primary-dark shadow-[0_6px_18px_rgba(6,59,64,0.32)] active:scale-[0.98]',
  gold:
    'bg-gold text-primary-deep hover:bg-gold-light shadow-[0_8px_22px_rgba(235,195,75,0.30)] active:scale-[0.98]',
  outline:
    'bg-transparent text-primary border-[1.5px] border-primary/70 hover:bg-primary/8 hover:border-primary active:scale-[0.98]',
  outlineGold:
    'bg-primary-deep/80 text-gold-light border-[1.5px] border-gold hover:bg-gold hover:text-primary-deep shadow-[0_6px_20px_rgba(4,40,44,0.45)] active:scale-[0.98]',
  green:
    'bg-accent-green text-ivory hover:bg-accent-green-dark shadow-[0_6px_16px_rgba(30,130,91,0.30)] active:scale-[0.98]',
  compact:
    'bg-primary text-ivory hover:bg-gold hover:text-primary-deep active:scale-[0.98] px-5 py-2.5 text-[11px] font-bold tracking-[0.06em]',
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  xs: 'px-3 py-1.5 text-[10px] gap-1.5',
  sm: 'px-3.5 sm:px-5 py-2 sm:py-2.5 text-[10.5px] sm:text-[11.5px] gap-1.5 sm:gap-2',
  md: 'px-6 py-3 text-[12.5px] gap-2',
};

/**
 * Reusable button styled in Sacred Teal, Burnished Temple Gold, and Warm Ivory tokens.
 */
export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  pill = true,
  className = '',
  type = 'button',
  children,
  ...rest
}) => {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center font-heading font-bold uppercase tracking-[0.04em] transition-all duration-200 whitespace-nowrap disabled:opacity-60 disabled:cursor-not-allowed ${
        pill ? 'rounded-full' : 'rounded-[10px]'
      } ${
        variant === 'compact' ? 'gap-2' : SIZE_CLASSES[size]
      } ${VARIANT_CLASSES[variant]} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
};
