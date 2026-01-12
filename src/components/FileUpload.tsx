/**
 * Page 1: File Upload Component - Modern Design
 * Handles CSV file selection, validation, and preview
 */

import { useState, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, FileText, CheckCircle, AlertCircle, Loader2, ArrowRight, X } from 'lucide-react';
import { useCSVParser } from '../hooks/useCSVParser';
import type { BOMItem } from '../types';

export function FileUpload() {
  const navigate = useNavigate();
  const { parseFile, isLoading, error } = useCSVParser();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [parsedData, setParsedData] = useState<BOMItem[] | null>(null);
  const [parseErrors, setParseErrors] = useState<string[]>([]);

  const handleFileSelect = useCallback(
    async (file: File) => {
      const result = await parseFile(file);
      if (result.data.length > 0) {
        setParsedData(result.data);
        setParseErrors(result.errors);
      } else {
        setParsedData(null);
        setParseErrors(result.errors);
      }
    },
    [parseFile]
  );

  const handleFileInputChange = useCallback(
    (event: React.ChangeEvent<HTMLInputElement>) => {
      const file = event.target.files?.[0];
      if (file) {
        handleFileSelect(file);
      }
    },
    [handleFileSelect]
  );

  const handleDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((event: React.DragEvent) => {
    event.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();
      setIsDragging(false);
      const file = event.dataTransfer.files[0];
      if (file) {
        handleFileSelect(file);
      }
    },
    [handleFileSelect]
  );

  const handleDropzoneClick = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleProceed = useCallback(() => {
    if (parsedData && parsedData.length > 0) {
      navigate('/table', { state: { data: parsedData } });
    }
  }, [parsedData, navigate]);

  const handleClear = useCallback(() => {
    setParsedData(null);
    setParseErrors([]);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 animate-fadeIn">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl shadow-lg mb-4">
            <FileText className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Bill of Materials Analyzer
          </h1>
          <p className="text-lg text-gray-600">
            Upload your CSV file to analyze supplier rates and optimize costs
          </p>
        </div>

        {/* Upload Area */}
        <div className="modern-card p-8 animate-fadeIn" style={{ animationDelay: '0.1s' }}>
          {!parsedData ? (
            <>
              {/* Drag and Drop Zone */}
              <div
                onClick={handleDropzoneClick}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                className={`
                  border-2 border-dashed rounded-xl p-12 text-center cursor-pointer
                  transition-all duration-300
                  ${
                    isDragging
                      ? 'border-blue-500 bg-blue-50 scale-105'
                      : 'border-gray-300 hover:border-blue-400 hover:bg-slate-50'
                  }
                `}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".csv"
                  onChange={handleFileInputChange}
                  className="hidden"
                />

                <div className="flex flex-col items-center">
                  <div className={`
                    p-4 rounded-full mb-4 transition-all duration-300
                    ${isDragging ? 'bg-blue-100 scale-110' : 'bg-slate-100'}
                  `}>
                    <Upload className={`w-8 h-8 ${isDragging ? 'text-blue-600' : 'text-gray-500'}`} />
                  </div>
                  
                  <p className="text-base font-semibold text-gray-700 mb-2">
                    {isDragging ? 'Drop your CSV file here' : 'Drop CSV file here or click to browse'}
                  </p>
                  <p className="text-sm text-gray-500">
                    Maximum file size: 10MB
                  </p>
                </div>
              </div>

              {/* Loading State */}
              {isLoading && (
                <div className="mt-8 text-center animate-fadeIn">
                  <div className="inline-flex items-center gap-3 bg-blue-50 px-6 py-4 rounded-xl">
                    <Loader2 className="w-6 h-6 text-blue-600 animate-spin" />
                    <span className="text-base font-semibold text-blue-900">
                      Parsing CSV file...
                    </span>
                  </div>
                </div>
              )}

              {/* Error Display */}
              {error && !isLoading && (
                <div className="mt-8 bg-red-50 border-2 border-red-200 rounded-xl p-5 animate-fadeIn">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <h3 className="text-base font-bold text-red-900 mb-1">
                        Error parsing CSV file
                      </h3>
                      <p className="text-sm text-red-700">{error}</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Expected Format Info */}
              <div className="mt-8 bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-6 animate-fadeIn" style={{ animationDelay: '0.2s' }}>
                <div className="flex items-start gap-3 mb-3">
                  <FileText className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <h3 className="text-base font-bold text-blue-900">
                    Expected CSV Format
                  </h3>
                </div>
                <p className="text-sm text-blue-800 mb-3 font-medium">
                  Your CSV file must contain the following columns:
                </p>
                <div className="bg-white/60 backdrop-blur-sm rounded-lg p-4 space-y-2">
                  {['Item Code', 'Material', 'Quantity', 'Estimated Rate', 'Supplier 1-5 (Rate)'].map((col, idx) => (
                    <div key={idx} className="flex items-center gap-2 text-sm text-blue-900">
                      <div className="w-1.5 h-1.5 bg-blue-500 rounded-full"></div>
                      <span className="font-semibold">{col}</span>
                    </div>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <>
              {/* Success Message */}
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-xl p-5 mb-6 animate-fadeIn">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-green-500 rounded-xl">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base font-bold text-green-900">
                      File parsed successfully!
                    </h3>
                    <p className="text-sm text-green-800 font-medium">
                      Found {parsedData.length} valid row{parsedData.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                  <button
                    onClick={handleClear}
                    className="icon-button"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Warnings */}
              {parseErrors.length > 0 && (
                <div className="bg-amber-50 border-2 border-amber-200 rounded-xl p-5 mb-6 animate-fadeIn">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                    <div className="flex-1">
                      <h3 className="text-sm font-bold text-amber-900 mb-2">
                        Warnings ({parseErrors.length})
                      </h3>
                      <div className="max-h-32 overflow-y-auto space-y-1">
                        {parseErrors.slice(0, 10).map((err, idx) => (
                          <p key={idx} className="text-xs text-amber-800">
                            {err}
                          </p>
                        ))}
                        {parseErrors.length > 10 && (
                          <p className="text-xs text-amber-800 font-semibold">
                            ... and {parseErrors.length - 10} more
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Preview Table */}
              <div className="border-2 border-gray-200 rounded-xl overflow-hidden mb-6 animate-fadeIn">
                <div className="bg-slate-50 px-4 py-2 border-b-2 border-gray-200">
                  <h3 className="text-sm font-bold text-gray-700">Preview (First 5 rows)</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                      <tr>
                        {['Item Code', 'Material', 'Quantity', 'Est. Rate'].map(header => (
                          <th key={header} className="px-4 py-2 text-left text-xs font-bold text-gray-600 uppercase">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {parsedData.slice(0, 5).map((item) => (
                        <tr key={item.itemCode} className="hover:bg-slate-50 transition-colors">
                          <td className="px-4 py-2 text-sm font-semibold text-gray-900">{item.itemCode}</td>
                          <td className="px-4 py-2 text-sm text-gray-700">{item.material}</td>
                          <td className="px-4 py-2 text-sm text-gray-700 text-right">{item.quantity}</td>
                          <td className="px-4 py-2 text-sm font-semibold text-gray-900 text-right">
                            ${item.estimatedRate.toFixed(2)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {parsedData.length > 5 && (
                  <div className="bg-slate-50 px-4 py-2 text-center border-t-2 border-gray-200">
                    <span className="text-sm text-gray-600 font-medium">
                      Showing first 5 of {parsedData.length} rows
                    </span>
                  </div>
                )}
              </div>

              {/* Proceed Button */}
              <button
                onClick={handleProceed}
                className="w-full px-6 py-4 text-base font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl hover:from-blue-700 hover:to-indigo-700 focus:outline-none focus:ring-4 focus:ring-blue-300 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-105 flex items-center justify-center gap-2"
              >
                <span>Proceed to Analysis</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
