import React, { useState } from 'react';
import { Shield, AlertTriangle, CheckCircle, Loader } from 'lucide-react';
import axios from 'axios';

const PredictionPanel = () => {
  const [features, setFeatures] = useState({
    Machine: 332,
    DebugSize: 0,
    DebugRVA: 0,
    MajorImageVersion: 0,
    MajorOSVersion: 4,
    ExportRVA: 0,
    ExportSize: 0,
    IatVRA: 8192,
    MajorLinkerVersion: 8,
    MinorLinkerVersion: 0,
    NumberOfSections: 3,
    SizeOfStackReserve: 1048576,
    DllCharacteristics: 34112,
    ResourceSize: 672,
    BitcoinAddresses: 0
  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleInputChange = (field, value) => {
    setFeatures(prev => ({
      ...prev,
      [field]: parseInt(value) || 0
    }));
  };

  const handlePredict = async () => {
    setLoading(true);
    setError(null);
    setPrediction(null);

    try {
      const response = await axios.post('http://127.0.0.1:8000/predict', {
        features
      });

      setPrediction(response.data);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to make prediction');
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setFeatures({
      Machine: 332,
      DebugSize: 0,
      DebugRVA: 0,
      MajorImageVersion: 0,
      MajorOSVersion: 4,
      ExportRVA: 0,
      ExportSize: 0,
      IatVRA: 8192,
      MajorLinkerVersion: 8,
      MinorLinkerVersion: 0,
      NumberOfSections: 3,
      SizeOfStackReserve: 1048576,
      DllCharacteristics: 34112,
      ResourceSize: 672,
      BitcoinAddresses: 0
    });
    setPrediction(null);
    setError(null);
  };

  const featureDescriptions = {
    Machine: 'PE architecture (332 = x86)',
    DebugSize: 'Size of debug information',
    DebugRVA: 'Relative virtual address of debug info',
    MajorImageVersion: 'Major version of the image',
    MajorOSVersion: 'Major version of required OS',
    ExportRVA: 'RVA of export table',
    ExportSize: 'Size of export table',
    IatVRA: 'Import address table RVA',
    MajorLinkerVersion: 'Major version of linker',
    MinorLinkerVersion: 'Minor version of linker',
    NumberOfSections: 'Number of sections in PE',
    SizeOfStackReserve: 'Size of stack to reserve',
    DllCharacteristics: 'DLL characteristics flags',
    ResourceSize: 'Size of resource section',
    BitcoinAddresses: 'Number of Bitcoin addresses found'
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center space-x-3 mb-6">
        <Shield className="w-8 h-8 text-red-600" />
        <h2 className="text-2xl font-bold text-gray-900">Manual Prediction</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
        {Object.entries(features).map(([key, value]) => (
          <div key={key} className="space-y-1">
            <label className="block text-sm font-medium text-gray-700">
              {key}
            </label>
            <input
              type="number"
              value={value}
              onChange={(e) => handleInputChange(key, e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              placeholder="0"
            />
            <p className="text-xs text-gray-500">{featureDescriptions[key]}</p>
          </div>
        ))}
      </div>

      <div className="flex space-x-4 mb-6">
        <button
          onClick={handlePredict}
          disabled={loading}
          className="flex items-center space-x-2 bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {loading ? (
            <Loader className="w-5 h-5 animate-spin" />
          ) : (
            <Shield className="w-5 h-5" />
          )}
          <span>{loading ? 'Analyzing...' : 'Predict Threat'}</span>
        </button>

        <button
          onClick={resetForm}
          className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
        >
          Reset
        </button>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <p className="text-red-800 font-medium">Error</p>
          </div>
          <p className="text-red-700 mt-1">{error}</p>
        </div>
      )}

      {prediction && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
          <div className="flex items-center space-x-3 mb-4">
            <CheckCircle className={`w-8 h-8 ${prediction.prediction === 0 ? 'text-red-600' : 'text-green-600'}`} />
            <div>
              <h3 className="text-xl font-bold text-gray-900">
                {prediction.prediction === 0 ? '🚨 RANSOMWARE DETECTED' : '✅ BENIGN FILE'}
              </h3>
              <p className="text-sm text-gray-600">
                Model: {prediction.model_used} | Confidence: {(prediction.probability * 100).toFixed(2)}%
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Risk Assessment</h4>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Threat Level:</span>
                  <span className={`font-semibold ${prediction.prediction === 0 ? 'text-red-600' : 'text-green-600'}`}>
                    {prediction.prediction === 0 ? 'HIGH' : 'LOW'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Confidence:</span>
                  <span className="font-semibold text-gray-900">
                    {(prediction.probability * 100).toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-lg p-4">
              <h4 className="font-semibold text-gray-900 mb-2">Recommendation</h4>
              <p className="text-sm text-gray-600">
                {prediction.prediction === 0 
                  ? 'Immediate quarantine recommended. Do not execute this file.'
                  : 'File appears safe. Standard security protocols apply.'
                }
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PredictionPanel;
