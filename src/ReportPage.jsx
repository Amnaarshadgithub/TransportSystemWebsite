import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import {
  FaUser,
  FaIdCard,
  FaBriefcase,
  FaPhone,
  FaRoute,
  FaBus,
  FaMoneyBill,
  FaCheckCircle,
  FaEnvelope,
  FaBuilding,
  FaCalendarAlt,
  FaTimesCircle,
  FaClock,
  FaUsers, // ✅ FIXED: Added import
} from "react-icons/fa";
import "./ReportPage.css";

const ReportPage = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState("");
  const [reportData, setReportData] = useState(null);

  const [departments, setDepartments] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState("");
  const [deptReportData, setDeptReportData] = useState(null);

  const reportRef = useRef();

  // ✅ Fetch all users
  useEffect(() => {
    fetch("http://localhost:5000/api/reports/users")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setUsers(data);
        } else {
          setUsers([]);
        }
      })
      .catch(() => setUsers([]));
  }, []);

  // ✅ Fetch selected user report
  useEffect(() => {
    if (selectedUser) {
      fetch(`http://localhost:5000/api/reports/report/${selectedUser}`)
        .then((res) => res.json())
        .then((data) => setReportData(data))
        .catch(() => setReportData(null));
    } else {
      setReportData(null);
    }
  }, [selectedUser]);

  // ✅ Fetch all departments
  useEffect(() => {
    fetch("http://localhost:5000/api/reports/departments")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setDepartments(data);
        } else {
          setDepartments([]);
        }
      })
      .catch(() => setDepartments([]));
  }, []);

  // ✅ Fetch department report
  useEffect(() => {
    if (selectedDepartment) {
      fetch(
        `http://localhost:5000/api/reports/department/${selectedDepartment}`
      )
        .then((res) => res.json())
        .then((data) => setDeptReportData(data))
        .catch(() => setDeptReportData(null));
    } else {
      setDeptReportData(null);
    }
  }, [selectedDepartment]);

  // ✅ PDF Download
  const handleDownloadPDF = () => {
    const input = reportRef.current;
    if (!input) return;

    html2canvas(input, {
      scale: 2,
      ignoreElements: (el) => el.classList.contains("no-pdf"),
    }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("p", "mm", "a4");
      const pageWidth = pdf.internal.pageSize.getWidth();
      const imgHeight = (canvas.height * pageWidth) / canvas.width;
      pdf.addImage(imgData, "PNG", 0, 0, pageWidth, imgHeight);
      pdf.save(`${selectedUser || "Department"}_Report.pdf`);
    });
  };

  // ✅ Status Icon Render
  const renderStatusIcon = (status) => {
    if (status === "APPROVED")
      return <FaCheckCircle className="status-icon approved" />;
    if (status === "REJECTED")
      return <FaTimesCircle className="status-icon rejected" />;
    return <FaClock className="status-icon pending" />;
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
            <li>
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
            <li className="active">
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

      {/* Report Content */}
      <main className="report-container">
        {/* ✅ User Selection */}
        <div className="user-selection-card">
          <label htmlFor="user-select">Select User for Report</label>
          <select
            id="user-select"
            value={selectedUser}
            onChange={(e) => setSelectedUser(e.target.value)}
          >
            <option value="">-- Select a User --</option>
            {Array.isArray(users) &&
              users.map((u, idx) => (
                <option key={idx} value={u.name}>
                  {u.name}
                </option>
              ))}
          </select>
        </div>

        {/* ✅ Department Selection */}
        <div className="user-selection-card">
          <label htmlFor="dept-select">Select Department for Report</label>
          <select
            id="dept-select"
            value={selectedDepartment}
            onChange={(e) => setSelectedDepartment(e.target.value)}
          >
            <option value="">-- Select a Department --</option>
            {Array.isArray(departments) &&
              departments.map((d) => (
                <option key={d.department_id} value={d.department_id}>
                  {d.department_name}
                </option>
              ))}
          </select>
        </div>

        {/* ✅ User Report */}
        {reportData && (
          <div className="report-card wide animate-fade" ref={reportRef}>
            <div className="report-header">
              <div className="logo-circle">
                <img
                  src="https://weadapt.org/wp-content/uploads/2023/05/pakistan-agricultural-research-council-1600.jpg"
                  alt="NARC Logo"
                  className="report-logo"
                />
              </div>
              <div className="header-text">
                <h2>National Agricultural Research Centre </h2>
              </div>
            </div>

            <div className="report-body">
              <div className="field-row">
                <div className="form-field with-icon">
                  <FaUser className="field-icon icon-user" />
                  <label>FULL NAME</label>
                  <input type="text" value={reportData.name || ""} readOnly />
                </div>
                <div className="form-field with-icon">
                  <FaIdCard className="field-icon icon-id" />
                  <label>CNIC NUMBER</label>
                  <input type="text" value={reportData.cnic || ""} readOnly />
                </div>
                <div className="form-field with-icon">
                  <FaBriefcase className="field-icon icon-job" />
                  <label>DESIGNATION</label>
                  <input
                    type="text"
                    value={reportData.designation || ""}
                    readOnly
                  />
                </div>
              </div>

              <div className="field-row">
                <div className="form-field with-icon">
                  <FaPhone className="field-icon icon-phone" />
                  <label>CONTACT NUMBER</label>
                  <input type="text" value={reportData.contact || ""} readOnly />
                </div>
                <div className="form-field with-icon">
                  <FaEnvelope className="field-icon icon-email" />
                  <label>EMAIL ADDRESS</label>
                  <input type="text" value={reportData.email || ""} readOnly />
                </div>
                <div className="form-field with-icon">
                  <FaRoute className="field-icon icon-route" />
                  <label>ROUTE</label>
                  <input type="text" value={reportData.route || ""} readOnly />
                </div>
              </div>

              <div className="field-row">
                <div className="form-field with-icon">
                  <FaBus className="field-icon icon-bus" />
                  <label>TRANSPORT TYPE</label>
                  <input
                    type="text"
                    value={reportData.transportType || ""}
                    readOnly
                  />
                </div>
                <div className="form-field with-icon">
                  <FaMoneyBill className="field-icon icon-money" />
                  <label>FEES (PKR)</label>
                  <input
                    type="text"
                    value={reportData.transportFee || ""}
                    readOnly
                  />
                </div>
                <div className="form-field with-icon">
                  <label>STATUS</label>
                  <div
                    className={`status-badge ${
                      reportData.status === "APPROVED"
                        ? "approved"
                        : reportData.status === "REJECTED"
                        ? "rejected"
                        : "pending"
                    }`}
                  >
                    {renderStatusIcon(reportData.status)}
                    <span className="ml-2">{reportData.status}</span>
                  </div>
                </div>
              </div>

              <div className="field-row">
                <div className="form-field with-icon">
                  <FaBuilding className="field-icon icon-dept" />
                  <label>DEPARTMENT</label>
                  <input
                    type="text"
                    value={reportData.department || ""}
                    readOnly
                  />
                </div>
                <div className="form-field with-icon">
                  <FaCalendarAlt className="field-icon icon-date" />
                  <label>APPLICATION DATE</label>
                  <input
                    type="text"
                    value={reportData.created_at || ""}
                    readOnly
                  />
                </div>
              </div>
            </div>

            <div className="report-footer">
              <div className="signature-area">
                <div className="signature-line"></div>
                <p>Admin Signature</p>
              </div>
            </div>
          </div>
        )}

        {/* ✅ Department Report */}
        {deptReportData && (
          <div className="report-card wide animate-fade" ref={reportRef}>
            <div className="report-header">
              <div className="logo-circle">
                <img
                  src="https://weadapt.org/wp-content/uploads/2023/05/pakistan-agricultural-research-council-1600.jpg"
                  alt="NARC Logo"
                  className="report-logo"
                />
              </div>
              <div className="header-text">
                <h2>National Agricultural Research Centre</h2>
                <h3>{deptReportData.department_name} Department Report</h3>
              </div>
            </div>

            <div className="report-body">
              <div className="field-row">
                <div className="form-field with-icon">
                  <FaBuilding className="field-icon icon-dept" />
                  <label>Department Name</label>
                  <input
                    type="text"
                    value={deptReportData.department_name || ""}
                    readOnly
                  />
                </div>
                <div className="form-field with-icon">
                  <FaPhone className="field-icon icon-phone" />
                  <label>Phone Number</label>
                  <input
                    type="text"
                    value={deptReportData.phone_no || ""}
                    readOnly
                  />
                </div>
              </div>

               <div className="field-row">
        <div className="form-field with-icon">
          <FaUsers className="field-icon icon-users" />
          <label>Total Employees</label>
          <input
            type="text"
            value={
              deptReportData.employees
                ? deptReportData.employees.length
                : 0
            }
            readOnly
          />
        </div>
      </div>


             <div className="field-row">
  <div className="form-field with-icon">
    <label>Employees in this Department</label>
    <textarea
      rows={deptReportData.employees ? deptReportData.employees.length : 1}
      value={deptReportData.employees ? deptReportData.employees.join(", ") : ""}
      readOnly
      className="readonly-textarea"
    />
  </div>
</div>

            </div>

            <div className="report-footer">
              <div className="signature-area">
                <div className="signature-line"></div>
                <p>Admin Signature</p>
              </div>
            </div>
          </div>
        )}

        {(reportData || deptReportData) && (
          <button
            className="download-button no-pdf pulse"
            onClick={handleDownloadPDF}
          >
            📄 DOWNLOAD PDF REPORT
          </button>
        )}
      </main>
    </div>
  );
};

export default ReportPage;