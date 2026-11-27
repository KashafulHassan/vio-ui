import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Select } from './Select';

const options = [
  { value: 'designer', label: 'Designer' },
  { value: 'engineer', label: 'Engineer' },
  { value: 'pm', label: 'Product Manager' },
];

describe('Select', () => {
  it('associates the label and renders all options', () => {
    render(<Select label="Role" options={options} />);

    expect(screen.getByRole('combobox', { name: 'Role' })).toBeInTheDocument();
    expect(screen.getAllByRole('option')).toHaveLength(3);
  });

  it('changes value when an option is selected', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Select label="Role" options={options} onChange={onChange} />);

    await user.selectOptions(screen.getByLabelText('Role'), 'pm');
    expect(screen.getByLabelText('Role')).toHaveValue('pm');
    expect(onChange).toHaveBeenCalled();
  });
});