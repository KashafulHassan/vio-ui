import { describe, it, expect } from 'vitest';
import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import { Box } from './Box';

describe('Box', () => {
  it('renders children with theme styles and custom classes', () => {
    render(<Box data-testid="box" className="extra">Content</Box>);
    const box = screen.getByTestId('box');

    expect(box).toHaveTextContent('Content');
    expect(box).toHaveClass('bg-surface', 'extra');
  });

  it('forwards its ref', () => {
    const ref = createRef<HTMLDivElement>();
    render(<Box ref={ref} />);
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
  });
});