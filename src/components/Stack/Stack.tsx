import { type HTMLAttributes, forwardRef } from 'react';

export type StackProps = HTMLAttributes<HTMLDivElement> & {
  direction?: 'row' | 'column';
  gap?: 1 | 2 | 3 | 4 | 5;
  align?: 'start' | 'center' | 'end' | 'stretch';
  justify?: 'start' | 'center' | 'between' | 'end';
};

const gapMap = { 1: 'gap-1', 2: 'gap-2', 3: 'gap-3', 4: 'gap-4', 5: 'gap-6' };
const alignMap = { start: 'items-start', center: 'items-center', end: 'items-end', stretch: 'items-stretch' };
const justifyMap = { start: 'justify-start', center: 'justify-center', between: 'justify-between', end: 'justify-end' };

export const Stack = forwardRef<HTMLDivElement, StackProps>(
  ({ direction = 'column', gap = 3, align = 'stretch', justify = 'start', className = '', ...rest }, ref) => (
    <div
      ref={ref}
      className={`flex ${direction === 'row' ? 'flex-row' : 'flex-col'} ${gapMap[gap]} ${alignMap[align]} ${justifyMap[justify]} ${className}`}
      {...rest}
    />
  )
);
Stack.displayName = 'Stack';
export const Box2 = Stack; // placeholder to keep imports simple