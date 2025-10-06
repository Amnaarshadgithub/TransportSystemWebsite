// src/Employees.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaTrashAlt } from "react-icons/fa";
import "./Employees.css";

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [sidebarMinimized, setSidebarMinimized] = useState(false);
  const [formData, setFormData] = useState({
    employeeCode: "",
    fullName: "",
    cnicNumber: "",
    designation: "",
    phoneNumber: "",
    department: "",
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // ✅ Add Employee
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:5000/api/employees", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      setEmployees([...employees, data]);
      setFormData({
        employeeCode: "",
        fullName: "",
        cnicNumber: "",
        designation: "",
        phoneNumber: "",
        department: "",
      });
    } catch (err) {
      console.error("Error adding employee:", err);
    }
  };

  // ✅ Fetch Employees
  useEffect(() => {
    fetch("http://localhost:5000/api/employees")
      .then((res) => res.json())
      .then((data) => setEmployees(data))
      .catch((err) => console.error("Error fetching employees:", err));
  }, []);

  // ✅ Delete Employee
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/employees/${id}`, {
        method: "DELETE",
      });
      setEmployees(employees.filter((emp) => emp.id !== id));
    } catch (err) {
      console.error("Error deleting employee:", err);
    }
  };

  return (
    <div className={`dashboard-container ${sidebarMinimized ? "minimized" : ""}`}>
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarMinimized ? "minimized" : ""}`} id="sidebar">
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
            <li><Link to="/dashboard"><i className="fas fa-th-large"></i> <span>Dashboard</span></Link></li>
            <li><Link to="/departments"><i className="fas fa-building"></i> <span>Departments</span></Link></li>
            <li className="active"><Link to="/employees"><i className="fas fa-users"></i> <span>Employees</span></Link></li>
            <li><Link to="/vehicles"><i className="fas fa-bus"></i> <span>Vehicles</span></Link></li>
            <li><Link to="/routes"><i className="fas fa-route"></i> <span>Routes</span></Link></li>
            <li><Link to="/workshops"><i className="fas fa-tools"></i> <span>Workshops</span></Link></li>
            <li><Link to="/applications"><i className="fas fa-file-alt"></i> <span>Applications</span></Link></li>
            <li><Link to="/report"><i className="fas fa-chart-line"></i> <span>Reports</span></Link></li>
          </ul>
        </nav>

        <div className="sidebar-logout">
          <Link to="/"><i className="fas fa-sign-out-alt"></i> <span>Logout</span></Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header className="main-header">
          <div className="header-title">
            <i className="fas fa-users" style={{ marginRight: "0.5rem" }}></i>
            Employee Management
          </div>
        </header>

        {/* Form */}
        <div className="employee-form-container">
          <div className="form-section-title">
            <i className="fas fa-user-plus"></i> Add New Employee
          </div>
          <p style={{ marginTop: "-1rem", marginBottom: "2rem", color: "#666" }}>
            Enter employee details to add to the system
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="employeeCode">Employee Code</label>
                <div className="form-input-group">
                  <i className="fas fa-id-card"></i>
                  <input
                    type="text"
                    id="employeeCode"
                    name="employeeCode"
                    value={formData.employeeCode}
                    onChange={handleChange}
                    placeholder="e.g., EMP001"
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="fullName">Full Name</label>
                <div className="form-input-group">
                  <i className="fas fa-user"></i>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="e.g., Ahmed Ali Khan"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="cnicNumber">CNIC Number</label>
                <div className="form-input-group">
                  <i className="fas fa-id-badge"></i>
                  <input
                    type="text"
                    id="cnicNumber"
                    name="cnicNumber"
                    value={formData.cnicNumber}
                    onChange={handleChange}
                    placeholder="e.g., 12345-1234567-1"
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="designation">Designation</label>
                <div className="form-input-group">
                  <i className="fas fa-briefcase"></i>
                  <input
                    type="text"
                    id="designation"
                    name="designation"
                    value={formData.designation}
                    onChange={handleChange}
                    placeholder="e.g., Senior Research Officer"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="phoneNumber">Phone Number</label>
                <div className="form-input-group">
                  <i className="fas fa-phone"></i>
                  <input
                    type="tel"
                    id="phoneNumber"
                    name="phoneNumber"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    placeholder="e.g., +92-XXX-XXXXXXX"
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="department">Department</label>
                <div className="form-input-group">
                  <i className="fas fa-building"></i>
                  <input
                    type="text"
                    id="department"
                    name="department"
                    value={formData.department}
                    onChange={handleChange}
                    placeholder="e.g., Plant Sciences"
                    required
                  />
                </div>
              </div>
            </div>

            <div style={{ marginTop: "2rem" }}>
              <button type="submit" className="add-btn">
                <i className="fas fa-plus"></i> Add Employee
              </button>
            </div>
          </form>
        </div>

        {/* Employees List */}
        <div className="employees-list">
          {employees.map((emp) => (
            <div key={emp.id} className="employee-card">
              <button
                className="delete-btn"
                onClick={() => handleDelete(emp.id)}
              >
                <FaTrashAlt />
              </button>

              <div className="employee-icon"><i className="fas fa-user-tie"></i></div>
              <div className="employee-details">
                <h4>{emp.fullName} ({emp.employeeCode})</h4>
                <p>CNIC: {emp.cnicNumber}</p>
                <p>Designation: {emp.designation}</p>
                <p>Phone: {emp.phoneNumber}</p>
                <p>Department: {emp.department}</p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Employees;
