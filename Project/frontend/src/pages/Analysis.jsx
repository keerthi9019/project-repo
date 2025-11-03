import React from 'react';
import { BarChart3, Shield, AlertTriangle, CheckCircle, FileText, TrendingUp } from 'lucide-react';

const Analysis = () => {
  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 bg-clip-text text-transparent mb-2">
            Advanced Analysis
          </h1>
          <p className="text-slate-600 text-lg">
            Deep dive into threat patterns, model behavior, and security insights
          </p>
        </div>

        {/* Analysis Tools */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-slate-200">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
                Model Analysis
              </h2>
            </div>
            <div className="space-y-4">
              <div className="p-5 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-200 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 transform hover:scale-105">
                <h3 className="font-bold text-blue-900 mb-2">Performance Metrics</h3>
                <p className="text-sm text-blue-800">
                  Detailed analysis of model accuracy, precision, recall, and F1-scores across different datasets.
                </p>
              </div>
              <div className="p-5 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border border-emerald-200 hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300 transform hover:scale-105">
                <h3 className="font-bold text-emerald-900 mb-2">Cross-Validation Results</h3>
                <p className="text-sm text-emerald-800">
                  Robust evaluation using k-fold cross-validation to assess model stability and generalization.
                </p>
              </div>
              <div className="p-5 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-200 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 transform hover:scale-105">
                <h3 className="font-bold text-purple-900 mb-2">Confusion Matrix Analysis</h3>
                <p className="text-sm text-purple-800">
                  Detailed breakdown of true positives, false positives, true negatives, and false negatives.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-slate-200">
            <div className="flex items-center space-x-3 mb-6">
              <div className="p-3 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                Feature Analysis
              </h2>
            </div>
            <div className="space-y-4">
              <div className="p-5 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border border-amber-200 hover:shadow-lg hover:shadow-amber-500/20 transition-all duration-300 transform hover:scale-105">
                <h3 className="font-bold text-amber-900 mb-2">Feature Importance</h3>
                <p className="text-sm text-amber-800">
                  Ranking of PE characteristics by their contribution to threat detection accuracy.
                </p>
              </div>
              <div className="p-5 bg-gradient-to-br from-red-50 to-pink-50 rounded-xl border border-red-200 hover:shadow-lg hover:shadow-red-500/20 transition-all duration-300 transform hover:scale-105">
                <h3 className="font-bold text-red-900 mb-2">Correlation Analysis</h3>
                <p className="text-sm text-red-800">
                  Understanding relationships between different PE features and their impact on classification.
                </p>
              </div>
              <div className="p-5 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl border border-indigo-200 hover:shadow-lg hover:shadow-indigo-500/20 transition-all duration-300 transform hover:scale-105">
                <h3 className="font-bold text-indigo-900 mb-2">Feature Engineering</h3>
                <p className="text-sm text-indigo-800">
                  Suggestions for creating new features or transforming existing ones to improve model performance.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Threat Patterns */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8 mb-8 border border-slate-200">
          <div className="flex items-center space-x-3 mb-6">
            <div className="p-3 bg-gradient-to-br from-red-500 to-pink-600 rounded-xl">
              <AlertTriangle className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
              Threat Pattern Analysis
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-gradient-to-br from-red-50 to-pink-50 rounded-xl border border-red-200 hover:shadow-lg hover:shadow-red-500/20 transition-all duration-300 transform hover:scale-105">
              <h3 className="font-bold text-red-900 mb-3">Common Ransomware Indicators</h3>
              <ul className="text-sm text-red-800 space-y-2">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
                  <span>High DllCharacteristics values</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
                  <span>Unusual DebugSize patterns</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
                  <span>Suspicious ExportRVA configurations</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-red-600 rounded-full"></span>
                  <span>Abnormal ResourceSize distributions</span>
                </li>
              </ul>
            </div>

            <div className="p-6 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border border-emerald-200 hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300 transform hover:scale-105">
              <h3 className="font-bold text-emerald-900 mb-3">Benign File Characteristics</h3>
              <ul className="text-sm text-emerald-800 space-y-2">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></span>
                  <span>Standard PE header structures</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></span>
                  <span>Normal section configurations</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></span>
                  <span>Expected linker version ranges</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full"></span>
                  <span>Typical resource allocations</span>
                </li>
              </ul>
            </div>

            <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-200 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 transform hover:scale-105">
              <h3 className="font-bold text-blue-900 mb-3">Detection Strategies</h3>
              <ul className="text-sm text-blue-800 space-y-2">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                  <span>Multi-model ensemble voting</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                  <span>Confidence threshold tuning</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                  <span>Feature importance weighting</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                  <span>Cross-validation validation</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Analysis Tools */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-slate-200">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-purple-900 bg-clip-text text-transparent mb-6">
            Analysis Tools
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <button className="p-6 bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl border border-slate-200 hover:shadow-lg hover:shadow-slate-500/20 transition-all duration-300 transform hover:scale-105 text-left">
              <div className="p-3 bg-gradient-to-br from-slate-500 to-blue-600 rounded-lg w-fit mb-3">
                <FileText className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-slate-900 mb-1">Export Analysis</h3>
              <p className="text-sm text-slate-600">Download detailed analysis reports</p>
            </button>

            <button className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-200 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300 transform hover:scale-105 text-left">
              <div className="p-3 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg w-fit mb-3">
                <BarChart3 className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-blue-900 mb-1">Custom Charts</h3>
              <p className="text-sm text-blue-700">Create custom visualizations</p>
            </button>

            <button className="p-6 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border border-emerald-200 hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300 transform hover:scale-105 text-left">
              <div className="p-3 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg w-fit mb-3">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-emerald-900 mb-1">Trend Analysis</h3>
              <p className="text-sm text-emerald-700">Analyze threat trends over time</p>
            </button>

            <button className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-200 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300 transform hover:scale-105 text-left">
              <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg w-fit mb-3">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-purple-900 mb-1">Model Comparison</h3>
              <p className="text-sm text-purple-700">Compare different model approaches</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analysis;
