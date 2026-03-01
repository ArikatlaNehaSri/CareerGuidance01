import React from "react";
import { Routes, Route } from "react-router-dom";
import LeftPanel from "./components/LeftPanel";
import StudentDashboard from "./components/Studentdashboard";
import CounsellorDashboard from "./components/Counselordashboard";
import FlipLogin from "./components/Fliplogin";
import Dashboard from "./components/dashboard/Dashboard";

function App() {
  return (
    <Routes>
      {/* Login page */}
      <Route
        path="/"
        element={
          <div className="app-container">
            <div className="login-page">
              <LeftPanel />
              <FlipLogin />
            </div>
            <footer className="footer">
              &copy; 2025 Career Guidance. All rights reserved.
            </footer>
          </div>
        }
      />

      {/* Dashboards */}
      <Route path="/student-dashboard" element={<StudentDashboard />} />
      <Route path="/counsellor-dashboard" element={<CounsellorDashboard />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}

export default App;
