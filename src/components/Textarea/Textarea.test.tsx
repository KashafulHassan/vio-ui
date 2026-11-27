import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Textarea } from './Textarea';

describe('Textarea', () => {
  it('associates the label with the textarea', () => {
    render(<Textarea label="Bio" />);
    expect(screen.getByRole('textbox', { name: 'Bio' })).toBeInTheDocument();
  });

  it('accepts multi-line typing', async () => {
    const user = userEvent.setup();
    render(<Textarea label="Bio" />);

    await user.type(screen.getByLabelText('Bio'), 'Line 1{Enter}Line 2');
    expect(screen.getByLabelText('Bio')).toHaveValue('Line 1\nLine 2');
  });
});