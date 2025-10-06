import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import {
  FaTruck,
  FaUsers,
  FaRoute,
  FaCheckCircle,
  FaBullseye,
  FaAward,
  FaBus,
  FaHome,
  FaInfoCircle,
  FaConciergeBell,
  FaEnvelope,
} from "react-icons/fa";

const Home = () => {
  const navigate = useNavigate();

  // Mobile menu toggle
  useEffect(() => {
    const navMenu = document.querySelector(".nav-menu");

    const toggleMenu = () => {
      navMenu.classList.toggle("active");
    };
  }, []);

  return (
    <>
      {/* Header / Navbar */}
      <header class="site-header">
    <div class="brand">
      <img src="https://weadapt.org/wp-content/uploads/2023/05/pakistan-agricultural-research-council-1600.jpg" alt="NARC Logo" class="logo" />
      <div class="brand-text">
        <span class="brand-name1">National Agriculture Research Center</span>
        
      </div>
    </div>

    <nav class="main-nav" aria-label="Primary">
  <ul>
    <li>
      <a href="#home">
        <FaHome style={{ marginRight: "6px" }} /> Home
      </a>
    </li>
    <li>
      <a href="#about">
        <FaInfoCircle style={{ marginRight: "6px" }} /> About Us
      </a>
    </li>
    <li>
      <a href="#services">
        <FaConciergeBell style={{ marginRight: "6px" }} /> Services
      </a>
    </li>
    <li>
      <a href="#contact">
        <FaEnvelope style={{ marginRight: "6px" }} /> Contact
      </a>
    </li>
  </ul>
</nav>


    <div class="actions">
      <a href="/login" class="btn btn-login">Login</a>
  <a href="/signup" class="btn btn-signup">Sign Up</a>


      <button class="hamburger" aria-label="menu" aria-expanded="false">
        <span></span><span></span><span></span>
      </button>
    </div>
  </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-container">
          <h1>
            Transport Management
            <br />
            for NARC
          </h1>
          <p>
            Efficient Vehicle management, employee coordination, and route
            optimization for Pakistan's premier agricultural research center.
          </p>

          <div className="hero-buttons">
            <button
              className="btn btn-primary"
              onClick={() => navigate("/login")}
            >
              Get Started
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => navigate("/signup")}
            >
              Sign Up Today
            </button>
          </div>

          <div className="stats">
            <div className="stat-item">
              <div className="stat-icon">
                <FaTruck />
              </div>
              <div className="stat-number">50+</div>
              <div className="stat-label">Active Vehicles</div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">
                <FaUsers />
              </div>
              <div className="stat-number">200+</div>
              <div className="stat-label">Employees</div>
            </div>
            <div className="stat-item">
              <div className="stat-icon">
                <FaRoute />
              </div>
              <div className="stat-number">25+</div>
              <div className="stat-label">Active Routes</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">About NARC Transport</h2>
            <p className="section-subtitle">
              Leading Pakistan's agricultural research with smart transport
              solutions
            </p>
          </div>

          <div className="about-content">
            <div className="about-text">
              <h2>
                Empowering Agricultural Research Through Smart Transportation
              </h2>
              <p>
                The National Agricultural Research Centre (NARC) Transport
                Management System represents a modern approach to fleet
                management, designed specifically for Pakistan's premier
                agricultural research institution.
              </p>
              <p>
                Our platform streamlines vehicle operations, employee
                coordination, route optimization, and maintenance scheduling to
                ensure efficient transportation services.
              </p>

              <div className="stats-grid">
                <div className="stat-badge">
                  <FaCheckCircle /> 50+ Vehicles
                </div>
                <div className="stat-badge">
                  <FaCheckCircle /> 200+ Employees
                </div>
                <div className="stat-badge">
                  <FaCheckCircle /> 25+ Routes
                </div>
                <div className="stat-badge">
                  <FaCheckCircle /> 99.9% Uptime
                </div>
                <div className="stat-badge">
                  <FaCheckCircle /> 24/7 Support
                </div>
              </div>
            </div>

            <div className="about-values">
              <div className="value-item">
                <div className="value-icon">
                  <FaBullseye />
                </div>
                <div className="value-content">
                  <h3>Mission</h3>
                  <p>Efficient and modern transport management solutions.</p>
                </div>
              </div>
              <div className="value-item">
                <div className="value-icon">
                  <FaAward />
                </div>
                <div className="value-content">
                  <h3>Excellence</h3>
                  <p>Committed to delivering high-quality service.</p>
                </div>
              </div>
              <div className="value-item">
                <div className="value-icon">
                  <FaUsers />
                </div>
                <div className="value-content">
                  <h3>Community</h3>
                  <p>Supporting NARC’s mission with seamless transport.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="trust" id="services">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Trusted by NARC Community</h2>
            <p className="section-subtitle">
              Supporting Pakistan's agricultural research mission since inception
            </p>
          </div>
          <div className="trust-stats">
            <div className="trust-stat">
              <div className="trust-number blue">10+</div>
              <div className="trust-label">Years Experience</div>
            </div>
            <div className="trust-stat">
              <div className="trust-number blue">50+</div>
              <div className="trust-label">Vehicles</div>
            </div>
            <div className="trust-stat">
              <div className="trust-number green">1000+</div>
              <div className="trust-label">Daily Trips</div>
            </div>
            <div className="trust-stat">
              <div className="trust-number gray">24/7</div>
              <div className="trust-label">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" id="contact">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <div
                className="logo"
                style={{ color: "white", marginBottom: "1rem" }}
              >
                <FaBus /> NARC Transport
              </div>
              <p>
                Smart transport management solutions for Pakistan's National
                Agricultural Research Centre.
              </p>
            </div>

            <div className="footer-section">
              <h3>Quick Links</h3>
              <a href="#home">Home</a>
              <a href="#about">About Us</a>
              <a href="#services">Services</a>
              <a href="#contact">Contact</a>
            </div>

            <div className="footer-section">
              <h3>Services</h3>
              <a href="#">Vehicle Management</a>
              <a href="#">Employee Coordination</a>
              <a href="#">Route Optimization</a>
              <a href="#">Maintenance</a>
            </div>

            <div className="footer-section">
              <h3>Contact</h3>
              <p>NARC, Park Road, Islamabad</p>
              <p>+92-51-9255034</p>
              <p>transport@narc.gov.pk</p>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; 2024 NARC Transport. All rights reserved.</p>
            <div className="footer-links">
              <a href="#">Privacy Policy</a>
              <a href="#">Terms</a>
              <a href="#">Support</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Home;
