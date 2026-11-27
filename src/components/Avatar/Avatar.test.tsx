import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { Avatar } from './Avatar';

describe('Avatar', () => {
  it('shows initials and exposes the full name to screen readers', () => {
    render(<Avatar name="Ada Lovelace" />);
    expect(screen.getByRole('img', { name: 'Ada Lovelace' })).toHaveTextContent('AL');
  });

  it('uses at most two initials', () => {
    render(<Avatar name="Mary Jane Watson" />);
    expect(screen.getByRole('img')).toHaveTextContent('MJ');
  });

  it('applies size styles', () => {
    render(<Avatar name="Vio" size="lg" />);
    expect(screen.getByRole('img')).toHaveClass('size-14');
  });
});