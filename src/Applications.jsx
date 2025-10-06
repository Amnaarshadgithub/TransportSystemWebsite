// src/Applications.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import { FaFileAlt } from "react-icons/fa"; // ✅ Added icon
import "./Applications.css";

const Applications = () => {
  const [requests, setRequests] = useState([]);

  // Fetch requests from backend
  useEffect(() => {
    axios
      .get("http://localhost:5000/api/transport-requests")
      .then((res) => setRequests(res.data))
      .catch((err) => console.error("Error fetching requests:", err));
  }, []);

  // Handle status update
  const updateStatus = (id, newStatus) => {
    // Frontend state update
    setRequests((prev) =>
      prev.map((req) => (req.id === id ? { ...req, status: newStatus } : req))
    );

    // Backend update
    axios
      .put(`http://localhost:5000/api/transport-requests/${id}`, {
        status: newStatus,
      })
      .then((res) => {
        console.log("Status updated in DB:", res.data);
      })
      .catch((err) => {
        console.error("Error updating status in DB:", err);
        // Optional: revert frontend if backend fails
        setRequests((prev) =>
          prev.map((req) =>
            req.id === id ? { ...req, status: req.status } : req
          )
        );
      });
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar */}
      <aside className="sidebar" id="sidebar">
        <div className="sidebar-header">
          <div className="logo">
            <img
              src="https://weadapt.org/wp-content/uploads/2023/05/pakistan-agricultural-research-council-1600.jpg"
              alt="NARC Logo"
              className="logo-image"
            />
          </div>
        </div>

        <nav className="sidebar-nav">
          <ul>
            <li>
              <Link to="/dashboard">
                <i className="fas fa-th-large"></i> <span>Dashboard</span>
              </Link>
            </li>
            <li>
              <Link to="/departments">
                <i className="fas fa-building"></i> <span>Departments</span>
              </Link>
            </li>
            <li>
              <Link to="/employees">
                <i className="fas fa-users"></i> <span>Employees</span>
              </Link>
            </li>
            <li>
              <Link to="/vehicles">
                <i className="fas fa-bus"></i> <span>Vehicles</span>
              </Link>
            </li>
            <li>
              <Link to="/routes">
                <i className="fas fa-route"></i> <span>Routes</span>
              </Link>
            </li>
            <li>
              <Link to="/workshops">
                <i className="fas fa-tools"></i> <span>Workshops</span>
              </Link>
            </li>
            <li className="active">
              <Link to="/applications">
                <i className="fas fa-file-alt"></i> <span>Applications</span>
              </Link>
            </li>
            <li>
              <Link to="/report">
                <i className="fas fa-chart-line"></i> <span>Reports</span>
              </Link>
            </li>
          </ul>
        </nav>

        <div className="sidebar-logout">
          <Link to="/">
            <i className="fas fa-sign-out-alt"></i> <span>Logout</span>
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="main-header">
          <div className="header-welcome">
            <FaFileAlt style={{ color: "#1e3a8a", marginRight: "8px" }} />{" "}
            {/* Icon in dark blue */}
            <span
              style={{
                color: "#1e3a8a",
                fontWeight: "600",
                fontSize: "1.3rem",
              }}
            >
              Application Management
            </span>
          </div>
        </header>

        <div className="dashboard-overview">
          <h2 style={{ color: "#1e3a8a" }}>Transport Requests</h2>

          <p>List of users who requested for transport</p>

          <div className="table-container">
            <table className="requests-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>User Name</th>
                  <th>CNIC</th>
                  <th>Designation</th>
                  <th>Department</th>
                  <th>Email</th>
                  <th>Contact</th>
                  <th>Route</th>
                  <th>Transport Type</th>
                  <th>Transport Fee</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((req, index) => (
                  <tr key={req.id}>
                    <td>{index + 1}</td>
                    <td>{req.name}</td>
                    <td>{req.cnic}</td>
                    <td>{req.designation}</td>
                    <td>{req.department}</td>
                    <td>{req.email}</td>
                    <td>{req.contact}</td>
                    <td>{req.route}</td>
                    <td>{req.transportType}</td>
                    <td>{req.transportFee}</td>
                    <td>
                      <span className={`status ${req.status}`}>
                        {req.status
                          ? req.status.charAt(0).toUpperCase() +
                            req.status.slice(1)
                          : "Pending"}
                      </span>
                    </td>
                    <td>
                      <button
                        className="btn-approve"
                        onClick={() => updateStatus(req.id, "approved")}
                      >
                        <i className="fas fa-check"></i> Approve
                      </button>
                      <button
                        className="btn-reject"
                        onClick={() => updateStatus(req.id, "rejected")}
                      >
                        <i className="fas fa-times"></i> Reject
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Applications;
