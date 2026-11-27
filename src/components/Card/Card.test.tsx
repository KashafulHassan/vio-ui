import { describe, it, expect } from 'vitest';
import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { Card } from './Card';

describe('Card', () => {
  it('renders children with theme styles and custom classes', () => {
    render(<Card data-testid="card" className="extra">Content</Card>);
    const card = screen.getByTestId('card');

    expect(card).toHaveTextContent('Content');
    expect(card).toHaveClass('bg-surface', 'extra');
  });

  it('forwards its ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Card ref={ref}>Content</Card>);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});