/**
 * Table Header Component - Modern Design
 * Renders column headers with sort, freeze controls using Lucide icons
 */

import { ArrowUpDown, ArrowUp, ArrowDown, Pin, PinOff } from 'lucide-react';
import type { ColumnConfig, ColumnKey, SortOrder } from '../types';

interface TableHeaderProps {
  columns: ColumnConfig[];
  sortColumn: ColumnKey | null;
  sortOrder: SortOrder;
  frozenColumnIndex: number;
  frozenWidths: number[];
  onSort: (columnKey: ColumnKey) => void;
  onFreeze: (columnIndex: number) => void;
}

export function TableHeader({
  columns,
  sortColumn,
  sortOrder,
  frozenColumnIndex,
  frozenWidths,
  onSort,
  onFreeze,
}: TableHeaderProps) {
  const getSortIcon = (columnKey: ColumnKey) => {
    if (sortColumn !== columnKey) {
      return <ArrowUpDown className="w-4 h-4 text-gray-400" />;
    }

    if (sortOrder === 'asc') {
      return <ArrowUp className="w-4 h-4 text-blue-600" />;
    }

    return <ArrowDown className="w-4 h-4 text-blue-600" />;
  };

  return (
    <thead className="bg-gray-50 border-b-2 border-gray-300">
      <tr>
        {columns.map((col, index) => {
          const isFrozen = index <= frozenColumnIndex;
          const frozenStyle = isFrozen
            ? {
                position: 'sticky' as const,
                left: `${frozenWidths[index]}px`,
                zIndex: 110,
              }
            : {};

          return (
            <th
              key={col.key}
              style={frozenStyle}
              className={`
                px-4 py-3 text-left text-xs font-extrabold uppercase tracking-wide border-r border-gray-200
                transition-all duration-200
                ${isFrozen 
                  ? 'frozen-header text-indigo-900 animate-pulse-soft' 
                  : 'bg-gray-50 text-gray-700'
                }
                ${col.isSupplier ? 'text-center' : ''}
              `}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  {isFrozen && (
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse-scale"></div>
                  )}
                  <span className="truncate">{col.label}</span>
                </div>
                <div className="flex items-center gap-1">
                  {/* Sort Button */}
                  {col.sortable && (
                    <button
                      onClick={() => onSort(col.key)}
                      className="icon-button !w-7 !h-7 !border-0 hover:bg-blue-50"
                      title={`Sort by ${col.label}`}
                      aria-label={`Sort by ${col.label}`}
                    >
                      {getSortIcon(col.key)}
                    </button>
                  )}

                  {/* Freeze Button */}
                  {col.freezable && (
                    <button
                      onClick={() => onFreeze(index)}
                      className={`
                        icon-button !w-7 !h-7 transition-all duration-300
                        ${isFrozen 
                          ? 'active animate-pulse-scale' 
                          : '!border-0 hover:bg-blue-50'
                        }
                      `}
                      title={isFrozen ? '📌 Click to Unfreeze' : '📌 Click to Freeze Column'}
                      aria-label={isFrozen ? 'Unfreeze column' : 'Freeze column'}
                    >
                      {isFrozen ? (
                        <PinOff className="w-4 h-4" />
                      ) : (
                        <Pin className="w-4 h-4" />
                      )}
                    </button>
                  )}
                </div>
              </div>
            </th>
          );
        })}
      </tr>
    </thead>
  );
}
