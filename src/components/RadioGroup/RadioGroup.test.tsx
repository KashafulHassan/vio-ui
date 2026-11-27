import { describe, it, expect, vi } from 'vitest';
import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { RadioGroup } from './RadioGroup';

const options = [
  { value: 'free', label: 'Free' },
  { value: 'pro', label: 'Pro' },
  { value: 'enterprise', label: 'Enterprise' },
];

function Controlled() {
  const [value, setValue] = useState('free');
  return <RadioGroup label="Plan" options={options} value={value} onChange={setValue} />;
}

describe('RadioGroup', () => {
  it('renders the legend and all options', () => {
    render(<Controlled />);
    expect(screen.getByText('Plan')).toBeInTheDocument();
    expect(screen.getAllByRole('radio')).toHaveLength(3);
  });

  it('reflects the selected value', () => {
    render(<Controlled />);
    expect(screen.getByRole('radio', { name: 'Free' })).toBeChecked();
  });

  it('calls onChange with the clicked value', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<RadioGroup label="Plan" options={options} value="free" onChange={onChange} />);

    await user.click(screen.getByRole('radio', { name: 'Pro' }));
    expect(onChange).toHaveBeenCalledWith('pro');
  });

  it('supports arrow key navigation', async () => {
    const user = userEvent.setup();
    render(<Controlled />);

    await user.click(screen.getByRole('radio', { name: 'Free' }));
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('radio', { name: 'Pro' })).toBeChecked();
  });
});