import React, { useState } from 'react';
import { Download, AlertTriangle, CheckCircle, FileText, BarChart3 } from 'lucide-react';

const BatchResults = ({ results }) => {
  const [sortField, setSortField] = useState('prediction');
  const [sortOrder, setSortOrder] = useState('desc');

  if (!results) return null;

  const { results: predictions, summary } = results;

  const handleSort = (field) => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const sortedResults = [...predictions].sort((a, b) => {
    const aVal = a[sortField];
    const bVal = b[sortField];
    
    if (sortOrder === 'asc') {
      return aVal > bVal ? 1 : -1;
    } else {
      return aVal < bVal ? 1 : -1;
    }
  });

  const exportToCSV = () => {
    const headers = ['Index', 'Prediction', 'Probability', 'Model Used', 'Risk Level'];
    const csvContent = [
      headers.join(','),
      ...sortedResults.map((result, index) => [
        index + 1,
        result.prediction,
        result.probability.toFixed(4),
        result.model_used,
        result.prediction === 0 ? 'HIGH' : 'LOW'
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'ransomware_analysis_results.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const ransomwareCount = predictions.filter(p => p.prediction === 0).length;
  const benignCount = predictions.filter(p => p.prediction === 1).length;

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <BarChart3 className="w-8 h-8 text-green-600" />
          <h2 className="text-2xl font-bold text-gray-900">Batch Analysis Results</h2>
        </div>
        <button
          onClick={exportToCSV}
          className="flex items-center space-x-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
        >
          <Download className="w-5 h-5" />
          <span>Export CSV</span>
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <FileText className="w-5 h-5 text-gray-600" />
            <span className="text-sm font-medium text-gray-700">Total Files</span>
          </div>
          <p className="text-2xl font-bold text-gray-900 mt-1">{predictions.length}</p>
        </div>

        <div className="bg-red-50 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <span className="text-sm font-medium text-red-700">Ransomware</span>
          </div>
          <p className="text-2xl font-bold text-red-900 mt-1">{ransomwareCount}</p>
          <p className="text-xs text-red-600">
            {((ransomwareCount / predictions.length) * 100).toFixed(1)}%
          </p>
        </div>

        <div className="bg-green-50 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            <span className="text-sm font-medium text-green-700">Benign</span>
          </div>
          <p className="text-2xl font-bold text-green-900 mt-1">{benignCount}</p>
          <p className="text-xs text-green-600">
            {((benignCount / predictions.length) * 100).toFixed(1)}%
          </p>
        </div>

        <div className="bg-blue-50 rounded-lg p-4">
          <div className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5 text-blue-600" />
            <span className="text-sm font-medium text-blue-700">Avg Confidence</span>
          </div>
          <p className="text-2xl font-bold text-blue-900 mt-1">
            {((predictions.reduce((sum, p) => sum + p.probability, 0) / predictions.length) * 100).toFixed(1)}%
          </p>
        </div>
      </div>

      {/* Results Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('index')}
              >
                #
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('prediction')}
              >
                Status {sortField === 'prediction' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                onClick={() => handleSort('probability')}
              >
                Confidence {sortField === 'probability' && (sortOrder === 'asc' ? '↑' : '↓')}
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Model
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Risk Level
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {sortedResults.map((result, index) => (
              <tr
                key={index}
                className={`${
                  result.prediction === 0
                    ? 'bg-red-50 hover:bg-red-100'
                    : 'hover:bg-gray-50'
                } transition-colors`}
              >
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {index + 1}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-2">
                    {result.prediction === 0 ? (
                      <>
                        <AlertTriangle className="w-5 h-5 text-red-600" />
                        <span className="text-sm font-medium text-red-900">Ransomware</span>
                      </>
                    ) : (
                      <>
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="text-sm font-medium text-green-900">Benign</span>
                      </>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center space-x-2">
                    <div className="w-16 bg-gray-200 rounded-full h-2">
                      <div
                        className={`h-2 rounded-full ${
                          result.prediction === 0 ? 'bg-red-600' : 'bg-green-600'
                        }`}
                        style={{ width: `${result.probability * 100}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-900">
                      {(result.probability * 100).toFixed(1)}%
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {result.model_used}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${
                      result.prediction === 0
                        ? 'bg-red-100 text-red-800'
                        : 'bg-green-100 text-green-800'
                    }`}
                  >
                    {result.prediction === 0 ? 'HIGH' : 'LOW'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {summary && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <h4 className="font-semibold text-gray-900 mb-2">Analysis Summary</h4>
          <div className="text-sm text-gray-600 space-y-1">
            <p><strong>Model Used:</strong> {summary.model_used || 'Multiple models'}</p>
            <p><strong>Processing Time:</strong> {summary.processing_time || 'N/A'}</p>
            <p><strong>Files Processed:</strong> {summary.total_files || predictions.length}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default BatchResults;
