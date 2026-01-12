/**
 * Custom hook for parsing CSV files
 */

import { useState, useCallback } from 'react';
import Papa from 'papaparse';
import type { BOMItem, CSVRow, ParseResult, ValidationError } from '../types';
import {
  validateHeaders,
  transformCSVRow,
  validateFileSize,
  validateFileType,
} from '../utils/csvValidator';

export function useCSVParser() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Parse CSV file and transform to BOMItem array
   */
  const parseFile = useCallback(
    (file: File): Promise<ParseResult> => {
      return new Promise((resolve) => {
        setIsLoading(true);
        setError(null);

        // Validate file type
        const typeError = validateFileType(file);
        if (typeError) {
          setError(typeError);
          setIsLoading(false);
          resolve({ data: [], errors: [typeError] });
          return;
        }

        // Validate file size
        const sizeError = validateFileSize(file);
        if (sizeError) {
          setError(sizeError);
          setIsLoading(false);
          resolve({ data: [], errors: [sizeError] });
          return;
        }

        // Parse CSV using PapaParse
        Papa.parse<CSVRow>(file, {
          header: true,
          skipEmptyLines: true,
          transformHeader: (header) => header.trim(),
          complete: (results) => {
            const errors: string[] = [];
            const validationErrors: ValidationError[] = [];

            // Check if file is empty
            if (results.data.length === 0) {
              const emptyError = 'CSV file is empty';
              setError(emptyError);
              setIsLoading(false);
              resolve({ data: [], errors: [emptyError] });
              return;
            }

            // Validate headers
            const missingHeaders = validateHeaders(results.meta.fields || []);
            if (missingHeaders.length > 0) {
              const headerError = `Missing required headers: ${missingHeaders.join(', ')}`;
              errors.push(headerError);
              setError(headerError);
              setIsLoading(false);
              resolve({ data: [], errors });
              return;
            }

            // Transform rows to BOMItem
            const bomItems: BOMItem[] = [];
            const headers = results.meta.fields || [];

            results.data.forEach((row, index) => {
              const item = transformCSVRow(row, index + 2, validationErrors, headers); // +2 for 1-based index and header row
              if (item) {
                bomItems.push(item);
              }
            });

            // Collect validation errors
            if (validationErrors.length > 0) {
              validationErrors.forEach((ve) => {
                errors.push(`Row ${ve.row}, Column "${ve.column}": ${ve.message}`);
              });
            }

            // Check if we have any valid data
            if (bomItems.length === 0) {
              const noDataError = 'No valid data rows found in CSV file';
              errors.push(noDataError);
              setError(noDataError);
            }

            setIsLoading(false);
            resolve({ data: bomItems, errors });
          },
          error: (error) => {
            const parseError = `Failed to parse CSV: ${error.message}`;
            setError(parseError);
            setIsLoading(false);
            resolve({ data: [], errors: [parseError] });
          },
        });
      });
    },
    []
  );

  return {
    parseFile,
    isLoading,
    error,
  };
}

