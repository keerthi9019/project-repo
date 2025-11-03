import React, { useState, useEffect } from 'react';
import Plot from 'react-plotly.js';
import { PieChart, Loader } from 'lucide-react';
import axios from 'axios';

const ClassDistributionChart = () => {
  const [distribution, setDistribution] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDistribution();
  }, []);

  const fetchDistribution = async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8000/metrics');
      setDistribution(response.data.class_distribution);
    } catch (err) {
      setError('Failed to fetch class distribution');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center justify-center space-x-3">
          <Loader className="w-6 h-6 animate-spin text-blue-600" />
          <span className="text-gray-600">Loading class distribution...</span>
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

  if (!distribution) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="text-center text-gray-600">
          <p>No class distribution data available</p>
        </div>
      </div>
    );
  }

  const labels = ['Malware', 'Benign'];
  const values = [distribution.malware || 0, distribution.benign || 0];
  const total = values.reduce((sum, val) => sum + val, 0);
  const percentages = values.map(val => ((val / total) * 100).toFixed(1));

  const plotData = [
    {
      labels: labels,
      values: values,
      type: 'pie',
      marker: {
        colors: ['#EF4444', '#10B981'],
        line: {
          color: '#FFFFFF',
          width: 2
        }
      },
      textinfo: 'label+percent',
      textposition: 'outside',
      hovertemplate: '<b>%{label}</b><br>Count: %{value}<br>Percentage: %{percent}<extra></extra>'
    }
  ];

  const layout = {
    title: {
      text: 'Dataset Class Distribution',
      font: { size: 18, family: 'Inter, sans-serif' }
    },
    showlegend: true,
    legend: {
      orientation: 'v',
      x: 1.05,
      y: 0.5
    },
    margin: { t: 60, b: 40, l: 40, r: 100 },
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
        <PieChart className="w-8 h-8 text-green-600" />
        <h2 className="text-2xl font-bold text-gray-900">Class Distribution</h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <Plot
            data={plotData}
            layout={layout}
            config={config}
            style={{ width: '100%', height: '400px' }}
          />
        </div>

        <div className="space-y-6">
          <div className="bg-gray-50 rounded-lg p-4">
            <h3 className="font-semibold text-gray-900 mb-3">Dataset Statistics</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Total Samples:</span>
                <span className="font-semibold text-gray-900">{total.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Malware Samples:</span>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="font-semibold text-gray-900">
                    {values[0].toLocaleString()} ({percentages[0]}%)
                  </span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Benign Samples:</span>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="font-semibold text-gray-900">
                    {values[1].toLocaleString()} ({percentages[1]}%)
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-4">
            <h3 className="font-semibold text-blue-900 mb-2">Dataset Balance</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm text-blue-700">Malware Ratio:</span>
                <span className="font-medium text-blue-900">{percentages[0]}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-blue-700">Benign Ratio:</span>
                <span className="font-medium text-blue-900">{percentages[1]}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-blue-700">Balance Ratio:</span>
                <span className="font-medium text-blue-900">
                  {(Math.min(values[0], values[1]) / Math.max(values[0], values[1])).toFixed(3)}
                </span>
              </div>
            </div>
          </div>

          <div className="bg-yellow-50 rounded-lg p-4">
            <h3 className="font-semibold text-yellow-900 mb-2">Training Notes</h3>
            <p className="text-sm text-yellow-800">
              The dataset shows a {values[0] > values[1] ? 'malware-heavy' : 'benign-heavy'} distribution. 
              This imbalance may affect model performance and should be considered during training and evaluation.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ClassDistributionChart;
