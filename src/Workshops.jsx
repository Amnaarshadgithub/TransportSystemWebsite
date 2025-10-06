// src/Workshops.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";
import {
  FaCar,
  FaTools,
  FaCalendarAlt,
  FaPhone,
  FaClipboardList,
} from "react-icons/fa";
import "./Workshops.css";

const API_URL = "http://localhost:5000/api/workshops";

const Workshops = () => {
  const [showForm, setShowForm] = useState(false);
  const [workshops, setWorkshops] = useState([]);
  const [formData, setFormData] = useState({
    VehicleNo: "",
    WorkshopName: "",
    DateSent: "",
    IssueRepair: "",
    ContactNo: "",
  });
  const [editId, setEditId] = useState(null);

  // ✅ Fetch workshops
  useEffect(() => {
    fetchWorkshops();
  }, []);

  const fetchWorkshops = async () => {
    try {
      const res = await axios.get(API_URL);
      setWorkshops(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ Handle form input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // ✅ Submit form (Add / Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`${API_URL}/${editId}`, formData);
        Swal.fire("Updated!", "Workshop updated successfully.", "success");
      } else {
        const res = await axios.post(API_URL, formData);
        Swal.fire("Added!", "Workshop added successfully.", "success");
        setWorkshops([...workshops, { ...formData, WorkshopID: res.data.id }]);
      }
      resetForm();
      fetchWorkshops();
    } catch (err) {
      console.error(err);
    }
  };

  // ✅ Edit workshop
  const handleEdit = (ws) => {
    setFormData({
      VehicleNo: ws.VehicleNo,
      WorkshopName: ws.WorkshopName,
      DateSent: ws.DateSent ? ws.DateSent.split("T")[0] : "",
      IssueRepair: ws.IssueRepair,
      ContactNo: ws.ContactNo,
    });
    setEditId(ws.WorkshopID);
    setShowForm(true);
  };

  // ✅ Delete workshop
  const handleDelete = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This workshop record will be deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await axios.delete(`${API_URL}/${id}`);
          Swal.fire("Deleted!", "Workshop has been deleted.", "success");
          fetchWorkshops();
        } catch (err) {
          console.error(err);
        }
      }
    });
  };

  // ✅ Reset form
  const resetForm = () => {
    setFormData({
      VehicleNo: "",
      WorkshopName: "",
      DateSent: "",
      IssueRepair: "",
      ContactNo: "",
    });
    setEditId(null);
    setShowForm(false);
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
            <li className="active">
              <Link to="/workshops">
                <i className="fas fa-tools"></i> <span>Workshops</span>
              </Link>
            </li>
            <li>
              <Link to="/applications">
                <i className="fas fa-file-alt"></i>
                <span>Applications</span>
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
          <div className="header-title">
            <i className="fas fa-tools" style={{ marginRight: "0.5rem" }}></i>
            Workshops Management
          </div>
        </header>

        <div className="workshops-container">
          {showForm ? (
            <div className="form-section">
              <div className="workshops-title">
                <i className="fas fa-plus"></i>{" "}
                {editId ? "Edit Workshop" : "Add New Workshop"}
              </div>
              <form className="workshop-form-grid" onSubmit={handleSubmit}>
                <div className="form-group with-icon">
                  <FaCar className="input-icon" />
                  <input
                    type="text"
                    name="VehicleNo"
                    placeholder="Vehicle No"
                    value={formData.VehicleNo}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group with-icon">
                  <FaTools className="input-icon" />
                  <input
                    type="text"
                    name="WorkshopName"
                    placeholder="Workshop Name"
                    value={formData.WorkshopName}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group with-icon">
                  <FaCalendarAlt className="input-icon" />
                  <input
                    type="date"
                    name="DateSent"
                    value={formData.DateSent}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group with-icon">
                  <FaPhone className="input-icon" />
                  <input
                    type="text"
                    name="ContactNo"
                    placeholder="Contact No"
                    value={formData.ContactNo}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="form-group with-icon full-width">
                  <FaClipboardList className="input-icon" />
                  <textarea
                    name="IssueRepair"
                    placeholder="Issue/Repair Details"
                    value={formData.IssueRepair}
                    onChange={handleChange}
                  />
                </div>
                <button type="submit" className="add-vehicle-btn full-width">
                  <i className="fas fa-save"></i>{" "}
                  {editId ? "Update Workshop" : "Add Workshop"}
                </button>
              </form>
            </div>
          ) : (
            <div className="card-section">
              <div className="workshops-title">
                <i className="fas fa-list"></i> List of Workshops
                <button className="add-new-btn" onClick={() => setShowForm(true)}>
                  <i className="fas fa-plus"></i> Add New
                </button>
              </div>
              {workshops.length > 0 ? (
                <div className="workshop-cards">
                  {workshops.map((ws) => (
                    <div key={ws.WorkshopID} className="workshop-card">
                      <h3>{ws.WorkshopName}</h3>
                      <p>
                        <strong>Vehicle No:</strong> {ws.VehicleNo}
                      </p>
                      <p>
                        <strong>Date Sent:</strong>{" "}
                        {ws.DateSent ? ws.DateSent.split("T")[0] : "-"}
                      </p>
                      <p>
                        <strong>Contact No:</strong> {ws.ContactNo}
                      </p>
                      <p>
                        <strong>Issue/Repair:</strong> {ws.IssueRepair || "-"}
                      </p>
                      <div className="card-actions">
                        <button
                          className="action-btn edit-btn"
                          title="Edit"
                          onClick={() => handleEdit(ws)}
                        >
                          <i className="fas fa-pencil-alt"></i>
                        </button>
                        <button
                          className="action-btn delete-btn"
                          title="Delete"
                          onClick={() => handleDelete(ws.WorkshopID)}
                        >
                          <i className="fas fa-trash-alt"></i>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="no-data">⚠️ No workshops added yet!</p>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Workshops;
