import type { Meta, StoryObj } from '@storybook/react-vite';
import { Tabs } from './Tabs';

const meta = {
  title: 'Components/Tabs',
  component: Tabs,
  tags: ['autodocs'],
  args: {
    tabs: [
      {
        label: 'Profile',
        content: <p>Profile information appears here.</p>,
      },
      {
        label: 'Settings',
        content: <p>Account settings appear here.</p>,
      },
      {
        label: 'Team',
        content: <p>Team members appear here.</p>,
      },
    ],
  },
} satisfies Meta<typeof Tabs>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};