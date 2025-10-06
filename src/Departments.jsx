// src/Departments.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";
import "./Departments.css";

const API_URL = "http://localhost:5000/api/departments";

const Departments = () => {
  const [departments, setDepartments] = useState([]);
  const [sidebarMinimized, setSidebarMinimized] = useState(false);
  const [formData, setFormData] = useState({
    departmentName: "",
    phoneNumber: "",
    numEmployees: "",
  });

  // ✅ Handle form change
  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  // ✅ Fetch Departments
  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      const res = await fetch(API_URL);
      const data = await res.json();
      setDepartments(data);
    } catch (err) {
      console.error("Error fetching departments:", err);
    }
  };

  // ✅ Add Department
  const handleSubmit = async (e) => {
    e.preventDefault();

    const name = formData.departmentName.trim();
    const employees = parseInt(formData.numEmployees, 10);
    const phone = formData.phoneNumber.trim();
    const phonePattern =
      /^\+?\d{1,4}?[-.\s]?\(?\d{1,5}?\)?[-.\s]?\d{1,9}[-.\s]?\d{1,9}$/;

    if (name.length < 3)
      return Swal.fire("Error", "Department name must be at least 3 characters", "error");
    if (!employees || employees < 1)
      return Swal.fire("Error", "Employees must be at least 1", "error");
    if (!phonePattern.test(phone))
      return Swal.fire("Error", "Invalid phone number format", "error");

    const payload = {
      department_name: name,
      phone_no: phone,
      num_employees: employees,
    };

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      Swal.fire("Success", "Department added successfully!", "success");
      setDepartments([...departments, data]);
      setFormData({ departmentName: "", phoneNumber: "", numEmployees: "" });
    } catch (err) {
      console.error("Error adding department:", err);
      Swal.fire("Error", "Failed to add department", "error");
    }
  };

  // ✅ Updated Delete Department
  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This department will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`${API_URL}/${id}`, { method: "DELETE" })
          .then((res) => res.json())
          .then(() => {
            Swal.fire("Deleted!", "Department has been deleted.", "success");
            fetchDepartments(); // refresh list
          })
          .catch((err) => console.error("Error deleting department:", err));
      }
    });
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
            <li className="active"><Link to="/departments"><i className="fas fa-building"></i> <span>Departments</span></Link></li>
            <li><Link to="/employees"><i className="fas fa-users"></i> <span>Employees</span></Link></li>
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
            <i className="fas fa-building" style={{ marginRight: "0.5rem" }}></i>
            Department Management
          </div>
        </header>

        {/* Form */}
        <div className="department-form-container">
          <div className="form-section-title">
            <i className="fas fa-plus-circle"></i> Add New Department
          </div>
          <p style={{ marginTop: "-1rem", marginBottom: "2rem", color: "#666" }}>
            Enter department details to add to the system
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="departmentName">Department Name</label>
                <div className="form-input-group">
                  <i className="fas fa-building"></i>
                  <input
                    type="text"
                    id="departmentName"
                    name="departmentName"
                    value={formData.departmentName}
                    onChange={handleChange}
                    placeholder="e.g., Plant Sciences"
                    required
                  />
                </div>
              </div>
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
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="numEmployees">Number of Employees</label>
                <div className="form-input-group">
                  <i className="fas fa-users"></i>
                  <input
                    type="number"
                    id="numEmployees"
                    name="numEmployees"
                    value={formData.numEmployees}
                    onChange={handleChange}
                    placeholder="e.g., 120"
                    required
                  />
                </div>
              </div>
            </div>

            <div style={{ marginTop: "2rem" }}>
              <button type="submit" className="add-btn">
                <i className="fas fa-plus"></i> Add Department
              </button>
            </div>
          </form>
        </div>

        {/* Department List */}
        <div className="departments-list">
          {departments.map((dep) => (
            <div key={dep.id || dep.department_id} className="department-card">
              <div className="department-icon"><i className="fas fa-building"></i></div>
              <div className="department-details">
                <h4>{dep.department_name || dep.departmentName}</h4>
                <p>Phone: {dep.phone_no || dep.phoneNumber}</p>
                <p>Employees: {dep.num_employees || dep.numEmployees}</p>
              </div>

              {/* ✅ Styled Delete Button */}
              <button
                className="delete-btn"
                onClick={() => handleDelete(dep.id || dep.department_id)}
              >
                <i className="fas fa-trash-alt"></i>
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Departments;
