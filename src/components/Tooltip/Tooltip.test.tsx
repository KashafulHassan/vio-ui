import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Tooltip } from './Tooltip';

describe('Tooltip', () => {
  it('is hidden by default', () => {
    render(<Tooltip label="More info">Help</Tooltip>);
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('shows on hover and hides on mouse leave', async () => {
    const user = userEvent.setup();
    render(<Tooltip label="More info">Help</Tooltip>);

    await user.hover(screen.getByText('Help'));
    expect(screen.getByRole('tooltip')).toHaveTextContent('More info');

    await user.unhover(screen.getByText('Help'));
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });

  it('shows on keyboard focus and hides on blur', async () => {
    const user = userEvent.setup();
    render(<Tooltip label="More info">Help</Tooltip>);

    await user.tab();
    expect(screen.getByRole('tooltip')).toBeInTheDocument();

    await user.tab();
    expect(screen.queryByRole('tooltip')).not.toBeInTheDocument();
  });
});