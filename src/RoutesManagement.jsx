// src/RoutesManagement.jsx
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom"; 
import { FaBars } from "react-icons/fa"; 
import axios from "axios"; 
import "./RoutesManagement.css";

const API = axios.create({ baseURL: "http://localhost:5000/api" });

const RoutesManagement = () => {
  const [sidebarMinimized, setSidebarMinimized] = useState(false);
  const [routes, setRoutes] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [formData, setFormData] = useState({
    routeName: "",
    startPoint: "",
    endPoint: "",
    vehicleId: "",
  });

  // Load routes
  useEffect(() => {
    (async () => {
      try {
        const { data } = await API.get("/routes");
        setRoutes(data);
      } catch (error) {
        console.error("Error loading routes:", error);
      }
    })();
  }, []);

  // Load active vehicles
  useEffect(() => {
    (async () => {
      try {
        const { data } = await API.get("/vehicles");
        const activeVehicles = data.filter((v) => v.status === "Active");
        setVehicles(activeVehicles);
      } catch (error) {
        console.error("Error loading vehicles:", error);
      }
    })();
  }, []);

  // Input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Add new route
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        routeName: formData.routeName,
        startPoint: formData.startPoint,
        endPoint: formData.endPoint,
        vehicleId: Number(formData.vehicleId),
      };

      const { data } = await API.post("/routes", payload);
      setRoutes([data, ...routes]);
      setFormData({ routeName: "", startPoint: "", endPoint: "", vehicleId: "" });
    } catch (error) {
      console.error("❌ Error adding route:", error.response?.data || error.message);
    }
  };

  // Delete route
  const handleDelete = async (index) => {
    try {
      const id = routes[index].id;
      await API.delete(`/routes/${id}`);
      setRoutes(routes.filter((_, i) => i !== index));
    } catch (error) {
      console.error("Error deleting route:", error);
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
            <li><Link to="/employees"><i className="fas fa-users"></i> <span>Employees</span></Link></li>
            <li><Link to="/vehicles"><i className="fas fa-bus"></i> <span>Vehicles</span></Link></li>
            <li className="active"><Link to="/routes"><i className="fas fa-route"></i> <span>Routes</span></Link></li>
            <li><Link to="/workshops"><i className="fas fa-tools"></i> <span>Workshops</span></Link></li>
            <li>
              <Link to="/applications">
                <i className="fas fa-file-alt"></i>
                <span>Applications</span>
              </Link>
            </li>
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
            <i className="fas fa-route" style={{ marginRight: "0.5rem" }}></i> Routes Management
          </div>
        </header>

        {/* Form */}
        <div className="route-form-container">
          <div className="form-section-title">
            <i className="fas fa-plus"></i> Add New Route
          </div>
          <p style={{ marginTop: "-1rem", marginBottom: "2rem", color: "var(--secondary-text)" }}>
            Enter route details to add to the system
          </p>

          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="routeName">Route Name</label>
                <div className="form-input-group">
                  <i className="fas fa-map-marker-alt"></i>
                  <input
                    type="text"
                    id="routeName"
                    name="routeName"
                    placeholder="e.g., NARC to Rawalpindi"
                    value={formData.routeName}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="startPoint">Start Point</label>
                <div className="form-input-group">
                  <i className="fas fa-location-arrow"></i>
                  <input
                    type="text"
                    id="startPoint"
                    name="startPoint"
                    placeholder="e.g., NARC Gate 1"
                    value={formData.startPoint}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="endPoint">End Point</label>
                <div className="form-input-group">
                  <i className="fas fa-flag-checkered"></i>
                  <input
                    type="text"
                    id="endPoint"
                    name="endPoint"
                    placeholder="e.g., Faizabad Interchange"
                    value={formData.endPoint}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              <div className="form-group">
                <label htmlFor="vehicleId">Assign Vehicle</label>
                <div className="form-input-group">
                  <i className="fas fa-car"></i>
                  <select
                    id="vehicleId"
                    name="vehicleId"
                    value={formData.vehicleId}
                    onChange={handleChange}
                    required
                  >
                    <option value="">-- Select Active Vehicle --</option>
                    {vehicles.map((vehicle) => (
                      <option key={vehicle.id} value={vehicle.id}>
                        {vehicle.regNumber} ({vehicle.vehicleType})
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div style={{ marginTop: "2rem" }}>
              <button type="submit" className="add-btn">
                <i className="fas fa-plus"></i> Add Route
              </button>
            </div>
          </form>
        </div>

        {/* Routes List */}
        <div className="routes-list">
          {routes.map((route, index) => (
            <div key={route.id} className="route-card">
              {/* ✅ Pyara delete button */}
              <button
                className="delete-btn"
                onClick={() => handleDelete(index)}
              >
                <i className="fas fa-trash-alt"></i>
              </button>

              <div className="route-icon"><i className="fas fa-route"></i></div>
              <div className="route-details">
                <h4>{route.routeName}</h4>
                <p><strong>Start:</strong> {route.startPoint}</p>
                <p><strong>End:</strong> {route.endPoint}</p>
                <p>
                  <strong>Vehicle:</strong>{" "}
                  {vehicles.find((v) => v.id === route.vehicleId)?.regNumber || route.vehicleId}
                </p>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default RoutesManagement;
