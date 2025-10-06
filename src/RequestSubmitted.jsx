// src/RequestSubmitted.jsx
import React from "react";
import { Link } from "react-router-dom";
import "./RequestSubmitted.css";

const RequestSubmitted = () => {
  return (
    <div className="submitted-container">
      <div className="submitted-card">
        <div className="icon-circle">
          <i className="fas fa-check-circle"></i>
        </div>
        <h2>Request Submitted Successfully!</h2>
        <p>
          Thank you for submitting your request. <br />
          Please wait while the admin reviews and approves it.
        </p>
        <Link to="/" className="back-btn">
          Go to Home
        </Link>
      </div>
    </div>
  );
};

export default RequestSubmitted;
