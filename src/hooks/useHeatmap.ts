/**
 * Custom hook for calculating heatmap colors
 */

import { useMemo } from 'react';
import type { BOMItem, RowHeatmap } from '../types';
import { calculateHeatmapColor } from '../utils/colorUtils';
import { getMinMaxRates } from '../utils/tableUtils';

/**
 * Calculate heatmap colors for a single row
 * @param item - BOM item
 * @returns RowHeatmap with colors for each supplier
 */
export function useRowHeatmap(item: BOMItem): RowHeatmap {
  return useMemo(() => {
    const minMaxRates = getMinMaxRates(item);

    // If no rates available, return null colors
    if (!minMaxRates) {
      return {
        supplier1: null,
        supplier2: null,
        supplier3: null,
        supplier4: null,
        supplier5: null,
      };
    }

    const { min, max } = minMaxRates;

    return {
      supplier1: calculateHeatmapColor(item.supplier1 ?? null, min, max),
      supplier2: calculateHeatmapColor(item.supplier2 ?? null, min, max),
      supplier3: calculateHeatmapColor(item.supplier3 ?? null, min, max),
      supplier4: calculateHeatmapColor(item.supplier4 ?? null, min, max),
      supplier5: calculateHeatmapColor(item.supplier5 ?? null, min, max),
    };
  }, [item]);
}

/**
 * Calculate heatmap colors for all rows - supports dynamic suppliers
 * @param items - Array of BOM items
 * @returns Map of item codes to their heatmap colors
 */
export function useTableHeatmap(items: BOMItem[]): Map<string, RowHeatmap> {
  return useMemo(() => {
    const heatmapMap = new Map<string, RowHeatmap>();

    items.forEach((item) => {
      const minMaxRates = getMinMaxRates(item);
      const rowHeatmap: RowHeatmap = {};

      if (!minMaxRates || !item.supplierRates) {
        // Create empty heatmap for this row
        item.supplierRates?.forEach((_, index) => {
          rowHeatmap[`supplier${index + 1}`] = null;
        });
        heatmapMap.set(item.itemCode, rowHeatmap);
        return;
      }

      const { min, max } = minMaxRates;

      // Calculate heatmap for each supplier rate
      item.supplierRates.forEach((rate, index) => {
        rowHeatmap[`supplier${index + 1}`] = calculateHeatmapColor(rate ?? null, min, max);
      });

      heatmapMap.set(item.itemCode, rowHeatmap);
    });

    return heatmapMap;
  }, [items]);
}

