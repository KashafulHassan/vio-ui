import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Modal } from './Modal';
import { Button } from '../Button';
import { Input } from '../Input';
import { Stack } from '../Stack';

function ModalDemo() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button variant="plum" onClick={() => setOpen(true)}>
        Open modal
      </Button>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Edit profile"
      >
        <form
          className="space-y-4"
          onSubmit={(event) => {
            event.preventDefault();
            setOpen(false);
          }}
        >
          <p className="text-sm">
            Press Escape to close this modal.
          </p>

          <Input label="Name" placeholder="Ada Lovelace" />

          <Stack direction="row" gap={2} justify="end">
            <Button
              type="button"
              variant="outline"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>

            <Button type="submit" variant="plum">
              Save
            </Button>
          </Stack>
        </form>
      </Modal>
    </>
  );
}

const meta = {
  title: 'Components/Modal',
  component: ModalDemo,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof ModalDemo>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};