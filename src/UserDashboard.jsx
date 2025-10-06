import React from "react";
import { Link } from "react-router-dom";
import { FaBusAlt, FaChartBar } from "react-icons/fa";
import "./UserDashboard.css";

const UserDashboard = () => {
  return (
    <div className="dashboard-container">
      {/* Header */}
      <header className="dashboard-header">
        {/* Brand Left */}
        <div className="logo">
          <img
            src="https://weadapt.org/wp-content/uploads/2023/05/pakistan-agricultural-research-council-1600.jpg"
            alt="NARC Logo"
            className="narc-logo"
          />
          <div className="logo-text">
            <h2>National Agriculture Research Center</h2>
            
          </div>
        </div>

        {/* Nav Right */}
        <div className="nav-right">
          <nav className="nav-links">
            <Link to="/user-dashboard">Dashboard</Link>
            <Link to="/my-requests">My Requests</Link>
          </nav>
          
<Link to="/" className="logout-btn">Logout</Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="dashboard-main">
        <h1>Welcome to Transport Management</h1>
        <p>Manage your transport requests efficiently</p>

        <div className="card-container">
          {/* Transport Request */}
          <div className="card">
            <div className="icon-circle">
              <FaBusAlt size={50} className="card-icon bus-icon" />
            </div>
            <h3>Transport Request Form</h3>
            <p>Submit a new transport request for your travel needs</p>
            <Link to="/transport-form" className="btn">
              Get Started
            </Link>
          </div>

          {/* Request Status */}
          <div className="card">
            <div className="icon-circle">
              <FaChartBar size={50} className="card-icon chart-icon" />
            </div>
            <h3>View My Request Status</h3>
            <p>Track and monitor your submitted transport requests</p>
            <Link to="/my-requests" className="btn">
              Get Started
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default UserDashboard;
