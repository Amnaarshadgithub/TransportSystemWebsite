import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import "./Login.css"; // sirf is component ke liye css import

const Login = () => {
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false); // modal show state
  const [successMessage, setSuccessMessage] = useState(""); // modal message
  const [showPassword, setShowPassword] = useState(false); // 👁️ password toggle
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
        role,
      });

      // ✅ Show success modal instead of alert
      setSuccessMessage(res.data.message);
      setShowSuccess(true);

      // token aur user save
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", res.data.user.id);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      if (!rememberMe) {
        sessionStorage.setItem("token", res.data.token);
        sessionStorage.setItem("userId", res.data.user.id);
        sessionStorage.setItem("user", JSON.stringify(res.data.user));
      }

      // ✅ Redirect thodi der baad modal close hone ke baad
      setTimeout(() => {
        setShowSuccess(false);
        if (role === "Admin") {
          navigate("/dashboard");
        } else if (role === "User") {
          navigate("/user-dashboard");
        } else {
          navigate("/");
        }
      }, 2000); // 2 sec ke baad redirect

    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="login-page">
      <Link to="/" className="back-arrow">
        <i className="fas fa-arrow-left"></i> Back
      </Link>

      <div className="login-container">
        <div className="form-header">
          <img
            src="https://weadapt.org/wp-content/uploads/2023/05/pakistan-agricultural-research-council-1600.jpg"
            alt="NARC Logo"
          />
          <h2>Login</h2>
        </div>

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-control">
            <i className="fas fa-envelope"></i>
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="email-input"
            />
          </div>

          <div className="form-control password-control">
            <i className="fas fa-lock"></i>
            <input
              type={showPassword ? "text" : "password"} // 👁️ toggle
              id="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            {/* 👁️ Toggle Button */}
            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              <i className={showPassword ? "fas fa-eye" : "fas fa-eye-slash"}></i>
            </button>
          </div>

          <div className="form-control">
            <i className="fas fa-user-tag"></i>
            <select
              id="role"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            >
              <option value="" disabled>
                Select role
              </option>
              <option value="User">User</option>
              <option value="Admin">Admin</option>
            </select>
          </div>

          <div className="options">
            <label className="remember-me">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
              />
              Remember me
            </label>
          </div>

          <button type="submit" className="sign-in-btn">
            Sign In
          </button>
        </form>

        <div className="signup-link">
          Don’t have an account? <Link to="/signup">Sign up here</Link>
        </div>
      </div>

      {/* ✅ Success Modal */}
      {showSuccess && (
        <div className="modal-overlay">
          <div className="modal success-modal">
            <h3>🎉 Login Successful!</h3>
            <p>{successMessage}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Login;
