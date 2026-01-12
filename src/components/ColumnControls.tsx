/**
 * Column Controls Component - Modern Design
 * Provides UI for hiding/showing columns and resetting table state
 */

import { useState, useRef, useEffect } from 'react';
import { Columns, RotateCcw, ChevronDown, Eye, EyeOff } from 'lucide-react';
import type { ColumnConfig, ColumnKey } from '../types';

interface ColumnControlsProps {
  visibleColumns: ColumnConfig[];
  allColumns: ColumnConfig[];
  hiddenColumns: Set<ColumnKey>;
  onToggleColumn: (columnKey: ColumnKey) => void;
  onShowAllColumns: () => void;
  onReset: () => void;
}

export function ColumnControls({
  visibleColumns,
  allColumns,
  hiddenColumns,
  onToggleColumn,
  onShowAllColumns,
  onReset,
}: ColumnControlsProps) {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    if (isDropdownOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isDropdownOpen]);

  const hiddenCount = hiddenColumns.size;

  return (
    <div className="bg-white border-b-2 border-slate-200 px-6 py-3 shadow-sm">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Column Visibility Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="modern-button"
            >
              <Columns className="w-4 h-4 text-gray-600" />
              <span className="font-semibold">Columns</span>
              {hiddenCount > 0 && (
                <span className="modern-badge badge-blue !py-0 !px-2 !text-xs">
                  {hiddenCount} hidden
                </span>
              )}
              <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isDropdownOpen && (
              <div className="absolute top-full left-0 mt-2 w-72 bg-white border-2 border-slate-200 rounded-xl shadow-2xl z-50 animate-fadeIn">
                <div className="p-3">
                  <div className="flex items-center justify-between px-3 py-2 mb-2 bg-slate-50 rounded-lg">
                    <div className="flex items-center gap-2">
                      <Eye className="w-4 h-4 text-slate-600" />
                      <span className="text-sm font-bold text-slate-700">
                        Show/Hide Columns
                      </span>
                    </div>
                    {hiddenCount > 0 && (
                      <button
                        onClick={onShowAllColumns}
                        className="text-xs text-blue-600 hover:text-blue-800 font-bold transition-colors"
                      >
                        Show All
                      </button>
                    )}
                  </div>
                  <div className="max-h-96 overflow-y-auto space-y-1">
                    {allColumns.map((col) => {
                      const isHidden = hiddenColumns.has(col.key);
                      const isDisabled = !col.hideable;

                      return (
                        <label
                          key={col.key}
                          className={`
                            flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer
                            transition-all duration-200
                            ${
                              isDisabled
                                ? 'opacity-50 cursor-not-allowed bg-slate-50'
                                : 'hover:bg-slate-50 active:scale-98'
                            }
                          `}
                        >
                          <input
                            type="checkbox"
                            checked={!isHidden}
                            disabled={isDisabled}
                            onChange={() => !isDisabled && onToggleColumn(col.key)}
                            className="modern-checkbox"
                          />
                          <div className="flex items-center gap-2 flex-1">
                            {!isHidden ? (
                              <Eye className="w-4 h-4 text-blue-600" />
                            ) : (
                              <EyeOff className="w-4 h-4 text-gray-400" />
                            )}
                            <span className="text-sm font-semibold text-slate-700">
                              {col.label}
                              {isDisabled && (
                                <span className="ml-1 text-xs text-slate-500 font-normal">
                                  (required)
                                </span>
                              )}
                            </span>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Info Text */}
            <div className="modern-badge badge-blue">
              <Eye className="w-3.5 h-3.5" />
              <span>
                {visibleColumns.length} of {allColumns.length} columns
              </span>
            </div>
        </div>

        {/* Reset Button */}
        <button
          onClick={onReset}
          className="modern-button hover:!border-red-300 hover:!bg-red-50 group"
        >
          <RotateCcw className="w-4 h-4 text-gray-600 group-hover:text-red-600 group-hover:rotate-180 transition-all duration-300" />
          <span className="font-semibold group-hover:text-red-700">Reset View</span>
        </button>
      </div>
    </div>
  );
}
