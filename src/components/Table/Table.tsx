import { useMemo, useState } from 'react';

export type Column<T> = { key: keyof T; header: string };
export type TableProps<T> = { columns: Column<T>[]; rows: T[] };

export function Table<T>({ columns, rows }: TableProps<T>) {
  const [sortKey, setSortKey] = useState<keyof T | null>(null);
  const [asc, setAsc] = useState(true);

  const sorted = useMemo(() => {
    if (!sortKey) return rows;
    return [...rows].sort((a, b) => {
      const av = String(a[sortKey]);
      const bv = String(b[sortKey]);
      return asc ? av.localeCompare(bv) : bv.localeCompare(av);
    });
  }, [rows, sortKey, asc]);

  const toggle = (key: keyof T) => {
    if (sortKey === key) setAsc((v) => !v);
    else { setSortKey(key); setAsc(true); }
  };

  return (
    <table className="w-full overflow-hidden rounded-xl text-sm">
      <thead className="bg-plum text-mint-light">
        <tr>
          {columns.map((c) => (
            <th key={String(c.key)} className="px-3 py-2 text-left">
              <button onClick={() => toggle(c.key)} className="font-semibold hover:text-mint">
                {c.header} {sortKey === c.key ? (asc ? '\u25B2' : '\u25BC') : ''}
              </button>
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="divide-y divide-plum/20 text-fg">
        {sorted.map((row, i) => (
          <tr key={i} className="odd:bg-mint-light/40 even:bg-surface">
            {columns.map((c) => <td key={String(c.key)} className="px-3 py-2">{String(row[c.key])}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}