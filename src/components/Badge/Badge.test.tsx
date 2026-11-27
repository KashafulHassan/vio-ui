import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Badge } from './Badge';

describe('Badge', () => {
  it('renders its content', () => {
    render(<Badge>New</Badge>);
    expect(screen.getByText('New')).toBeInTheDocument();
  });

  it('defaults to the mint variant', () => {
    render(<Badge>New</Badge>);
    expect(screen.getByText('New')).toHaveClass('bg-mint');
  });

  it('applies the wine variant', () => {
    render(<Badge variant="wine">Hot</Badge>);
    expect(screen.getByText('Hot')).toHaveClass('bg-wine');
  });
});