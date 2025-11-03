import React, { useState, useEffect } from 'react';
import { BarChart3, PieChart, TrendingUp, Loader, AlertCircle } from 'lucide-react';
import axios from 'axios';
import ModelComparisonChart from './ModelComparisonChart';
import ClassDistributionChart from './ClassDistributionChart';
import FeatureImportanceChart from './FeatureImportanceChart';

const MetricsDashboard = () => {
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
      setError('Failed to fetch metrics data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center space-x-3 py-20">
            <Loader className="w-8 h-8 animate-spin text-blue-600" />
            <span className="text-xl text-gray-600">Loading intelligence dashboard...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-red-50 border border-red-200 rounded-lg p-6">
            <div className="flex items-center space-x-2">
              <AlertCircle className="w-6 h-6 text-red-600" />
              <h2 className="text-xl font-bold text-red-800">Error Loading Dashboard</h2>
            </div>
            <p className="text-red-700 mt-2">{error}</p>
            <button
              onClick={fetchMetrics}
              className="mt-4 bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Intelligence Dashboard</h1>
          <p className="text-gray-600">
            Comprehensive analysis of model performance, dataset distribution, and feature importance
          </p>
        </div>

        {/* Quick Stats */}
        {metrics && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center space-x-3">
                <BarChart3 className="w-8 h-8 text-blue-600" />
                <div>
                  <p className="text-sm font-medium text-gray-600">Models Trained</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {metrics.model_metrics ? Object.keys(metrics.model_metrics).length : 0}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center space-x-3">
                <PieChart className="w-8 h-8 text-green-600" />
                <div>
                  <p className="text-sm font-medium text-gray-600">Total Samples</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {metrics.class_distribution 
                      ? (metrics.class_distribution.malware + metrics.class_distribution.benign).toLocaleString()
                      : 'N/A'
                    }
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center space-x-3">
                <TrendingUp className="w-8 h-8 text-purple-600" />
                <div>
                  <p className="text-sm font-medium text-gray-600">Features Analyzed</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {metrics.feature_importances 
                      ? Object.values(metrics.feature_importances)[0]?.length || 0
                      : 0
                    }
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg p-6">
              <div className="flex items-center space-x-3">
                <BarChart3 className="w-8 h-8 text-red-600" />
                <div>
                  <p className="text-sm font-medium text-gray-600">Best Model</p>
                  <p className="text-lg font-bold text-gray-900">
                    {metrics.chosen_model || 'N/A'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Charts Grid */}
        <div className="space-y-8">
          <ModelComparisonChart />
          <ClassDistributionChart />
          <FeatureImportanceChart />
        </div>

        {/* Additional Info */}
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Dashboard Information</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-600">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Model Performance</h4>
              <p>
                The dashboard shows comprehensive metrics for all trained models including accuracy, 
                precision, recall, F1-score, and ROC-AUC. Cross-validation results provide robust 
                performance estimates.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Feature Analysis</h4>
              <p>
                Feature importance analysis helps identify which PE characteristics are most 
                critical for ransomware detection. This information can guide feature engineering 
                and model optimization efforts.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Dataset Insights</h4>
              <p>
                Understanding class distribution is crucial for model evaluation. Imbalanced 
                datasets may require special handling techniques like class weighting or 
                resampling strategies.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Real-time Updates</h4>
              <p>
                The dashboard automatically refreshes when new models are trained or when 
                the backend metrics are updated. All visualizations are interactive and 
                support detailed exploration.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MetricsDashboard;
