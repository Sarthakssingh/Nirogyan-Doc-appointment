import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import DoctorsList from './DoctorsList';
import DoctorProfile from './DoctorProfile';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<DoctorsList />} />
        <Route path="/doctor/:doctorId" element={<DoctorProfile />} />
      </Routes>
    </Router>
  );
}

export default App;
