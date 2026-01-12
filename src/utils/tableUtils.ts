/**
 * Table manipulation utilities
 */

import type { BOMItem, ColumnKey, ColumnConfig, SortOrder } from '../types';

/**
 * Base column configurations (non-supplier columns)
 */
const BASE_COLUMNS: ColumnConfig[] = [
  {
    key: 'itemCode',
    label: 'Item Code',
    sortable: true,
    hideable: false, // Primary identifier, cannot hide
    freezable: true,
    isSupplier: false,
  },
  {
    key: 'material',
    label: 'Material',
    sortable: true,
    hideable: true,
    freezable: true,
    isSupplier: false,
  },
  {
    key: 'quantity',
    label: 'Quantity',
    sortable: true,
    hideable: true,
    freezable: true,
    isSupplier: false,
  },
  {
    key: 'estimatedRate',
    label: 'Estimated Rate',
    sortable: true,
    hideable: true,
    freezable: true,
    isSupplier: false,
  },
];

/**
 * Generate dynamic column configurations based on data
 * @param data - Array of BOM items
 * @returns Array of column configurations
 */
export function generateColumnConfigs(data: BOMItem[]): ColumnConfig[] {
  const columns: ColumnConfig[] = [...BASE_COLUMNS];
  
  if (data.length === 0) return columns;
  
  // Get number of suppliers from first item
  const supplierCount = data[0].supplierRates?.length || 0;
  
  // Generate supplier columns dynamically
  for (let i = 0; i < supplierCount; i++) {
    columns.push({
      key: `supplier${i + 1}` as ColumnKey,
      label: `Supplier ${i + 1}`,
      sortable: true,
      hideable: true,
      freezable: false,
      isSupplier: true,
      supplierIndex: i,
    });
  }
  
  return columns;
}

/**
 * Default column configurations (for backward compatibility)
 */
export const COLUMN_CONFIGS = generateColumnConfigs([]);

/**
 * Get value from BOM item by column key
 * @param item - BOM item
 * @param key - Column key
 * @returns Value of the column
 */
function getColumnValue(item: BOMItem, key: ColumnKey): string | number | null | undefined {
  return item[key];
}

/**
 * Sort BOM items by column
 * @param items - Array of BOM items
 * @param columnKey - Column to sort by
 * @param order - Sort order
 * @returns Sorted array of BOM items
 */
export function sortItems(
  items: BOMItem[],
  columnKey: ColumnKey | null,
  order: SortOrder
): BOMItem[] {
  if (!columnKey || !order) {
    return items;
  }

  return [...items].sort((a, b) => {
    const aValue = getColumnValue(a, columnKey);
    const bValue = getColumnValue(b, columnKey);

    // Handle null values - push to end
    if (aValue === null && bValue === null) return 0;
    if (aValue === null) return 1;
    if (bValue === null) return -1;

    // Compare values
    let comparison = 0;

    if (typeof aValue === 'string' && typeof bValue === 'string') {
      comparison = aValue.localeCompare(bValue);
    } else if (typeof aValue === 'number' && typeof bValue === 'number') {
      comparison = aValue - bValue;
    }

    return order === 'asc' ? comparison : -comparison;
  });
}

/**
 * Get next sort order in cycle: null -> asc -> desc -> null
 * @param currentOrder - Current sort order
 * @returns Next sort order
 */
export function getNextSortOrder(currentOrder: SortOrder): SortOrder {
  if (currentOrder === null) return 'asc';
  if (currentOrder === 'asc') return 'desc';
  return null;
}

/**
 * Get visible columns based on hidden columns set
 * @param hiddenColumns - Set of hidden column keys
 * @param allColumns - All column configurations (defaults to COLUMN_CONFIGS)
 * @returns Array of visible column configs
 */
export function getVisibleColumns(hiddenColumns: Set<ColumnKey>, allColumns?: ColumnConfig[]): ColumnConfig[] {
  const columns = allColumns || COLUMN_CONFIGS;
  return columns.filter((col) => !hiddenColumns.has(col.key));
}

/**
 * Get supplier columns that have at least one non-null value in the dataset
 * @param items - Array of BOM items
 * @returns Array of supplier column keys that have data
 */
export function getActiveSupplierColumns(items: BOMItem[]): ColumnKey[] {
  const supplierColumns: ColumnKey[] = [
    'supplier1',
    'supplier2',
    'supplier3',
    'supplier4',
    'supplier5',
  ];

  return supplierColumns.filter((col) => {
    return items.some((item) => item[col] !== null);
  });
}

/**
 * Get all supplier rates for a row (non-null values only)
 * @param item - BOM item
 * @returns Array of supplier rates
 */
export function getSupplierRates(item: BOMItem): number[] {
  const rates: number[] = [];

  if (item.supplier1 !== null && item.supplier1 !== undefined) rates.push(item.supplier1);
  if (item.supplier2 !== null && item.supplier2 !== undefined) rates.push(item.supplier2);
  if (item.supplier3 !== null && item.supplier3 !== undefined) rates.push(item.supplier3);
  if (item.supplier4 !== null && item.supplier4 !== undefined) rates.push(item.supplier4);
  if (item.supplier5 !== null && item.supplier5 !== undefined) rates.push(item.supplier5);

  return rates;
}

/**
 * Calculate min and max supplier rates for a row
 * @param item - BOM item
 * @returns Object with min and max rates, or null if no rates available
 */
export function getMinMaxRates(item: BOMItem): { min: number; max: number } | null {
  const rates = getSupplierRates(item);

  if (rates.length === 0) {
    return null;
  }

  return {
    min: Math.min(...rates),
    max: Math.max(...rates),
  };
}

