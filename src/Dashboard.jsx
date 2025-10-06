import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import {
  FaBuilding,
  FaUsers,
  FaBus,
  FaRoute,
  FaTools,
  FaFileAlt,
  FaChartLine,
  FaUserShield,
} from "react-icons/fa";
import "./Dashboard.css";

const Dashboard = () => {
  const [counts, setCounts] = useState({
    departments: 0,
    employees: 0,
    vehicles: 0,
    routes: 0,
    workshops: 0,
    applications: 0,
    reports: 0,
  });

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/counts")
      .then((res) => {
        const data = res.data || {};
        const updatedCounts = {
          departments: data.departments || 0,
          employees: data.employees || 0,
          vehicles: data.vehicles || 0,
          routes: data.routes || 0,
          workshops: data.workshops || 0,
          applications: data.applications || 0,
          reports: data.reports || 0,
        };
        setCounts(updatedCounts);

        function animateCounter(element, target) {
          let current = 0;
          const increment = Math.ceil(target / 50);
          const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
              current = target;
              clearInterval(timer);
            }
            element.textContent = current;
          }, 30);
        }

        document.querySelectorAll(".stat-card .stat-number").forEach((num) => {
          const target = parseInt(num.getAttribute("data-target"), 10) || 0;
          animateCounter(num, target);
        });
      })
      .catch((err) => console.error("Counts fetch error:", err));
  }, []);

  const dashboardCards = [
    { key: "departments", label: "TOTAL DEPARTMENTS", number: counts.departments, icon: <FaBuilding />, color: "#0076fdff" },
    { key: "employees", label: "TOTAL EMPLOYEES", number: counts.employees, icon: <FaUsers />, color: "#50b89e" },
    { key: "vehicles", label: "TOTAL VEHICLES", number: counts.vehicles, icon: <FaBus />, color: "#9b59b6" },
    { key: "routes", label: "TOTAL ROUTES", number: counts.routes, icon: <FaRoute />, color: "#f5a623" },
    { key: "workshops", label: "TOTAL WORKSHOPS", number: counts.workshops, icon: <FaTools />, color: "#e74c3c" },
    { key: "applications", label: "TOTAL APPLICATIONS", number: counts.applications, icon: <FaFileAlt />, color: "#4a90e2" },
    { key: "reports", label: "TOTAL REPORTS", number: counts.reports, icon: <FaChartLine />, color: "#50b89e" },
  ];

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
            <li className="active"><Link to="/dashboard"><i className="fas fa-th-large"></i><span>Dashboard</span></Link></li>
            <li><Link to="/departments"><i className="fas fa-building"></i><span>Departments</span></Link></li>
            <li><Link to="/employees"><i className="fas fa-users"></i><span>Employees</span></Link></li>
            <li><Link to="/vehicles"><i className="fas fa-bus"></i><span>Vehicles</span></Link></li>
            <li><Link to="/routes"><i className="fas fa-route"></i><span>Routes</span></Link></li>
            <li><Link to="/workshops"><i className="fas fa-tools"></i><span>Workshops</span></Link></li>
            <li><Link to="/applications"><i className="fas fa-file-alt"></i><span>Applications</span></Link></li>
            <li><Link to="/report"><i className="fas fa-chart-line"></i><span>Reports</span></Link></li>
          </ul>
        </nav>
        <div className="sidebar-logout">
          <Link to="/"><i className="fas fa-sign-out-alt"></i><span>Logout</span></Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {/* Animated Welcome Header */}
        <header className="main-header animated-header">
          <div className="header-welcome">
            <FaUserShield className="header-icon" />
            {/* Dark color added here */}
            <span className="welcome-text" style={{ color: "#222", fontWeight: "bold" }}>
              Welcome Admin
            </span>
          </div>
        </header>

        <div className="dashboard-overview">
          {/* Container for Stat Cards with background */}
          <div className="stats-container">
            <div className="stats-grid">
              {dashboardCards.map((card) => (
                <div key={card.key} className="stat-card" style={{ "--card-color": card.color }} data-key={card.key}>
                  <div className="stat-info">
                    <span className="stat-label">{card.label}</span>
                    <span className="stat-number" data-target={card.number}>{card.number}</span>
                  </div>
                  <div className="stat-icon-wrapper">{card.icon}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="quick-actions-card-container">
            <div className="quick-actions-header">Quick Actions</div>
            <div className="quick-actions-grid">
              <Link to="/vehicles" className="quick-action-btn action-blue">Add Vehicle</Link>
              <Link to="/routes" className="quick-action-btn action-green">New Route</Link>
              <Link to="/report" className="quick-action-btn action-orange full-width-btn">View Reports</Link>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
