import { forwardRef, type InputHTMLAttributes, useId } from 'react';

export type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};


export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, className = '', id, ...rest }, ref) => {
    
    const autoId = useId();
    const inputId = id ?? autoId;
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-fg">
            {label}
          </label>
          
        )}

        <input
          ref={ref}
          id={inputId}
          aria-invalid={!!error}
          className={`rounded-lg border px-3 py-2 text-sm text-fg dark:bg-wine/10 placeholder:text-plum/40 focus:outline-2 focus:outline-mint ${
            error ? 'border-wine' : 'border-plum/30 dark:border-mint/30'
          } ${className}`}
          {...rest}
          
        />
        
        {error && <span className="text-xs text-wine dark:text-mint">{error}</span>}
      </div>
    );
  }
);
Input.displayName = 'Input';