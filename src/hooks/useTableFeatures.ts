/**
 * Custom hook for managing table features (sort, freeze, hide)
 */

import { useState, useCallback, useMemo } from 'react';
import type { BOMItem, ColumnKey, TableState } from '../types';
import { sortItems, getNextSortOrder, getVisibleColumns, generateColumnConfigs } from '../utils/tableUtils';

export function useTableFeatures(initialData: BOMItem[]) {
  // Table state
  const [tableState, setTableState] = useState<TableState>({
    sortColumn: null,
    sortOrder: null,
    frozenColumnIndex: -1,
    hiddenColumns: new Set<ColumnKey>(),
  });

  /**
   * Handle column sort toggle
   */
  const handleSort = useCallback((columnKey: ColumnKey) => {
    setTableState((prev) => {
      const isCurrentColumn = prev.sortColumn === columnKey;
      const newOrder = isCurrentColumn
        ? getNextSortOrder(prev.sortOrder)
        : 'asc';

      return {
        ...prev,
        sortColumn: newOrder === null ? null : columnKey,
        sortOrder: newOrder,
      };
    });
  }, []);

  /**
   * Handle column freeze
   */
  const handleFreeze = useCallback((columnIndex: number) => {
    setTableState((prev) => ({
      ...prev,
      frozenColumnIndex: prev.frozenColumnIndex === columnIndex ? -1 : columnIndex,
    }));
  }, []);

  /**
   * Handle column hide/show toggle
   */
  const handleToggleColumn = useCallback((columnKey: ColumnKey) => {
    setTableState((prev) => {
      const newHiddenColumns = new Set(prev.hiddenColumns);
      if (newHiddenColumns.has(columnKey)) {
        newHiddenColumns.delete(columnKey);
      } else {
        newHiddenColumns.add(columnKey);
      }
      return {
        ...prev,
        hiddenColumns: newHiddenColumns,
      };
    });
  }, []);

  /**
   * Show all hidden columns
   */
  const handleShowAllColumns = useCallback(() => {
    setTableState((prev) => ({
      ...prev,
      hiddenColumns: new Set<ColumnKey>(),
    }));
  }, []);

  /**
   * Reset all table features
   */
  const handleReset = useCallback(() => {
    setTableState({
      sortColumn: null,
      sortOrder: null,
      frozenColumnIndex: -1,
      hiddenColumns: new Set<ColumnKey>(),
    });
  }, []);

  /**
   * Get sorted data based on current sort state
   */
  const sortedData = useMemo(() => {
    return sortItems(initialData, tableState.sortColumn, tableState.sortOrder);
  }, [initialData, tableState.sortColumn, tableState.sortOrder]);

  /**
   * Generate column configs dynamically based on data
   */
  const allColumns = useMemo(() => {
    return generateColumnConfigs(initialData);
  }, [initialData]);

  /**
   * Get visible columns based on hidden columns
   */
  const visibleColumns = useMemo(() => {
    return getVisibleColumns(tableState.hiddenColumns, allColumns);
  }, [tableState.hiddenColumns, allColumns]);

  return {
    tableState,
    sortedData,
    visibleColumns,
    allColumns,
    handleSort,
    handleFreeze,
    handleToggleColumn,
    handleShowAllColumns,
    handleReset,
  };
}

