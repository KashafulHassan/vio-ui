import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Checkbox } from './Checkbox';

describe('Checkbox', () => {
  it('is labelled', () => {
    render(<Checkbox label="Subscribe" />);
    expect(screen.getByRole('checkbox', { name: 'Subscribe' })).toBeInTheDocument();
  });

  it('toggles on click and with the Space key', async () => {
    const user = userEvent.setup();
    render(<Checkbox label="Subscribe" />);
    const checkbox = screen.getByRole('checkbox', { name: 'Subscribe' });

    await user.click(checkbox);
    expect(checkbox).toBeChecked();

    await user.keyboard(' ');
    expect(checkbox).not.toBeChecked();
  });

  it('respects defaultChecked', () => {
    render(<Checkbox label="Subscribe" defaultChecked />);
    expect(screen.getByRole('checkbox')).toBeChecked();
  });
});