import React from "react";
import { Link, useNavigate } from "react-router-dom";

function EmployeeNavbar() {
  const navigate = useNavigate();

  // get user info from localStorage
  const user = JSON.parse(localStorage.getItem("userinfo") || "{}");

  const logout = () => {
    localStorage.removeItem("userinfo");
    navigate("/userlogin");
  };

  return (
    <nav className="navbar navbar-expand-lg bg-success">
      <div className="container-fluid">
        <Link className="navbar-brand text-light fs-2" to="/home">
          Job Portal
        </Link>

        <ul className="navbar-nav me-auto">
          <li className="nav-item">
            <Link className="nav-link text-light fs-5" to="/home">
              Home
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link text-light fs-5" to="/viewjob">
              View Jobs
            </Link>
          </li>
        </ul>

        <div className="d-flex gap-3 align-items-center">
          <span className="text-light fs-5">
            Welcome, {user?.firstname}
          </span>

          <button className="btn btn-light" onClick={logout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}






export default EmployeeNavbar;
