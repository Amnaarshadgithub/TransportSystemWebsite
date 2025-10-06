import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  FaBars, FaBell, FaCog, FaUserCircle, FaPlus, FaTrashAlt,
  FaHashtag, FaCarSide, FaTachometerAlt, FaMoneyBillWave
} from "react-icons/fa";
import { Link } from "react-router-dom";
import "./VehicleManagement.css";

const VehicleManagement = () => {
  const [sidebarMinimized, setSidebarMinimized] = useState(false);
  const [vehicles, setVehicles] = useState([]);
  const [formData, setFormData] = useState({
    regNumber: "",
    vehicleType: "",
    status: "",
    fees: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddVehicle = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/vehicles", formData);
      setVehicles((prev) => [...prev, res.data]);
      setFormData({ regNumber: "", vehicleType: "", status: "", fees: "" });
    } catch (error) {
      if (error.response) {
        console.error("❌ Server Error:", error.response.data);
      } else {
        console.error("❌ Client Error:", error.message);
      }
    }
  };

  const fetchVehicles = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/vehicles");
      setVehicles(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleDeleteVehicle = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/vehicles/${id}`);
      setVehicles((prev) => prev.filter((v) => v.id !== id));
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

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
            <li className="active"><Link to="/vehicles"><i className="fas fa-bus"></i> <span>Vehicles</span></Link></li>
            <li><Link to="/routes"><i className="fas fa-route"></i> <span>Routes</span></Link></li>
            <li><Link to="/workshops"><i className="fas fa-tools"></i> <span>Workshops</span></Link></li>
            <li><Link to="/applications"><i className="fas fa-file-alt"></i><span>Applications</span></Link></li>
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
            <i className="fas fa-bus" style={{ marginRight: "0.5rem" }}></i> Vehicle Management
          </div>
        </header>

        {/* Vehicle Form */}
        <div className="vehicle-form-container">
          <div className="form-section-title">
            <FaPlus /> Add New Vehicle
          </div>
          <p style={{ marginTop: "-1rem", marginBottom: "2rem", color: "#666" }}>
            Enter vehicle details to add to the system
          </p>

          <form onSubmit={handleAddVehicle}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="regNumber">Registration No</label>
                <div className="form-input-group">
                  <FaHashtag />
                  <input
                    type="text"
                    id="regNumber"
                    name="regNumber"
                    placeholder="e.g., LEA-1234"
                    value={formData.regNumber}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="vehicleType">Vehicle Type</label>
                <div className="form-input-group">
                  <FaCarSide />
                  <input
                    type="text"
                    id="vehicleType"
                    name="vehicleType"
                    placeholder="e.g., Car, Van, Bus, Truck"
                    value={formData.vehicleType}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="status">Status</label>
                <div className="form-input-group">
                  <FaTachometerAlt />
                  <select
                    id="status"
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    required
                  >
                    <option value="" disabled>Select status</option>
                    <option value="Active">Active</option>
                    <option value="In Maintenance">In Maintenance</option>
                    <option value="Retired">Retired</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="fees">Fees</label>
                <div className="form-input-group">
                  <FaMoneyBillWave />
                  <input
                    type="number"
                    id="fees"
                    name="fees"
                    placeholder="Enter fees"
                    value={formData.fees}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
            </div>

            <div style={{ marginTop: "2rem" }}>
              <button type="submit" className="add-btn">
                <FaPlus /> Add Vehicle
              </button>
            </div>
          </form>
        </div>

        {/* Vehicles List */}
        <div className="vehicles-list">
          {vehicles.map((vehicle) => (
            <div key={vehicle.id} className="vehicle-card">
              <div className="vehicle-icon"><i className="fas fa-bus"></i></div>
              <div className="vehicle-details">
                <h4>{vehicle.regNumber}</h4>
                <p>Type: {vehicle.vehicleType}</p>
                <p>Status: {vehicle.status}</p>
                <p>Fees: {vehicle.fees}</p>
              </div>
              <button
                className="delete-btn"
                onClick={() => handleDeleteVehicle(vehicle.id)}
              >
                <FaTrashAlt />
              </button>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default VehicleManagement;
