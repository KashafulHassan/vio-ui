import type { Meta, StoryObj } from '@storybook/react-vite';
import { Table, type Column } from './Table';

type User = {
  name: string;
  role: string;
  status: string;
};

const columns: Column<User>[] = [
  { key: 'name', header: 'Name' },
  { key: 'role', header: 'Role' },
  { key: 'status', header: 'Status' },
];

const rows: User[] = [
  { name: 'Ava Chen', role: 'Admin', status: 'Active' },
  { name: 'Leo Park', role: 'Editor', status: 'Away' },
  { name: 'Mira Okonkwo', role: 'Viewer', status: 'Active' },
];

function UserTable() {
  return <Table<User> columns={columns} rows={rows} />;
}

const meta = {
  title: 'Components/Table',
  component: UserTable,
  tags: ['autodocs'],
} satisfies Meta<typeof UserTable>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {};