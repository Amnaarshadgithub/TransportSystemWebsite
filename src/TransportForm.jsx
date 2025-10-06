import React, { useState, useEffect } from "react";
import axios from "axios";
import "./TransportForm.css";
import {
  FaUser,
  FaIdCard,
  FaBriefcase,
  FaBuilding,
  FaCar,
  FaMoneyBillWave,
  FaPhone,
  FaEnvelope,
  FaRoute,
} from "react-icons/fa";
import RequestSubmitted from "./RequestSubmitted";

const TransportForm = ({ userCnic }) => {
  const [formData, setFormData] = useState({
    name: "",
    cnic: "",
    designation: "",
    department: "",
    email: "",
    contact: "",
    route: "",
    transportType: "",
    transportFee: "",
  });

  const [routes, setRoutes] = useState([]);
  const [vehicles, setVehicles] = useState([]); // vehicleType + fee
  const [submitted, setSubmitted] = useState(false);
  const [request, setRequest] = useState(null);

  const api = axios.create({
    baseURL: "http://localhost:5000/api",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${localStorage.getItem("token") || ""}`,
    },
  });

  // fetch routes
  useEffect(() => {
    api
      .get("/routes")
      .then((res) => setRoutes(res.data))
      .catch((err) => console.error("Error fetching routes:", err));
  }, []);

  // fetch vehicles (unique types)
  useEffect(() => {
    api
      .get("/vehicles") // 👈 active vehicles fetch karna
      .then((res) => {
        console.log("Vehicles API response:", res.data); // debug

        const uniqueVehicles = [];
        const seen = new Set();

        res.data.forEach((v) => {
          if (!seen.has(v.vehicleType)) {
            seen.add(v.vehicleType);
            uniqueVehicles.push({
              type: v.vehicleType,
              fee: v.fees, // 👈 backend column ka exact naam use karo
            });
          }
        });

        setVehicles(uniqueVehicles);
      })
      .catch((err) => console.error("Error fetching vehicles:", err));
  }, []);

  // fetch user request (if already submitted)
  useEffect(() => {
    if (!userCnic) return;

    api
      .get(`/transport-requests/${userCnic}`)
      .then((res) => {
        setRoutes(res.data.routes || []);
        setRequest(res.data.request);

        if (res.data.request) {
          setFormData({
            name: res.data.request.name || "",
            cnic: res.data.request.cnic || "",
            designation: res.data.request.designation || "",
            department: res.data.request.department || "",
            email: res.data.request.email || "",
            contact: res.data.request.contact || "",
            route: res.data.request.route || "",
            transportType: res.data.request.transportType || "",
            transportFee: res.data.request.transportFee || "",
          });
        }
      })
      .catch((err) => {
        console.error("Error fetching request/routes:", err);
        setRequest(null);
      });
  }, [userCnic]);

  const handleChange = (e) => {
    const { id, value } = e.target;

    if (id === "cnic") {
      setFormData({ ...formData, cnic: value.replace(/\D/g, "").slice(0, 13) });
      return;
    }
    if (id === "contact") {
      setFormData({
        ...formData,
        contact: value.replace(/\D/g, "").slice(0, 11),
      });
      return;
    }
    if (id === "route") {
      setFormData({
        ...formData,
        route: value,
        transportType: "",
        transportFee: "",
      });
      return;
    }
    if (id === "transportType") {
      const selected = vehicles.find((v) => v.type === value);
      console.log("Selected vehicle:", selected); // debug
      setFormData({
        ...formData,
        transportType: value,
        transportFee: selected ? selected.fee : "",
      });
      return;
    }

    setFormData({ ...formData, [id]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.cnic.match(/^\d{13}$/)) {
      alert("Please enter a valid 13-digit CNIC number.");
      return;
    }
    if (!formData.contact.match(/^\d{11}$/)) {
      alert("Please enter a valid 11-digit Contact Number.");
      return;
    }
    if (!formData.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      alert("Please enter a valid Email Address.");
      return;
    }

    api
      .post("/transport-requests", formData)
      .then((res) => {
        console.log("Data saved:", res.data);
        setSubmitted(true);
        setRequest(res.data);
      })
      .catch((err) => {
        console.error("Error saving data:", err.response || err);
        alert("Error submitting form");
      });
  };

  const goBack = () => {
    window.location.href = "/user-dashboard";
  };

  if (submitted) return <RequestSubmitted />;

  return (
    <div className="transport-page">
      <div className="form-container">
        <button className="back-btn" type="button" onClick={goBack}>
          ← Back
        </button>

        <div className="form-header">
          <img
            src="https://weadapt.org/wp-content/uploads/2023/05/pakistan-agricultural-research-council-1600.jpg"
            alt="NARC Logo"
          />
          <h2>National Agriculture Research Center</h2>
        </div>

        {request && (
          <div className="request-status">
            <h3>Your Request Status:</h3>
            <p className={`status ${request.status || "pending"}`}>
              {(request.status || "pending").charAt(0).toUpperCase() +
                (request.status || "pending").slice(1)}
            </p>
            {request.status === "approved" && (
              <p>Your request has been approved. You cannot submit a new request.</p>
            )}
            {request.status === "rejected" && (
              <p>Your request has been rejected. You can submit a new request.</p>
            )}
            {request.status === "pending" && (
              <p>Your request is pending approval. Please wait.</p>
            )}
          </div>
        )}

        {(!request || request.status !== "approved") && (
          <form onSubmit={handleSubmit} noValidate>
            {/* Name */}
            <div className="input-group">
              <FaUser className="icon-user" />
              <input id="name" value={formData.name} onChange={handleChange} placeholder=" " required />
              <label htmlFor="name">Name</label>
            </div>

            {/* CNIC */}
            <div className="input-group">
              <FaIdCard className="icon-id" />
              <input id="cnic" value={formData.cnic} onChange={handleChange} placeholder=" " required />
              <label htmlFor="cnic">CNIC Number (13 digits)</label>
            </div>

            {/* Designation */}
            <div className="input-group">
              <FaBriefcase className="icon-job" />
              <input id="designation" value={formData.designation} onChange={handleChange} placeholder=" " required />
              <label htmlFor="designation">Designation</label>
            </div>

            {/* Department */}
            <div className="input-group">
              <FaBuilding className="icon-building" />
              <input id="department" value={formData.department} onChange={handleChange} placeholder=" " required />
              <label htmlFor="department">Department</label>
            </div>

            {/* Email */}
            <div className="input-group">
              <FaEnvelope className="icon-email" />
              <input id="email" type="email" value={formData.email} onChange={handleChange} placeholder=" " required />
              <label htmlFor="email">Email Address</label>
            </div>

            {/* Contact */}
            <div className="input-group">
              <FaPhone className="icon-phone" />
              <input id="contact" value={formData.contact} onChange={handleChange} placeholder=" " required />
              <label htmlFor="contact">Contact Number (11 digits)</label>
            </div>

            {/* Route */}
            <div className="input-group">
              <FaRoute className="icon-route" />
              <select id="route" value={formData.route} onChange={handleChange} required>
                <option value="" disabled>Select a Route</option>
                {routes.map((r) => (
                  <option key={r.id} value={r.routeName}>{r.routeName}</option>
                ))}
              </select>
              <label htmlFor="route">Select Route</label>
            </div>

            {/* Vehicle Type (dynamic) */}
            <div className="input-group">
              <FaCar className="icon-car" />
              <select id="transportType" value={formData.transportType} onChange={handleChange} required>
                <option value="" disabled>Select Transport</option>
                {vehicles.map((v, idx) => (
                  <option key={idx} value={v.type}>{v.type}</option>
                ))}
              </select>
              <label htmlFor="transportType">Transport Type</label>
            </div>

            {/* Fee (auto-filled) */}
            <div className="input-group">
              <FaMoneyBillWave className="icon-money" />
              <input id="transportFee" value={formData.transportFee} placeholder=" " readOnly />
              <label htmlFor="transportFee">Transport Fee (PKR)</label>
            </div>

            <button type="submit" className="submit-btn">Submit Request</button>
          </form>
        )}
      </div>
    </div>
  );
};

export default TransportForm;
