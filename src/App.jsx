import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Standard components
import Home from "./Home";
import Login from "./Login";
import Signup from "./Signup";
import Dashboard from "./Dashboard"; 
import Departments from "./Departments";
import Employees from "./Employees";
import VehicleManagement from "./VehicleManagement"; 
import RoutesManagement from "./RoutesManagement";
import Workshops from "./Workshops";

// User-specific components
import TransportForm from "./TransportForm"; 
import Applications from "./Applications"; 
import RequestSubmitted from "./RequestSubmitted"; 
import MyRequests from "./MyRequests"; 
import UserDashboard from "./UserDashboard"; 

// The new component you requested
import ReportPage from "./ReportPage"; 

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        
        {/* Admin Dashboard Routes */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/departments" element={<Departments />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/vehicles" element={<VehicleManagement />} /> 
        <Route path="/routes" element={<RoutesManagement />} />
        <Route path="/workshops" element={<Workshops />} />

        {/* User Routes */}
        <Route path="/transport-form" element={<TransportForm />} /> 
        <Route path="/applications" element={<Applications />} /> 
        <Route path="/request-submitted" element={<RequestSubmitted />} /> 
        <Route path="/my-requests" element={<MyRequests />} /> 
        <Route path="/user-dashboard" element={<UserDashboard />} /> 
        
        {/* New route for the Report Page */}
        <Route path="/report" element={<ReportPage />} /> 
      </Routes>
    </Router>
  );
};

export default App;