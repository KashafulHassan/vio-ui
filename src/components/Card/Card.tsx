import { type HTMLAttributes, forwardRef } from 'react';

export type CardProps = HTMLAttributes<HTMLDivElement>;

export const Card = forwardRef<HTMLDivElement, CardProps>(({ className = '', ...rest }, ref) => (
  <div
    ref={ref}
    className={`rounded-2xl border border-plum/10 bg-surface p-5 shadow-sm transition-shadow hover:shadow-md dark:border-mint/10 ${className}`}
    {...rest}
  />
));
Card.displayName = 'Card';