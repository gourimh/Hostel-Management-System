import React from 'react';
import { ChevronUp, ChevronDown, Inbox } from 'lucide-react';

const Table = ({
  columns,
  data,
  loading = false,
  emptyMessage = 'No data available',
  onSort,
  sortBy,
  sortOrder,
}) => {
  if (loading) {
    return (
      <div className="space-y-4">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-12 bg-slate-100 rounded-lg skeleton" />
        ))}
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4 border border-dashed border-slate-300 rounded-xl bg-slate-50/50">
        <div className="bg-white p-4 rounded-full shadow-sm border border-slate-100 mb-4 text-slate-400">
          <Inbox size={32} strokeWidth={1.5} />
        </div>
        <h3 className="text-slate-900 font-medium mb-1">No results found</h3>
        <p className="text-slate-500 text-sm text-center max-w-sm">{emptyMessage}</p>
      </div>
    );
  }

  const handleSort = (key) => {
    if (onSort) {
      const newOrder =
        sortBy === key && sortOrder === 'asc' ? 'desc' : 'asc';
      onSort(key, newOrder);
    }
  };

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 shadow-sm">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50 border-b border-slate-200">
            {columns.map((col) => (
              <th
                key={col.key}
                className="px-6 py-3.5 text-xs font-semibold text-slate-500 uppercase tracking-wider cursor-pointer hover:bg-slate-100 transition-colors whitespace-nowrap"
                onClick={() => col.sortable && handleSort(col.key)}
              >
                <div className="flex items-center gap-1.5">
                  {col.label}
                  {col.sortable && (
                    <div className="flex flex-col opacity-50 text-slate-400">
                      {sortBy === col.key ? (
                        sortOrder === 'asc' ? <ChevronUp size={14} className="text-primary opacity-100" /> : <ChevronDown size={14} className="text-primary opacity-100" />
                      ) : (
                        <ChevronDown size={14} />
                      )}
                    </div>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-slate-100">
          {data.map((row, index) => (
            <tr key={index} className="table-row group">
              {columns.map((col) => (
                <td key={col.key} className="px-6 py-4 text-sm text-slate-700 whitespace-nowrap group-hover:text-slate-900 transition-colors">
                  {col.render ? col.render(row[col.key], row) : row[col.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
