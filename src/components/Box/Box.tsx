import { type HTMLAttributes, forwardRef } from 'react';

export type BoxProps = HTMLAttributes<HTMLDivElement>;

export const Box = forwardRef<HTMLDivElement, BoxProps>(({ className = '', ...rest }, ref) => (
  <div ref={ref} className={`rounded-xl bg-surface p-4 ${className}`} {...rest} />
));
Box.displayName = 'Box';