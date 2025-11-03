import React from 'react';
import MetricsDashboard from '../components/MetricsDashboard';

const Intelligence = () => {
  return (
    <div className="min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 via-cyan-600 to-teal-600 bg-clip-text text-transparent mb-2">
            Intelligence Dashboard
          </h1>
          <p className="text-slate-600 text-lg">
            Model performance metrics and threat intelligence insights
          </p>
        </div>
        <MetricsDashboard />
      </div>
    </div>
  );
};

export default Intelligence;
