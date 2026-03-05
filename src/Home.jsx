import React from "react";
import "./Home.css";
import { FaBriefcase, FaUsers, FaSearch, FaBuilding } from "react-icons/fa";

function Home() {
  return (
    <div className="home-container">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-content">
          <h1>Find Your Dream Job Today</h1>
          <p>
            Connecting talented professionals with top companies.
            Your career starts here.
          </p>

          <div className="hero-buttons">
            <a href="/userlogin" className="btn primary">Login</a>
            <a href="/registrationform" className="btn secondary">Register</a>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            alt="Job Portal"
          />
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <h2>Why Choose Our Job Portal?</h2>

        <div className="feature-grid">
          <div className="feature-card">
            <FaSearch />
            <h3>Search Jobs</h3>
            <p>Find jobs based on skills, role, and location.</p>
          </div>

          <div className="feature-card">
            <FaBriefcase />
            <h3>Apply Easily</h3>
            <p>Apply to jobs with one click using your profile.</p>
          </div>

          <div className="feature-card">
            <FaUsers />
            <h3>For Employers</h3>
            <p>Post jobs and manage applications efficiently.</p>
          </div>

          <div className="feature-card">
            <FaBuilding />
            <h3>Trusted Companies</h3>
            <p>Work with verified employers and organizations.</p>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="cta">
        <h2>Start Your Journey With Us</h2>
        <p>Whether you are a Job Seeker or an Employer, we have you covered.</p>

        <div className="hero-buttons">
          <a href="/jobs" className="btn primary">Browse Jobs</a>
          <a href="/admin-dashboard" className="btn secondary">
            Employer Dashboard
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>© 2026 Job Portal Application | All Rights Reserved</p>
      </footer>

    </div>
  );
}

export default Home;
