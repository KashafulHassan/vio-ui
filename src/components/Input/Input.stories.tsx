import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from './Input';

const meta = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
} satisfies Meta<typeof Input>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { label: 'Email', placeholder: 'ada@vio-ui.dev' } };
export const WithError: Story = { args: { label: 'Email', error: 'Email is required' } };
export const Password: Story = { args: { label: 'Password', type: 'password' } };