import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';

const meta = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  args: {
    children: 'Badge',
    variant: 'mint',
  },
  argTypes: {
    variant: {
      control: 'select',
      options: ['mint', 'wine', 'plum'],
    },
  },
} satisfies Meta<typeof Badge>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Mint: Story = {
  args: {
    children: 'Mint',
    variant: 'mint',
  },
};

export const Wine: Story = {
  args: {
    children: 'Wine',
    variant: 'wine',
  },
};

export const Plum: Story = {
  args: {
    children: 'Plum',
    variant: 'plum',
  },
};