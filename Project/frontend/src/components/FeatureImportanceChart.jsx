import React, { useState, useEffect } from 'react';
import Plot from 'react-plotly.js';
import { TrendingUp, Loader } from 'lucide-react';
import axios from 'axios';

const FeatureImportanceChart = () => {
  const [importanceData, setImportanceData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedModel, setSelectedModel] = useState('RandomForest');

  useEffect(() => {
    fetchImportanceData();
  }, []);

  const fetchImportanceData = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/metrics');
      setImportanceData(response.data.feature_importances);
    } catch (err) {
      setError('Failed to fetch feature importance data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center justify-center space-x-3">
          <Loader className="w-6 h-6 animate-spin text-blue-600" />
          <span className="text-gray-600">Loading feature importance data...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="text-center text-red-600">
          <p>{error}</p>
        </div>
      </div>
    );
  }

  if (!importanceData) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="text-center text-gray-600">
          <p>No feature importance data available</p>
        </div>
      </div>
    );
  }

  const availableModels = Object.keys(importanceData);
  const currentModelData = importanceData[selectedModel] || [];

  const plotData = [
    {
      x: currentModelData.map(item => item.importance),
      y: currentModelData.map(item => item.feature),
      type: 'bar',
      orientation: 'h',
      marker: {
        color: '#3B82F6',
        line: {
          color: '#1E40AF',
          width: 1
        }
      },
      text: currentModelData.map(item => item.importance.toFixed(4)),
      textposition: 'outside',
      hovertemplate: '<b>%{y}</b><br>Importance: %{x:.4f}<extra></extra>'
    }
  ];

  const layout = {
    title: {
      text: `Feature Importance - ${selectedModel}`,
      font: { size: 18, family: 'Inter, sans-serif' }
    },
    xaxis: {
      title: 'Importance Score',
      showgrid: true,
      gridcolor: '#E5E7EB'
    },
    yaxis: {
      title: 'Features',
      showgrid: true,
      gridcolor: '#E5E7EB'
    },
    margin: { t: 60, b: 60, l: 120, r: 40 },
    plot_bgcolor: 'rgba(0,0,0,0)',
    paper_bgcolor: 'rgba(0,0,0,0)',
    font: { family: 'Inter, sans-serif' },
    height: Math.max(400, currentModelData.length * 30)
  };

  const config = {
    responsive: true,
    displayModeBar: true,
    modeBarButtonsToRemove: ['pan2d', 'lasso2d', 'select2d']
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <TrendingUp className="w-8 h-8 text-purple-600" />
          <h2 className="text-2xl font-bold text-gray-900">Feature Importance Analysis</h2>
        </div>

        <div className="flex items-center space-x-2">
          <label className="text-sm font-medium text-gray-700">Model:</label>
          <select
            value={selectedModel}
            onChange={(e) => setSelectedModel(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          >
            {availableModels.map(model => (
              <option key={model} value={model}>{model}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="mb-6">
        <Plot
          data={plotData}
          layout={layout}
          config={config}
          style={{ width: '100%', height: `${Math.max(400, currentModelData.length * 30)}px` }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-50 rounded-lg p-4">
          <h3 className="font-semibold text-gray-900 mb-3">Top 5 Most Important Features</h3>
          <div className="space-y-2">
            {currentModelData.slice(0, 5).map((item, index) => (
              <div key={item.feature} className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium text-gray-600">#{index + 1}</span>
                  <span className="text-sm text-gray-900">{item.feature}</span>
                </div>
                <span className="text-sm font-semibold text-gray-900">
                  {item.importance.toFixed(4)}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-blue-50 rounded-lg p-4">
          <h3 className="font-semibold text-blue-900 mb-3">Feature Insights</h3>
          <div className="space-y-2 text-sm text-blue-800">
            <p>
              <strong>Most Important:</strong> {currentModelData[0]?.feature} 
              ({(currentModelData[0]?.importance * 100).toFixed(2)}%)
            </p>
            <p>
              <strong>Least Important:</strong> {currentModelData[currentModelData.length - 1]?.feature} 
              ({(currentModelData[currentModelData.length - 1]?.importance * 100).toFixed(2)}%)
            </p>
            <p>
              <strong>Total Features:</strong> {currentModelData.length}
            </p>
            <p>
              <strong>Model:</strong> {selectedModel}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-6 bg-yellow-50 rounded-lg p-4">
        <h3 className="font-semibold text-yellow-900 mb-2">Feature Importance Notes</h3>
        <div className="text-sm text-yellow-800 space-y-1">
          <p>• Higher importance scores indicate features that are more critical for classification</p>
          <p>• Features with very low importance may be candidates for removal to reduce model complexity</p>
          <p>• Importance scores are normalized and sum to 1.0 for tree-based models</p>
          <p>• Different models may rank features differently based on their learning algorithms</p>
        </div>
      </div>
    </div>
  );
};

export default FeatureImportanceChart;
