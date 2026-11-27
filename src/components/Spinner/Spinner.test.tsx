import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Spinner } from './Spinner';

describe('Spinner', () => {
  it('is announced as loading', () => {
    render(<Spinner />);
    expect(screen.getByRole('status', { name: 'Loading' })).toBeInTheDocument();
  });

  it('applies size styles', () => {
    render(<Spinner size="lg" />);
    expect(screen.getByRole('status')).toHaveClass('size-10');
  });
});