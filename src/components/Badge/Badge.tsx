import { type ReactNode } from 'react';

export type BadgeProps = { children: ReactNode; variant?: 'mint' | 'wine' | 'plum' };

export function Badge({ children, variant = 'mint' }: BadgeProps) {
  const styles = {
    mint: 'bg-mint text-plum',
    wine: 'bg-wine text-mint-light',
    plum: 'bg-plum text-mint-light',
  }[variant];
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles}`}>{children}</span>;
}