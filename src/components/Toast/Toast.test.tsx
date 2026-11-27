import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import { Toast } from './Toast';

describe('Toast', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('renders its message as a status for screen readers', () => {
    render(<Toast message="Saved" />);
    expect(screen.getByRole('status')).toHaveTextContent('Saved');
  });

  it('dismisses itself after the duration', () => {
    render(<Toast message="Saved" duration={1000} />);

    act(() => vi.advanceTimersByTime(999));
    expect(screen.getByText('Saved')).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(1));
    expect(screen.queryByText('Saved')).not.toBeInTheDocument();
  });
});