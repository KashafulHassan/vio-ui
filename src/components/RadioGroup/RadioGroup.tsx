import { useId, type InputHTMLAttributes } from 'react';

export type RadioGroupProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'onChange'> & {
  label: string;
  options: { label: string; value: string }[];
  value?: string;
  onChange?: (value: string) => void;
};

export function RadioGroup({ label, options, value, onChange, ...rest }: RadioGroupProps) {
  const gid = useId();
  return (
    <fieldset role="radiogroup" aria-label={label} className="flex flex-col gap-2">
      <legend className="text-sm font-medium text-fg">{label}</legend>
      {options.map((o) => (
        <label key={o.value} className="inline-flex cursor-pointer items-center gap-2 text-sm text-fg">
          <input
            type="radio"
            name={gid}
            value={o.value}
            checked={value === o.value}
            onChange={() => onChange?.(o.value)}
            className="size-4 accent-plum focus-visible:outline-2 focus-visible:outline-mint"
            {...rest}
          />
          {o.label}
        </label>
      ))}
    </fieldset>
  );
}