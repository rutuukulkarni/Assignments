/**
 * Page 2: Data Table Component - Modern Design
 * Main table with heatmap visualization and advanced features
 */

import { useLocation, useNavigate } from 'react-router-dom';
import { useEffect, useMemo } from 'react';
import { ZoomIn, ZoomOut, RotateCcw, Upload, Info } from 'lucide-react';
import type { BOMItem } from '../types';
import { useTableFeatures } from '../hooks/useTableFeatures';
import { useTableHeatmap } from '../hooks/useHeatmap';
import { TableHeader } from './TableHeader';
import { TableRow } from './TableRow';
import { ColumnControls } from './ColumnControls';

export function DataTable() {
  const location = useLocation();
  const navigate = useNavigate();
  const data = location.state?.data as BOMItem[] | undefined;

  const columnWidths = new Map<string, number>();

  // Redirect if no data
  useEffect(() => {
    if (!data || data.length === 0) {
      navigate('/');
    }
  }, [data, navigate]);

  // Table features hook
  const {
    tableState,
    sortedData,
    visibleColumns,
    allColumns,
    handleSort,
    handleFreeze,
    handleToggleColumn,
    handleShowAllColumns,
    handleReset,
  } = useTableFeatures(data || []);

  // Heatmap calculation
  const heatmapMap = useTableHeatmap(sortedData);

  // Calculate cumulative widths for frozen columns
  const frozenWidths = useMemo(() => {
    const widths: number[] = [];
    let cumulative = 0;

    visibleColumns.forEach((col, index) => {
      const width = columnWidths.get(col.key) || 150;
      widths.push(cumulative);
      cumulative += width;

      if (index === tableState.frozenColumnIndex) {
        return;
      }
    });

    return widths;
  }, [visibleColumns, tableState.frozenColumnIndex, columnWidths]);

  if (!data || data.length === 0) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 border-b-2 border-slate-900 shadow-xl">
        <div className="max-w-full px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 animate-fadeIn">
              <div className="p-2 bg-white/10 rounded-xl backdrop-blur-sm">
                <Info className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white flex items-center gap-2">
                  Bill of Materials Analysis
                </h1>
                <p className="text-sm text-slate-300 font-medium mt-0.5">
                  {sortedData.length} items • Interactive Analysis Dashboard
                </p>
              </div>
            </div>
            <button
              onClick={() => navigate('/')}
              className="modern-button !bg-white/10 !border-white/20 text-white hover:!bg-white/20 backdrop-blur-sm"
            >
              <Upload className="w-4 h-4" />
              <span>Upload New File</span>
            </button>
          </div>
        </div>
      </div>

      {/* Freeze Feature Demo Banner */}
      {tableState.frozenColumnIndex === -1 && (
        <div className="px-6 pt-6 animate-fadeIn">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-l-4 border-blue-500 rounded-lg p-4 shadow-md">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <Info className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h3 className="text-base font-bold text-blue-900 mb-1">💡 Try the Freeze Feature!</h3>
                <p className="text-sm text-blue-800">
                  Click the <strong>pin icon (📌)</strong> in any column header to freeze columns while scrolling horizontally.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Freeze Active Banner */}
      {tableState.frozenColumnIndex >= 0 && (
        <div className="px-6 pt-4 animate-fadeIn">
          <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-l-4 border-green-500 rounded-lg p-4 shadow-md">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-green-100 rounded-lg animate-pulse-scale">
                <Info className="w-5 h-5 text-green-600" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-base text-green-900">✅ Freeze Mode Active!</p>
                <p className="text-green-800 text-sm">
                  Columns up to "{visibleColumns[tableState.frozenColumnIndex]?.label}" are frozen. 
                  Scroll horizontally to see them stay in place!
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Controls Section */}
      <ColumnControls
        visibleColumns={visibleColumns}
        allColumns={allColumns}
        hiddenColumns={tableState.hiddenColumns}
        onToggleColumn={handleToggleColumn}
        onShowAllColumns={handleShowAllColumns}
        onReset={handleReset}
      />

      {/* Table Section */}
      <div className="px-6 py-4">
        <div className="bg-white rounded-xl shadow-xl overflow-hidden border-2 border-slate-200 animate-fadeIn">
          {/* Table Toolbar */}
          <div className="bg-slate-50 border-b-2 border-slate-200 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button className="icon-button tooltip" data-tooltip="Zoom In">
                <ZoomIn className="w-4 h-4 text-gray-600" />
              </button>
              <button className="icon-button tooltip" data-tooltip="Zoom Out">
                <ZoomOut className="w-4 h-4 text-gray-600" />
              </button>
              <button className="icon-button tooltip" data-tooltip="Reset Zoom">
                <RotateCcw className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            <div className="modern-badge badge-blue">
              {sortedData.length} items loaded
            </div>
          </div>
          
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse">
              <TableHeader
                columns={visibleColumns}
                sortColumn={tableState.sortColumn}
                sortOrder={tableState.sortOrder}
                frozenColumnIndex={tableState.frozenColumnIndex}
                frozenWidths={frozenWidths}
                onSort={handleSort}
                onFreeze={handleFreeze}
              />
              <tbody className="bg-white divide-y divide-gray-200">
                {sortedData.map((item) => (
                  <TableRow
                    key={item.itemCode}
                    item={item}
                    columns={visibleColumns}
                    heatmap={heatmapMap.get(item.itemCode) || null}
                    frozenColumnIndex={tableState.frozenColumnIndex}
                    frozenWidths={frozenWidths}
                  />
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Legend Section */}
      <div className="px-6 pb-8">
        <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-slate-200 animate-fadeIn">
          <h2 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Info className="w-5 h-5 text-blue-600" />
            Legend & Guide
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-bold text-gray-700 mb-3">
                Heatmap Colors
              </h3>
              <div className="space-y-2">
                {[
                  { color: 'hsl(120, 80%, 85%)', label: 'Lowest rate (best value)' },
                  { color: 'hsl(60, 80%, 85%)', label: 'Mid-range rate' },
                  { color: 'hsl(0, 80%, 85%)', label: 'Highest rate (least competitive)' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div
                      className="w-16 h-8 rounded-lg border-2 border-gray-200 shadow-sm"
                      style={{ background: item.color }}
                    ></div>
                    <span className="text-sm text-gray-600 font-medium">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-bold text-gray-700 mb-3">
                Percentage Difference
              </h3>
              <div className="space-y-2">
                {[
                  { icon: '↓', color: 'text-green-700', label: 'Below estimated rate (savings)' },
                  { icon: '↑', color: 'text-red-700', label: 'Above estimated rate (higher cost)' },
                  { icon: '-', color: 'text-gray-500', label: 'No data available' },
                ].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <span className={`text-base font-bold ${item.color} w-6 text-center`}>
                      {item.icon}
                    </span>
                    <span className="text-sm text-gray-600 font-medium">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
