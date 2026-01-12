/**
 * Table Row Component - Modern Design  
 * Renders individual rows with heatmap coloring and percentage differences
 */

import type { BOMItem, ColumnConfig, RowHeatmap } from '../types';
import { calculatePercentageDiff } from '../utils/colorUtils';

interface TableRowProps {
  item: BOMItem;
  columns: ColumnConfig[];
  heatmap: RowHeatmap | null;
  frozenColumnIndex: number;
  frozenWidths: number[];
}

export function TableRow({
  item,
  columns,
  heatmap,
  frozenColumnIndex,
  frozenWidths,
}: TableRowProps) {
  const renderCell = (col: ColumnConfig) => {
    const isFrozen = columns.indexOf(col) <= frozenColumnIndex;
    const frozenStyle = isFrozen
      ? {
          position: 'sticky' as const,
          left: `${frozenWidths[columns.indexOf(col)]}px`,
          zIndex: 100,
        }
      : {};

    const baseClassName = `
      px-4 py-3 text-sm border-r border-gray-200 transition-all duration-200
      ${isFrozen ? 'frozen-column' : 'bg-white'}
    `;

    // Item Code
    if (col.key === 'itemCode') {
      return (
        <td key={col.key} style={frozenStyle} className={`${baseClassName} font-bold text-gray-900`}>
          {item.itemCode}
        </td>
      );
    }

    // Material
    if (col.key === 'material') {
      return (
        <td key={col.key} style={frozenStyle} className={`${baseClassName} text-gray-700`}>
          {item.material}
        </td>
      );
    }

    // Quantity
    if (col.key === 'quantity') {
      return (
        <td key={col.key} style={frozenStyle} className={`${baseClassName} text-right font-semibold text-gray-800`}>
          {item.quantity.toLocaleString()}
        </td>
      );
    }

    // Estimated Rate
    if (col.key === 'estimatedRate') {
      return (
        <td key={col.key} style={frozenStyle} className={`${baseClassName} text-right font-bold text-gray-900`}>
          ${item.estimatedRate.toFixed(2)}
        </td>
      );
    }

    // Supplier columns
    if (col.isSupplier && col.supplierIndex !== undefined) {
      const rate = item.supplierRates?.[col.supplierIndex];
      const heatmapColor = heatmap?.[col.key];

      if (!rate || rate === 0) {
        return (
          <td
            key={col.key}
            className={`${baseClassName} text-center text-gray-400 italic bg-gray-50`}
          >
            N/A
          </td>
        );
      }

      // Calculate percentage difference
      const percentDiff = calculatePercentageDiff(rate, item.estimatedRate);
      const isAbove = percentDiff !== null && percentDiff > 0;
      const isBelow = percentDiff !== null && percentDiff < 0;

      // Apply heatmap background
      const cellStyle = heatmapColor
        ? { background: heatmapColor.backgroundColor, color: heatmapColor.textColor }
        : {};

      return (
        <td
          key={col.key}
          className={`${baseClassName} text-center group hover:shadow-lg hover:scale-105`}
          style={cellStyle}
        >
          <div className="flex flex-col items-center gap-1">
            <div className="text-base font-bold">
              ${rate.toFixed(2)}
            </div>
            {percentDiff !== null && (
              <div
                className={`
                  text-xs font-bold tracking-tight px-2 py-0.5 rounded-full
                  ${isAbove ? 'text-red-700 bg-red-100/80' : ''}
                  ${isBelow ? 'text-green-700 bg-green-100/80' : ''}
                  ${!isAbove && !isBelow ? 'text-gray-600 bg-gray-100/80' : ''}
                  group-hover:scale-110 transition-transform duration-200
                `}
              >
                {isAbove ? '↑' : isBelow ? '↓' : '='} {Math.abs(percentDiff).toFixed(2)}%
              </div>
            )}
          </div>
        </td>
      );
    }

    return null;
  };

  return (
    <tr className="hover:bg-slate-50 transition-colors duration-150 group">
      {columns.map((col) => renderCell(col))}
    </tr>
  );
}
