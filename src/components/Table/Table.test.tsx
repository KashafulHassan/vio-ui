import { describe, it, expect } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Table, type Column } from './Table';

type Row = { name: string; role: string };

const rows: Row[] = [
  { name: 'Charlie', role: 'Viewer' },
  { name: 'Alice', role: 'Admin' },
  { name: 'Bob', role: 'Editor' },
];

const columns: Column<Row>[] = [
  { key: 'name', header: 'Name' },
  { key: 'role', header: 'Role' },
];

// Returns the text of the first cell of every body row
const firstColumn = () =>
  screen
    .getAllByRole('row')
    .slice(1) // skip header row
    .map((row) => within(row).getAllByRole('cell')[0].textContent);

describe('Table', () => {
  it('renders headers and rows in the original order', () => {
    render(<Table columns={columns} rows={rows} />);

    expect(screen.getByRole('button', { name: /name/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /role/i })).toBeInTheDocument();
    expect(firstColumn()).toEqual(['Charlie', 'Alice', 'Bob']);
  });

  it('sorts ascending, then descending, when a header is clicked', async () => {
    const user = userEvent.setup();
    render(<Table columns={columns} rows={rows} />);
    const nameHeader = screen.getByRole('button', { name: /name/i });

    await user.click(nameHeader);
    expect(firstColumn()).toEqual(['Alice', 'Bob', 'Charlie']);

    await user.click(nameHeader);
    expect(firstColumn()).toEqual(['Charlie', 'Bob', 'Alice']);
  });

  it('can be sorted with the keyboard', async () => {
    const user = userEvent.setup();
    render(<Table columns={columns} rows={rows} />);

    await user.tab(); // focuses the "Name" header button
    await user.keyboard('{Enter}');
    expect(firstColumn()).toEqual(['Alice', 'Bob', 'Charlie']);
  });
});