import { forwardRef, type TextareaHTMLAttributes, useId } from 'react';

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, className = '', id, ...rest }, ref) => {
    const autoId = useId();
const inputId = id ?? autoId;
    return (
      <div className="flex flex-col gap-1">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-fg">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          className={`rounded-lg border border-plum/30 dark:border-mint/30 px-3 py-2 text-sm text-fg dark:bg-wine/10 focus:outline-2 focus:outline-mint ${className}`}
          {...rest}
        />
      </div>
    );
  }
);
Textarea.displayName = 'Textarea';