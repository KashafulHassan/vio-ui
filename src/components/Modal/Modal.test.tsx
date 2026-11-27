import { describe, it, expect, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Modal } from './Modal';

function renderOpenModal() {
  const onClose = vi.fn();
  render(
    <Modal open onClose={onClose} title="Settings">
      <button>First</button>
      <button>Last</button>
    </Modal>
  );
  return { onClose };
}

describe('Modal', () => {
  it('renders nothing when closed', () => {
    render(
      <Modal open={false} onClose={() => {}} title="Settings">
        content
      </Modal>
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('renders a dialog with its title when open', () => {
    renderOpenModal();
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Settings')).toBeInTheDocument();
  });

  it('closes when Escape is pressed', async () => {
    const user = userEvent.setup();
    const { onClose } = renderOpenModal();

    await user.keyboard('{Escape}');
    expect(onClose).toHaveBeenCalledTimes(1);
  });

  it('moves focus into the modal when opened', () => {
    renderOpenModal();
    const buttons = within(screen.getByRole('dialog')).getAllByRole('button');
    expect(buttons[0]).toHaveFocus();
  });

  it('traps focus inside the modal', async () => {
    const user = userEvent.setup();
    renderOpenModal();
    const buttons = within(screen.getByRole('dialog')).getAllByRole('button');
    const first = buttons[0];
    const last = buttons[buttons.length - 1];

    // Tab from the last element wraps to the first
    last.focus();
    await user.tab();
    expect(first).toHaveFocus();

    // Shift+Tab from the first element wraps to the last
    await user.tab({ shift: true });
    expect(last).toHaveFocus();
  });
});