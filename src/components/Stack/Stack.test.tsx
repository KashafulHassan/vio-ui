import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Stack } from './Stack';

describe('Stack', () => {
  it('defaults to a vertical column', () => {
    render(<Stack data-testid="stack" />);
    expect(screen.getByTestId('stack')).toHaveClass('flex', 'flex-col', 'gap-3');
  });

  it('supports row direction, gap, align and justify', () => {
    render(<Stack data-testid="stack" direction="row" gap={5} align="center" justify="between" />);
    expect(screen.getByTestId('stack')).toHaveClass(
      'flex-row',
      'gap-6',
      'items-center',
      'justify-between'
    );
  });
});