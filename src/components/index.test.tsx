import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

import * as VioUI from './index';

describe('vio-ui exports', () => {
  it('exports the main components', () => {
    const expected = [
      'Button',
      'Input',
      'Textarea',
      'Select',
      'Checkbox',
      'RadioGroup',
      'Modal',
      'Tooltip',
      'Toast',
      'ToastProvider',
      'Table',
      'Tabs',
      'Badge',
      'Card',
      'Avatar',
      'Spinner',
      'Stack'
    ] as const;

    expected.forEach((name) => {
      expect(VioUI[name]).toBeDefined();
    });
  });

  it('renders a Button from the library export', async () => {
    const onClick = vi.fn();

    render(<VioUI.Button onClick={onClick}>Save</VioUI.Button>);

    await userEvent.click(screen.getByRole('button', { name: /save/i }));

    expect(onClick).toHaveBeenCalledOnce();
  });
});