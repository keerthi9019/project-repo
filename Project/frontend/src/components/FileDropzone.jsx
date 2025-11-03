import React, { useCallback, useState } from 'react';
import { useDropzone } from 'react-dropzone';
import { Upload, FileText, AlertTriangle, CheckCircle, X } from 'lucide-react';
import axios from 'axios';

const FileDropzone = ({ onResults }) => {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState(null);
  const [uploadedFile, setUploadedFile] = useState(null);
  const [singleResult, setSingleResult] = useState(null);

  const onDrop = useCallback((acceptedFiles) => {
    const file = acceptedFiles[0];
    if (file) {
      setUploadedFile(file);
      setError(null);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'text/plain': ['.txt'],
      'application/pdf': ['.pdf']
    },
    maxFiles: 1,
    maxSize: 10 * 1024 * 1024, // 10MB
    onDropRejected: (fileRejections) => {
      const error = fileRejections[0]?.errors[0];
      if (error?.code === 'file-too-large') {
        setError('File size must be less than 10MB');
      } else if (error?.code === 'file-invalid-type') {
        setError('Only CSV, TXT, or PDF files are allowed');
      } else {
        setError('Invalid file type or size');
      }
    }
  });

  const handleUpload = async () => {
    if (!uploadedFile) return;

    setUploading(true);
    setError(null);
    setSingleResult(null);

    const formData = new FormData();
    formData.append('file', uploadedFile);

    try {
      const response = await axios.post('/api/predict/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      // New single-file endpoint returns { filename, prediction }
      if (response.data && response.data.filename) {
        setSingleResult(response.data);
      } else {
        // Fallback: if backend returns batch-like payload
        onResults && onResults(response.data);
      }
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to process batch file');
    } finally {
      setUploading(false);
    }
  };

  const removeFile = () => {
    setUploadedFile(null);
    setError(null);
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex items-center space-x-3 mb-6">
        <Upload className="w-8 h-8 text-blue-600" />
        <h2 className="text-2xl font-bold text-gray-900">Batch File Upload</h2>
      </div>

      <div className="mb-6">
        <div
          {...getRootProps()}
          className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
            isDragActive
              ? 'border-blue-500 bg-blue-50'
              : uploadedFile
              ? 'border-green-500 bg-green-50'
              : 'border-gray-300 hover:border-gray-400'
          }`}
        >
          <input {...getInputProps()} />
          
          {uploadedFile ? (
            <div className="space-y-4">
              <CheckCircle className="w-12 h-12 text-green-600 mx-auto" />
              <div>
                <p className="text-lg font-semibold text-green-800">
                  {uploadedFile.name}
                </p>
                <p className="text-sm text-green-600">
                  {(uploadedFile.size / 1024).toFixed(1)} KB
                </p>
              </div>
              <button
                onClick={removeFile}
                className="flex items-center space-x-2 text-red-600 hover:text-red-800 mx-auto"
              >
                <X className="w-4 h-4" />
                <span>Remove File</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <Upload className="w-12 h-12 text-gray-400 mx-auto" />
              <div>
                <p className="text-lg font-semibold text-gray-700">
                  {isDragActive ? 'Drop the file here' : 'Drag & drop a file here'}
                </p>
                <p className="text-sm text-gray-500">
                  or click to select a CSV, TXT, or PDF file
                </p>
              </div>
              <div className="flex items-center justify-center space-x-4 text-xs text-gray-500">
                <div className="flex items-center space-x-1">
                  <FileText className="w-4 h-4" />
                  <span>CSV</span>
                </div>
                <div className="flex items-center space-x-1">
                  <FileText className="w-4 h-4" />
                  <span>TXT</span>
                </div>
                <div className="flex items-center space-x-1">
                  <FileText className="w-4 h-4" />
                  <span>PDF</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <div className="flex items-center space-x-2">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <p className="text-red-800 font-medium">Upload Error</p>
          </div>
          <p className="text-red-700 mt-1">{error}</p>
        </div>
      )}

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
        <div className="flex items-start space-x-2">
          <AlertTriangle className="w-5 h-5 text-yellow-600 mt-0.5" />
          <div>
            <h4 className="font-semibold text-yellow-800">Security Notice</h4>
            <p className="text-yellow-700 text-sm mt-1">
              Only upload CSV, TXT, or PDF files with PE feature data. Raw executable files are not processed for security reasons.
              Ensure your data contains the required 15 PE features in the correct format.
            </p>
          </div>
        </div>
      </div>

      <div className="flex space-x-4">
        <button
          onClick={handleUpload}
          disabled={!uploadedFile || uploading}
          className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {uploading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              <span>Processing...</span>
            </>
          ) : (
            <>
              <Upload className="w-5 h-5" />
              <span>Analyze Batch</span>
            </>
          )}
        </button>

        <div className="flex-1" />
        
        <div className="text-sm text-gray-500 flex items-center space-x-2">
          <FileText className="w-4 h-4" />
          <span>Max 10MB</span>
        </div>
      </div>

      {singleResult && (
        <div className="mt-6 p-4 rounded-lg border bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-emerald-700">{uploadedFile?.name} • {(uploadedFile?.size/1024).toFixed(1)} KB</p>
              <p className="text-lg font-bold text-emerald-900">{singleResult.prediction === 'Ransomware' ? '⚠️ Ransomware Detected' : '✅ Benign'}</p>
            </div>
          </div>
        </div>
      )}

      <div className="mt-6 p-4 bg-gray-50 rounded-lg">
        <h4 className="font-semibold text-gray-900 mb-2">Expected File Format</h4>
        <div className="text-sm text-gray-600 space-y-1">
          <p><strong>CSV:</strong> Headers: Machine, DebugSize, DebugRVA, MajorImageVersion, MajorOSVersion, ExportRVA, ExportSize, IatVRA, MajorLinkerVersion, MinorLinkerVersion, NumberOfSections, SizeOfStackReserve, DllCharacteristics, ResourceSize, BitcoinAddresses</p>
          <p><strong>TXT/PDF:</strong> Include the 15 features in key:value lines (e.g., <em>Machine: 332</em>)</p>
        </div>
      </div>
    </div>
  );
};

export default FileDropzone;
