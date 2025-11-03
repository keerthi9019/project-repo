import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Predict from './pages/Predict';
import Intelligence from './pages/Intelligence';
import Analysis from './pages/Analysis';
import Mitigation from './pages/Mitigation';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
        <Navbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/predict" element={<Predict />} />
          <Route path="/intelligence" element={<Intelligence />} />
          <Route path="/analysis" element={<Analysis />} />
          <Route path="/mitigation" element={<Mitigation />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
