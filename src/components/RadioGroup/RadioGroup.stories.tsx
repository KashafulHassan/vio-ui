import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { RadioGroup } from './RadioGroup';

const options = [
  { label: 'Free', value: 'free' },
  { label: 'Pro', value: 'pro' },
  { label: 'Enterprise', value: 'enterprise' },
];

function Interactive() {
  const [value, setValue] = useState('free');
  return <RadioGroup label="Billing plan" options={options} value={value} onChange={setValue} />;
}

const meta = {
  title: 'Components/RadioGroup',
  component: Interactive,
  tags: ['autodocs'],
} satisfies Meta<typeof Interactive>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};