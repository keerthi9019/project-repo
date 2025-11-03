import React, { useState, useEffect } from 'react';
import { Shield, AlertTriangle, CheckCircle, BarChart3, TrendingUp, Clock } from 'lucide-react';
import axios from 'axios';

const Dashboard = () => {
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
      setError('Failed to fetch dashboard metrics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center space-y-4 py-20">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
              <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-b-pink-600 rounded-full animate-spin" style={{animationDirection: 'reverse', animationDuration: '1s'}}></div>
            </div>
            <span className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Loading dashboard...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8 animate-slide-in">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 bg-clip-text text-transparent mb-2 animate-gradient">
            🤖 AI-Powered Ransomware Detection
          </h1>
          <p className="text-slate-700 text-lg font-medium">
            Advanced Machine Learning threat detection and analysis system
          </p>
        </div>

        {/* Status Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="ai-gradient rounded-xl shadow-2xl p-6 transform hover:scale-110 transition-all duration-500 hover:shadow-purple-500/50 animate-slide-in relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            <div className="flex items-center space-x-3 relative z-10">
              <div className="p-3 bg-white/30 rounded-lg backdrop-blur-sm animate-float">
                <Shield className="w-8 h-8 text-white drop-shadow-lg" />
              </div>
              <div>
                <p className="text-sm font-medium text-white/90">AI System Status</p>
                <p className="text-2xl font-bold text-white drop-shadow-lg">Operational</p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-600 rounded-xl shadow-2xl p-6 transform hover:scale-110 transition-all duration-500 hover:shadow-cyan-500/50 animate-slide-in relative overflow-hidden group" style={{animationDelay: '0.1s'}}>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            <div className="flex items-center space-x-3 relative z-10">
              <div className="p-3 bg-white/30 rounded-lg backdrop-blur-sm animate-pulse-slow">
                <BarChart3 className="w-8 h-8 text-white drop-shadow-lg" />
              </div>
              <div>
                <p className="text-sm font-medium text-white/90">AI Models Active</p>
                <p className="text-2xl font-bold text-white drop-shadow-lg">
                  {metrics?.model_metrics ? Object.keys(metrics.model_metrics).length : 0}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-fuchsia-500 via-purple-600 to-pink-600 rounded-xl shadow-2xl p-6 transform hover:scale-110 transition-all duration-500 hover:shadow-fuchsia-500/50 animate-slide-in relative overflow-hidden group" style={{animationDelay: '0.2s'}}>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            <div className="flex items-center space-x-3 relative z-10">
              <div className="p-3 bg-white/30 rounded-lg backdrop-blur-sm animate-float" style={{animationDelay: '0.5s'}}>
                <TrendingUp className="w-8 h-8 text-white drop-shadow-lg" />
              </div>
              <div>
                <p className="text-sm font-medium text-white/90">Best AI Model</p>
                <p className="text-xl font-bold text-white drop-shadow-lg">
                  {metrics?.chosen_model || 'N/A'}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-rose-500 via-red-600 to-orange-600 rounded-xl shadow-2xl p-6 transform hover:scale-110 transition-all duration-500 hover:shadow-rose-500/50 animate-slide-in relative overflow-hidden group" style={{animationDelay: '0.3s'}}>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            <div className="flex items-center space-x-3 relative z-10">
              <div className="p-3 bg-white/30 rounded-lg backdrop-blur-sm animate-pulse-slow">
                <Clock className="w-8 h-8 text-white drop-shadow-lg" />
              </div>
              <div>
                <p className="text-sm font-medium text-white/90">Last AI Scan</p>
                <p className="text-sm font-bold text-white drop-shadow-lg">Just now</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-purple-200 animate-slide-in" style={{animationDelay: '0.4s'}}>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 bg-clip-text text-transparent mb-6 animate-gradient">🚀 AI Quick Actions</h2>
            <div className="space-y-4">
              <a
                href="/predict"
                className="flex items-center space-x-4 p-5 bg-gradient-to-r from-rose-500 via-pink-600 to-fuchsia-600 rounded-xl hover:from-rose-600 hover:via-pink-700 hover:to-fuchsia-700 transition-all duration-500 shadow-lg hover:shadow-pink-500/50 transform hover:scale-105 relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                <div className="p-3 bg-white/30 rounded-lg backdrop-blur-sm animate-pulse-slow relative z-10">
                  <AlertTriangle className="w-6 h-6 text-white drop-shadow-lg" />
                </div>
                <div className="relative z-10">
                  <p className="font-bold text-white text-lg drop-shadow">🎯 AI Single File Analysis</p>
                  <p className="text-sm text-white/90">Analyze individual PE files with AI</p>
                </div>
              </a>

              <a
                href="/predict"
                className="flex items-center space-x-4 p-5 bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 rounded-xl hover:from-cyan-600 hover:via-blue-700 hover:to-indigo-700 transition-all duration-500 shadow-lg hover:shadow-cyan-500/50 transform hover:scale-105 relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                <div className="p-3 bg-white/30 rounded-lg backdrop-blur-sm animate-float relative z-10">
                  <BarChart3 className="w-6 h-6 text-white drop-shadow-lg" />
                </div>
                <div className="relative z-10">
                  <p className="font-bold text-white text-lg drop-shadow">📊 AI Batch Analysis</p>
                  <p className="text-sm text-white/90">Upload CSV/JSON for bulk AI analysis</p>
                </div>
              </a>

              <a
                href="/intelligence"
                className="flex items-center space-x-4 p-5 bg-gradient-to-r from-emerald-500 via-teal-600 to-cyan-600 rounded-xl hover:from-emerald-600 hover:via-teal-700 hover:to-cyan-700 transition-all duration-500 shadow-lg hover:shadow-emerald-500/50 transform hover:scale-105 relative overflow-hidden group"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                <div className="p-3 bg-white/30 rounded-lg backdrop-blur-sm animate-pulse-slow relative z-10">
                  <TrendingUp className="w-6 h-6 text-white drop-shadow-lg" />
                </div>
                <div className="relative z-10">
                  <p className="font-bold text-white text-lg drop-shadow">🧠 AI Intelligence</p>
                  <p className="text-sm text-white/90">Explore AI model performance & insights</p>
                </div>
              </a>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-cyan-200 animate-slide-in" style={{animationDelay: '0.5s'}}>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-600 via-blue-500 to-indigo-600 bg-clip-text text-transparent mb-6 animate-gradient">📊 AI System Overview</h2>
            <div className="space-y-3">
              {metrics?.model_metrics && Object.entries(metrics.model_metrics).map(([model, data]) => (
                <div key={model} className="flex items-center justify-between p-4 bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl border border-slate-200 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                    <span className="font-bold text-slate-900">{model}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                      {(data.roc_auc * 100).toFixed(1)}%
                    </p>
                    <p className="text-xs text-slate-500 font-medium">ROC-AUC</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-6 border border-pink-200 animate-slide-in" style={{animationDelay: '0.6s'}}>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-fuchsia-600 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-6 animate-gradient">⚡ Recent AI Activity</h2>
          <div className="space-y-4">
            <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-200 hover:shadow-lg hover:shadow-emerald-500/20 transition-all duration-300">
              <div className="p-2 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-lg">
                <CheckCircle className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-emerald-900">🤖 AI Multi-model training completed</p>
                <p className="text-sm text-emerald-700">RandomForest selected as best AI model</p>
              </div>
              <div className="text-sm font-semibold text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full animate-pulse-slow">2h ago</div>
            </div>

            <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl border border-blue-200 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-lg">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-blue-900">📈 AI Model metrics updated</p>
                <p className="text-sm text-blue-700">Cross-validation results available</p>
              </div>
              <div className="text-sm font-semibold text-blue-600 bg-blue-100 px-3 py-1 rounded-full animate-pulse-slow">2h ago</div>
            </div>

            <div className="flex items-center space-x-4 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300">
              <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-600 rounded-lg">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="font-bold text-purple-900">🧠 AI Feature importance analysis completed</p>
                <p className="text-sm text-purple-700">DllCharacteristics identified as top feature</p>
              </div>
              <div className="text-sm font-semibold text-purple-600 bg-purple-100 px-3 py-1 rounded-full animate-pulse-slow">2h ago</div>
            </div>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mt-8 bg-gradient-to-r from-red-50 to-pink-50 border-2 border-red-300 rounded-2xl p-6 shadow-2xl">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-gradient-to-br from-red-500 to-pink-600 rounded-lg">
                <AlertTriangle className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">Connection Error</h2>
            </div>
            <p className="text-red-700 mt-3 font-medium">{error}</p>
            <button
              onClick={fetchMetrics}
              className="mt-4 bg-gradient-to-r from-red-500 to-pink-600 text-white px-6 py-3 rounded-xl hover:from-red-600 hover:to-pink-700 transition-all duration-300 shadow-lg hover:shadow-red-500/50 font-bold transform hover:scale-105"
            >
              Retry Connection
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
