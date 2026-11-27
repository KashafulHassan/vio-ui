import type { Meta, StoryObj } from '@storybook/react-vite';
import { Stack } from './Stack';
import { Box } from '../Box';

const meta = {
  title: 'Components/Stack',
  component: Stack,
  tags: ['autodocs'],
  args: {
    direction: 'column',
    gap: 3,
    align: 'stretch',
    justify: 'start',
  },
  argTypes: {
    direction: {
      control: 'select',
      options: ['row', 'column'],
    },
    gap: {
      control: 'select',
      options: [1, 2, 3, 4, 5],
    },
    align: {
      control: 'select',
      options: ['start', 'center', 'end', 'stretch'],
    },
    justify: {
      control: 'select',
      options: ['start', 'center', 'between', 'end'],
    },
  },
} satisfies Meta<typeof Stack>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Column: Story = {
  args: {
    children: (
      <>
        <Box>Item one</Box>
        <Box>Item two</Box>
        <Box>Item three</Box>
      </>
    ),
  },
};

export const Row: Story = {
  args: {
    direction: 'row',
    children: (
      <>
        <Box>Item one</Box>
        <Box>Item two</Box>
        <Box>Item three</Box>
      </>
    ),
  },
};