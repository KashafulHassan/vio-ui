import { forwardRef, type ButtonHTMLAttributes } from 'react';
import { Spinner } from '../Spinner';

export type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'plum' | 'outline' | 'ghost';
  isLoading?: boolean;
};

const variantStyles = {
  primary: 'bg-mint text-plum hover:bg-mint-light',
  secondary: 'bg-wine text-mint-light hover:bg-plum',
  plum: 'bg-plum text-mint-light hover:bg-wine',
  outline: 'border border-plum text-plum dark:border-mint dark:text-mint hover:bg-mint/20',
  ghost: 'text-fg hover:bg-mint-light dark:hover:bg-wine/30',
} as const;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'primary', isLoading = false, disabled, className = '', children, ...rest }, ref) => (
    <button
      ref={ref}
      disabled={disabled || isLoading}
      className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-mint disabled:opacity-50 ${variantStyles[variant]} ${className}`}
      {...rest}
    >
      {isLoading && <Spinner size="sm" />}
      {children}
    </button>
  )
);
Button.displayName = 'Button';