import React, { useState, useEffect } from 'react';
import Plot from 'react-plotly.js';
import { BarChart3, Loader } from 'lucide-react';
import axios from 'axios';

const ModelComparisonChart = () => {
  const [metrics, setMetrics] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchMetrics();
  }, []);

  const fetchMetrics = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/metrics');
      setMetrics(response.data);
    } catch (err) {
      setError('Failed to fetch model metrics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center justify-center space-x-3">
          <Loader className="w-6 h-6 animate-spin text-blue-600" />
          <span className="text-gray-600">Loading model metrics...</span>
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

  if (!metrics || !metrics.model_metrics) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="text-center text-gray-600">
          <p>No model metrics available</p>
        </div>
      </div>
    );
  }

  const modelNames = Object.keys(metrics.model_metrics);
  const metricsData = modelNames.map(model => ({
    name: model,
    accuracy: metrics.model_metrics[model].accuracy,
    precision: metrics.model_metrics[model].precision,
    recall: metrics.model_metrics[model].recall,
    f1: metrics.model_metrics[model].f1,
    roc_auc: metrics.model_metrics[model].roc_auc
  }));

  const plotData = [
    {
      x: modelNames,
      y: metricsData.map(m => m.accuracy),
      name: 'Accuracy',
      type: 'bar',
      marker: { color: '#3B82F6' }
    },
    {
      x: modelNames,
      y: metricsData.map(m => m.precision),
      name: 'Precision',
      type: 'bar',
      marker: { color: '#10B981' }
    },
    {
      x: modelNames,
      y: metricsData.map(m => m.recall),
      name: 'Recall',
      type: 'bar',
      marker: { color: '#F59E0B' }
    },
    {
      x: modelNames,
      y: metricsData.map(m => m.f1),
      name: 'F1-Score',
      type: 'bar',
      marker: { color: '#EF4444' }
    },
    {
      x: modelNames,
      y: metricsData.map(m => m.roc_auc),
      name: 'ROC-AUC',
      type: 'bar',
      marker: { color: '#8B5CF6' }
    }
  ];

  const layout = {
    title: {
      text: 'Model Performance Comparison',
      font: { size: 18, family: 'Inter, sans-serif' }
    },
    xaxis: {
      title: 'Models',
      tickangle: -45
    },
    yaxis: {
      title: 'Score',
      range: [0.9, 1.0]
    },
    barmode: 'group',
    legend: {
      orientation: 'h',
      y: -0.2
    },
    margin: { t: 60, b: 100, l: 60, r: 40 },
    plot_bgcolor: 'rgba(0,0,0,0)',
    paper_bgcolor: 'rgba(0,0,0,0)',
    font: { family: 'Inter, sans-serif' }
  };

  const config = {
    responsive: true,
    displayModeBar: true,
    modeBarButtonsToRemove: ['pan2d', 'lasso2d', 'select2d']
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center space-x-3 mb-6">
        <BarChart3 className="w-8 h-8 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-900">Model Performance Comparison</h2>
      </div>

      <div className="mb-6">
        <Plot
          data={plotData}
          layout={layout}
          config={config}
          style={{ width: '100%', height: '400px' }}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {metricsData.map((model, index) => (
          <div key={model.name} className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-3">{model.name}</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Accuracy:</span>
                <span className="font-medium text-gray-900">
                  {(model.accuracy * 100).toFixed(2)}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Precision:</span>
                <span className="font-medium text-gray-900">
                  {(model.precision * 100).toFixed(2)}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">Recall:</span>
                <span className="font-medium text-gray-900">
                  {(model.recall * 100).toFixed(2)}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">F1-Score:</span>
                <span className="font-medium text-gray-900">
                  {(model.f1 * 100).toFixed(2)}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600">ROC-AUC:</span>
                <span className="font-medium text-gray-900">
                  {(model.roc_auc * 100).toFixed(2)}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ModelComparisonChart;
