import React, { useState } from 'react';
import PredictionPanel from '../components/PredictionPanel';
import FileDropzone from '../components/FileDropzone';
import BatchResults from '../components/BatchResults';

const Predict = () => {
  const [activeTab, setActiveTab] = useState('manual');
  const [batchResults, setBatchResults] = useState(null);

  const handleBatchResults = (results) => {
    setBatchResults(results);
  };

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-red-600 via-pink-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Threat Prediction
          </h1>
          <p className="text-slate-600 text-lg">
            Analyze PE files for ransomware threats using manual input or batch upload
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="mb-8">
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-2 border border-slate-200">
            <nav className="flex space-x-2">
              <button
                onClick={() => setActiveTab('manual')}
                className={`flex-1 py-3 px-6 rounded-xl font-bold text-sm transition-all duration-300 ${
                  activeTab === 'manual'
                    ? 'bg-gradient-to-r from-red-500 to-pink-600 text-white shadow-lg shadow-red-500/50'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Manual Analysis
              </button>
              <button
                onClick={() => setActiveTab('batch')}
                className={`flex-1 py-3 px-6 rounded-xl font-bold text-sm transition-all duration-300 ${
                  activeTab === 'batch'
                    ? 'bg-gradient-to-r from-red-500 to-pink-600 text-white shadow-lg shadow-red-500/50'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                Batch Upload
              </button>
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div className="space-y-8">
          {activeTab === 'manual' && (
            <div>
              <PredictionPanel />
            </div>
          )}

          {activeTab === 'batch' && (
            <div className="space-y-8">
              <FileDropzone onResults={handleBatchResults} />
              {batchResults && <BatchResults results={batchResults} />}
            </div>
          )}
        </div>

        {/* Help Section */}
        <div className="mt-12 bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl p-8 border border-slate-200">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-slate-900 to-purple-900 bg-clip-text text-transparent mb-6">
            Analysis Guide
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-200 hover:shadow-lg hover:shadow-blue-500/20 transition-all duration-300">
              <h3 className="font-bold text-blue-900 mb-3 text-lg">Manual Analysis</h3>
              <ul className="text-sm text-blue-800 space-y-2">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                  <span>Enter PE feature values manually</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                  <span>Get instant threat assessment</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                  <span>View confidence scores</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-blue-600 rounded-full"></span>
                  <span>Receive security recommendations</span>
                </li>
              </ul>
            </div>
            <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl border border-purple-200 hover:shadow-lg hover:shadow-purple-500/20 transition-all duration-300">
              <h3 className="font-bold text-purple-900 mb-3 text-lg">Batch Analysis</h3>
              <ul className="text-sm text-purple-800 space-y-2">
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-purple-600 rounded-full"></span>
                  <span>Upload CSV or JSON files</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-purple-600 rounded-full"></span>
                  <span>Process multiple files at once</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-purple-600 rounded-full"></span>
                  <span>Export results to CSV</span>
                </li>
                <li className="flex items-center space-x-2">
                  <span className="w-1.5 h-1.5 bg-purple-600 rounded-full"></span>
                  <span>View summary statistics</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Predict;
