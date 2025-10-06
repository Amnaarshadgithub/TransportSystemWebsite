// src/Signup.jsx
import { Link, useNavigate } from "react-router-dom";
import React, { useState } from "react";
import axios from "axios";
import "./Signup.css"; // ✅ CSS import

const Signup = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [department, setDepartment] = useState("");
  const [role, setRole] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agree, setAgree] = useState(false);

  const [showSuccess, setShowSuccess] = useState(false); // modal state
  const [successMessage, setSuccessMessage] = useState("");

  const [showPassword, setShowPassword] = useState(false); // 👁️ for password
  const [showConfirmPassword, setShowConfirmPassword] = useState(false); // 👁️ for confirm password

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const res = await axios.post("http://localhost:5000/api/auth/signup", {
        fullName,
        email,
        department,
        role,
        password,
        confirmPassword,
      });

      // ✅ Show success modal instead of alert
      setSuccessMessage(res.data.message || "Registered Successfully!");
      setShowSuccess(true);

      // Automatic close modal + redirect after 2 sec
      setTimeout(() => {
        setShowSuccess(false);
        navigate("/login");
      }, 2000);

    } catch (err) {
      alert(err.response?.data?.message || "Signup failed");
    }
  };

  return (
    <div className="signup-page">
      <Link to="/" className="back-arrow">
        <i className="fas fa-arrow-left"></i> Back
      </Link>

      <div className="signup-container">
        <div className="form-header">
          <img
            src="https://weadapt.org/wp-content/uploads/2023/05/pakistan-agricultural-research-council-1600.jpg"
            alt="NARC Logo"
          />
          <h2>Registration</h2>
          <p>Create your account to get started</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="input-field">
            <i className="fas fa-user"></i>
            <input
              type="text"
              placeholder="Enter your full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </div>

          <div className="input-field">
            <i className="fas fa-envelope"></i>
            <input
              type="email"
              placeholder="your.email@narc.gov.pk"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="input-field">
            <i className="fas fa-building"></i>
            <select
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              required
            >
              <option value="" disabled>
                Select your department
              </option>
              <option value="IT">IT Department</option>
              <option value="HR">HR Department</option>
              <option value="Finance">Finance Department</option>
            </select>
          </div>

          <div className="input-field">
            <i className="fas fa-user-tag"></i>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            >
              <option value="" disabled>
                Select your role
              </option>
              <option value="Admin">Admin</option>
              <option value="User">User</option>
            </select>
          </div>

          {/* Password field with toggle */}
          <div className="input-field password-field">
            <i className="fas fa-lock"></i>
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Create a strong password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              <i className={showPassword ? "fas fa-eye" : "fas fa-eye-slash"}></i>
            </button>
          </div>

          {/* Confirm Password field with toggle */}
          <div className="input-field password-field">
            <i className="fas fa-lock"></i>
            <input
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Confirm your password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              <i className={showConfirmPassword ? "fas fa-eye" : "fas fa-eye-slash"}></i>
            </button>
          </div>

          <div className="options">
            <label className="remember-me">
              <input
                type="checkbox"
                checked={agree}
                onChange={(e) => setAgree(e.target.checked)}
                required
              />
              I agree to the <a href="#">Terms of Service</a> and{" "}
              <a href="#">Privacy Policy</a>
            </label>
          </div>

          <button type="submit" className="create-account-btn">
            Create Account
          </button>
        </form>

        <div className="signup-link">
          Already have an account? <Link to="/login">Login here</Link>
        </div>

        <div className="help-text">
          Need help? Contact{" "}
          <a href="mailto:support@narc.gov.pk">support@narc.gov.pk</a>
        </div>
      </div>

      {/* ✅ Success Modal */}
      {showSuccess && (
        <div className="modal-overlay">
          <div className="modal success-modal">
            <h3>🎉 Registration Successful!</h3>
            <p>{successMessage}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Signup;
