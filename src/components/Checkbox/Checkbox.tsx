import { forwardRef, useId } from 'react';
import { type InputHTMLAttributes } from 'react';

export type CheckboxProps = InputHTMLAttributes<HTMLInputElement> & { label: string };

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ label, className = '', id, ...rest }, ref) => {
    const autoId = useId();
const inputId = id ?? autoId;
    return (
      <label htmlFor={inputId} className={`inline-flex cursor-pointer items-center gap-2 text-sm text-fg ${className}`}>
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          className="size-4 accent-plum focus-visible:outline-2 focus-visible:outline-mint"
          {...rest}
        />
        {label}
      </label>
    );
  }
);
Checkbox.displayName = 'Checkbox';