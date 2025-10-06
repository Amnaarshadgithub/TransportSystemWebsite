import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  FaCar,
  FaDollarSign,
  FaCalendarAlt,
  FaCheckCircle,
  FaTimesCircle,
  FaClock,
} from "react-icons/fa";
import { FaLocationDot } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import "./MyRequests.css";

const MyRequests = () => {
  const [requests, setRequests] = useState([]);
  const navigate = useNavigate();

  const statusClass = {
    Pending: "status-pending",
    Approved: "status-approved",
    Rejected: "status-rejected",
  };

  const statusIcon = {
    Pending: <FaClock />,
    Approved: <FaCheckCircle />,
    Rejected: <FaTimesCircle />,
  };

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(
          "http://localhost:5000/api/transport-requests/my-requests",
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setRequests(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    // Initial fetch
    fetchRequests();

    // Polling every 5 seconds
    const interval = setInterval(fetchRequests, 5000);

    // Cleanup
    return () => clearInterval(interval);
  }, []);

  // Dynamic counts
  const total = requests.length;
  const pendingCount = requests.filter(
    (r) => r.status?.toLowerCase() === "pending"
  ).length;
  const approvedCount = requests.filter(
    (r) => r.status?.toLowerCase() === "approved"
  ).length;
  const rejectedCount = requests.filter(
    (r) => r.status?.toLowerCase() === "rejected"
  ).length;

  return (
    <div className="page">
      <div className="requests-container">
        {/* Back Button */}
        <button className="back-btn" onClick={() => navigate("/user-dashboard")}>
          ⬅ Back
        </button>

        <h2>My Transport Requests</h2>
        <p className="subtitle">Track and manage your transportation bookings</p>

        {requests.map((req) => (
          <div key={req.id} className="request-card">
            <div className="request-header">
              <FaLocationDot className="icon location" />
              <h3>{req.route}</h3>
              <span className={`status ${statusClass[req.status]}`}>
                {statusIcon[req.status]} {req.status}
              </span>
            </div>

            <div className="request-details">
              <div>
                <FaCar className="icon" />
                <p>
                  Transport Type: <b>{req.transportType}</b>
                </p>
              </div>
              <div>
                <FaDollarSign className="icon" />
                <p>
                  Transport Fee: <b>{req.transportFee}</b>
                </p>
              </div>
              <div>
                <FaCalendarAlt className="icon" />
                <p>
                  Request Date:{" "}
                  <b>{new Date(req.created_at).toLocaleDateString()}</b>
                </p>
              </div>
            </div>
          </div>
        ))}

        {/* Summary Section */}
        <div className="summary">
          <div className="box total">
            Total Requests <b>{total}</b>
          </div>
          <div className="box pending">
            Pending <b>{pendingCount}</b>
          </div>
          <div className="box approved">
            Approved <b>{approvedCount}</b>
          </div>
          <div className="box rejected">
            Rejected <b>{rejectedCount}</b>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyRequests;
