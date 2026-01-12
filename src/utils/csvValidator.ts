/**
 * CSV validation utilities
 */

import type { CSVRow, BOMItem, ValidationError } from '../types';

/**
 * Required CSV headers (non-supplier columns)
 */
export const REQUIRED_HEADERS = [
  'Item Code',
  'Material',
  'Quantity',
  'Estimated Rate',
];

/**
 * Validate CSV headers - checks for required fields and at least one supplier
 * @param headers - Array of header strings from CSV
 * @returns Array of missing headers
 */
export function validateHeaders(headers: string[]): string[] {
  const missingHeaders: string[] = [];

  // Check required headers
  for (const required of REQUIRED_HEADERS) {
    if (!headers.includes(required)) {
      missingHeaders.push(required);
    }
  }

  // Check for at least one supplier column
  const hasSupplier = headers.some(h => h.match(/Supplier \d+ \(Rate\)/));
  if (!hasSupplier) {
    missingHeaders.push('At least one Supplier column (e.g., "Supplier 1 (Rate)")');
  }

  return missingHeaders;
}

/**
 * Get supplier column count from headers
 * @param headers - Array of header strings
 * @returns Number of supplier columns found
 */
export function getSupplierCount(headers: string[]): number {
  return headers.filter(h => h.match(/Supplier \d+ \(Rate\)/)).length;
}

/**
 * Parse a numeric value from string, handling empty/invalid values
 * @param value - String value to parse
 * @returns Parsed number or null if invalid
 */
function parseNumericValue(value: string): number | null {
  if (!value || value.trim() === '') {
    return null;
  }

  const parsed = parseFloat(value);
  return isNaN(parsed) ? null : parsed;
}

/**
 * Transform raw CSV row to BOMItem - supports dynamic supplier columns
 * @param row - Raw CSV row
 * @param rowIndex - Row index for error reporting
 * @param errors - Array to collect validation errors
 * @param headers - All CSV headers to detect supplier columns
 * @returns Transformed BOMItem or null if critical fields are missing
 */
export function transformCSVRow(
  row: CSVRow,
  rowIndex: number,
  errors: ValidationError[],
  headers?: string[]
): BOMItem | null {
  // Validate required fields
  if (!row['Item Code'] || row['Item Code'].trim() === '') {
    errors.push({
      row: rowIndex,
      column: 'Item Code',
      message: 'Item Code is required',
    });
    return null;
  }

  if (!row['Material'] || row['Material'].trim() === '') {
    errors.push({
      row: rowIndex,
      column: 'Material',
      message: 'Material is required',
    });
    return null;
  }

  // Parse numeric fields
  const quantity = parseNumericValue(row['Quantity']);
  const estimatedRate = parseNumericValue(row['Estimated Rate']);

  if (quantity === null) {
    errors.push({
      row: rowIndex,
      column: 'Quantity',
      message: 'Invalid quantity value',
    });
  }

  if (estimatedRate === null) {
    errors.push({
      row: rowIndex,
      column: 'Estimated Rate',
      message: 'Invalid estimated rate value',
    });
  }

  // If critical numeric fields are invalid, skip row
  if (quantity === null || estimatedRate === null) {
    return null;
  }

  // Parse supplier rates dynamically (find all supplier columns)
  const supplierRates: (number | null)[] = [];
  const supplierHeaders = headers?.filter(h => h.match(/Supplier \d+ \(Rate\)/)) || 
    Object.keys(row).filter(h => h.match(/Supplier \d+ \(Rate\)/));
  
  // Sort supplier headers by number
  supplierHeaders.sort((a, b) => {
    const numA = parseInt(a.match(/Supplier (\d+)/)?.[1] || '0');
    const numB = parseInt(b.match(/Supplier (\d+)/)?.[1] || '0');
    return numA - numB;
  });

  supplierHeaders.forEach(header => {
    supplierRates.push(parseNumericValue(row[header]));
  });

  // Keep backward compatibility with first 5 suppliers
  const [supplier1, supplier2, supplier3, supplier4, supplier5] = supplierRates;

  return {
    itemCode: row['Item Code'].trim(),
    material: row['Material'].trim(),
    quantity,
    estimatedRate,
    supplierRates,
    supplier1: supplier1 || null,
    supplier2: supplier2 || null,
    supplier3: supplier3 || null,
    supplier4: supplier4 || null,
    supplier5: supplier5 || null,
  };
}

/**
 * Validate file size
 * @param file - File to validate
 * @returns Error message if file is too large, null otherwise
 */
export function validateFileSize(file: File): string | null {
  const MAX_SIZE = 10 * 1024 * 1024; // 10MB

  if (file.size > MAX_SIZE) {
    return `File size (${(file.size / 1024 / 1024).toFixed(2)}MB) exceeds maximum allowed size of 10MB`;
  }

  return null;
}

/**
 * Validate file type
 * @param file - File to validate
 * @returns Error message if file type is invalid, null otherwise
 */
export function validateFileType(file: File): string | null {
  const validExtensions = ['.csv'];
  const fileName = file.name.toLowerCase();

  const isValid = validExtensions.some((ext) => fileName.endsWith(ext));

  if (!isValid) {
    return 'Invalid file type. Please upload a CSV file.';
  }

  return null;
}

