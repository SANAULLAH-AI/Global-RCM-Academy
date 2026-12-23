import type { ReactNode } from 'react';

export interface DataTableColumn<T> {
  key: string;
  header: string;
  align?: 'left' | 'right';
  className?: string;
  render: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  caption?: string;
  emptyContent?: ReactNode;
}

export function DataTable<T>({ columns, rows, rowKey, caption, emptyContent }: DataTableProps<T>) {
  if (rows.length === 0 && emptyContent) {
    return <>{emptyContent}</>;
  }

  return (
    <div className="w-full overflow-x-auto rounded-lg border border-[#E2E8F0] bg-white">
      <table className="w-full border-collapse text-left text-sm">
        {caption && (
          <caption className="px-4 py-2.5 text-left text-xs text-[#64748B] border-b border-[#E2E8F0] bg-[#F8FAFC]">
            {caption}
          </caption>
        )}
        <thead>
          <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                className={`px-4 py-3 text-xs font-semibold text-[#334155] whitespace-nowrap ${
                  col.align === 'right' ? 'text-right' : 'text-left'
                } ${col.className ?? ''}`}
              >
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#EDF2F7]">
          {rows.map((row) => (
            <tr key={rowKey(row)} className="hover:bg-[#F8FAFC] transition-colors">
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={`px-4 py-3 text-[#334155] align-top ${
                    col.align === 'right' ? 'text-right tabular-nums' : 'text-left'
                  } ${col.className ?? ''}`}
                >
                  {col.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
