import type { Meta, StoryObj } from '@storybook/react-vite';
import { ToastProvider, useToast } from './ToastProvider';
import { Button } from '../Button';

function ToastTrigger() {
  const { showToast } = useToast();

  return (
    <Button
      variant="plum"
      onClick={() => showToast('Profile saved successfully')}
    >
      Show toast
    </Button>
  );
}

function ToastDemo() {
  return (
    <ToastProvider>
      <ToastTrigger />
    </ToastProvider>
  );
}

const meta = {
  title: 'Components/Toast',
  component: ToastDemo,
  tags: ['autodocs'],
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof ToastDemo>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};