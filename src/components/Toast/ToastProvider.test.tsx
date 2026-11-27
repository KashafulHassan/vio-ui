import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, act, fireEvent } from '@testing-library/react';
import { ToastProvider, useToast } from './ToastProvider';

function Trigger() {
  const { showToast } = useToast();
  return <button onClick={() => showToast('Saved!')}>Notify</button>;
}

describe('ToastProvider', () => {
  beforeEach(() => vi.useFakeTimers());
  afterEach(() => vi.useRealTimers());

  it('shows a toast inside a polite live region', () => {
    render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Notify' }));

    const toast = screen.getByText('Saved!');
    expect(toast.closest('[aria-live]')).toHaveAttribute('aria-live', 'polite');
  });

  it('removes the toast after 3 seconds', () => {
    render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: 'Notify' }));
    expect(screen.getByText('Saved!')).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(3000));
    expect(screen.queryByText('Saved!')).not.toBeInTheDocument();
  });

  it('does not steal focus', () => {
    render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>
    );

    const button = screen.getByRole('button', { name: 'Notify' });
    button.focus();
    fireEvent.click(button);
    expect(button).toHaveFocus();
  });
});