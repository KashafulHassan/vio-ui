import { type ReactNode, useState } from 'react';

export type TooltipProps = { label: string; children: ReactNode };

export function Tooltip({ label, children }: TooltipProps) {
  const [show, setShow] = useState(false);
  return (
    <span
      className="relative inline-block"
      onMouseEnter={() => setShow(true)}
      onMouseLeave={() => setShow(false)}
      onFocus={() => setShow(true)}
      onBlur={() => setShow(false)}
    >
      <span tabIndex={0} className="focus-visible:outline-2 focus-visible:outline-mint rounded">{children}</span>
      {show && (
        <span role="tooltip" className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-plum px-2 py-1 text-xs text-mint-light">
          {label}
        </span>
      )}
    </span>
  );
}