import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaHome, FaBriefcase, FaClipboardList, FaSignOutAlt } from "react-icons/fa";

function EmployeeNavbar() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("userinfo") || "{}");

  const logout = () => {
    localStorage.removeItem("userinfo");
    navigate("/userlogin");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-success shadow">
      <div className="container-fluid px-4">

        {/* 🔰 LOGO + BRAND */}
        <Link className="navbar-brand d-flex align-items-center gap-2" to="/home">
          <img
            src="/adminlogo.png"
            alt="logo"
            className="nav-logo"
          />
          <span className="fw-bold fs-4">JobPortal</span>
        </Link>

        {/* TOGGLER */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#employeeNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* MENU */}
        <div className="collapse navbar-collapse" id="employeeNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-lg-3">
            <li className="nav-item">
              <Link className="nav-link d-flex align-items-center gap-2" to="/home">
                <FaHome /> Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link d-flex align-items-center gap-2" to="/postjob">
                <FaBriefcase /> Post Job
              </Link>
            </li>
             <li className="nav-item">
              <Link className="nav-link d-flex align-items-center gap-2" to="/viewjob">
                <FaBriefcase /> Jobs
              </Link>
            </li>

            <li className="nav-item">
              <Link
                className="nav-link d-flex align-items-center gap-2"
                to="/applicationdetails"
              >
                <FaClipboardList /> Applications
              </Link>
            </li>
          </ul>

          {/* USER INFO */}
          <div className="d-flex align-items-center gap-3">
            <span className="text-light fw-semibold">
              Welcome {user?.firstname}
            </span>

            <button
              className="btn btn-outline-light btn-sm d-flex align-items-center gap-1"
              onClick={logout}
            >
              <FaSignOutAlt /> Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default EmployeeNavbar;
