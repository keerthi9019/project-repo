// Test script to check frontend-backend connection
const testConnection = async () => {
  try {
    const response = await fetch('http://127.0.0.1:8000/health');
    const data = await response.json();
    console.log('Backend connection test:', data);
    return data;
  } catch (error) {
    console.error('Connection failed:', error);
    return null;
  }
};

// Test metrics endpoint
const testMetrics = async () => {
  try {
    const response = await fetch('http://127.0.0.1:8000/metrics');
    const data = await response.json();
    console.log('Metrics test:', data);
    return data;
  } catch (error) {
    console.error('Metrics failed:', error);
    return null;
  }
};

// Run tests
testConnection();
testMetrics();
