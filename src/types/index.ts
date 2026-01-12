/**
 * Type definitions for Bill of Materials CSV Viewer
 */

/**
 * Represents a single line item from the Bill of Materials CSV
 */
export interface BOMItem {
  itemCode: string;
  material: string;
  quantity: number;
  estimatedRate: number;
  supplierRates: (number | null)[];  // Dynamic array for any number of suppliers
  // Keep legacy fields for backward compatibility
  supplier1?: number | null;
  supplier2?: number | null;
  supplier3?: number | null;
  supplier4?: number | null;
  supplier5?: number | null;
}

/**
 * Raw CSV row as parsed from file (before transformation)
 */
export interface CSVRow {
  'Item Code': string;
  'Material': string;
  'Quantity': string;
  'Estimated Rate': string;
  [key: string]: string;  // Dynamic supplier columns
}

/**
 * Represents a supplier rate with metadata
 */
export interface SupplierRate {
  supplierId: number;
  rate: number | null;
  percentageDiff: number | null;
}

/**
 * Sort order for table columns
 */
export type SortOrder = 'asc' | 'desc' | null;

/**
 * Column identifier for the table
 */
export type ColumnKey = 
  | 'itemCode'
  | 'material'
  | 'quantity'
  | 'estimatedRate'
  | 'supplier1'
  | 'supplier2'
  | 'supplier3'
  | 'supplier4'
  | 'supplier5';

/**
 * Column metadata including display name and properties
 */
export interface ColumnConfig {
  key: ColumnKey;
  label: string;
  sortable: boolean;
  hideable: boolean;
  freezable: boolean;
  isSupplier: boolean;
  supplierIndex?: number; // Index 0-4 for supplier columns
}

/**
 * Table state including sorting, freezing, and column visibility
 */
export interface TableState {
  sortColumn: ColumnKey | null;
  sortOrder: SortOrder;
  frozenColumnIndex: number; // Index of last frozen column (-1 means none)
  hiddenColumns: Set<ColumnKey>;
}

/**
 * Heatmap color representation
 */
export interface HeatmapColor {
  backgroundColor: string;
  textColor: string;
}

/**
 * Result of heatmap calculation for a row
 */
export interface RowHeatmap {
  [key: string]: HeatmapColor | null;  // Dynamic supplier heatmap colors
}

/**
 * CSV parsing result
 */
export interface ParseResult {
  data: BOMItem[];
  errors: string[];
}

/**
 * Validation error details
 */
export interface ValidationError {
  row: number;
  column: string;
  message: string;
}

