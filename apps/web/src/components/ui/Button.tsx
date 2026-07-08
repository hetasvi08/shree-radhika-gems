import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { twMerge } from 'tailwind-merge';

type Variant = 'primary' | 'secondary' | 'ghost';

const variantStyles: Record<Variant, string> = {
  primary: 'bg-gold-500 text-white shadow-glow hover:bg-gold-600',
  secondary: 'border border-border bg-white text-ink hover:border-gold-300 hover:bg-ivory',
  ghost: 'bg-transparent text-ink hover:bg-ivory'
};

export const Button = ({
  className,
  variant = 'primary',
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant; children: ReactNode }) => {
  return (
    <button
      className={twMerge(
        'inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-gold-300/50 disabled:cursor-not-allowed disabled:opacity-60',
        variantStyles[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
