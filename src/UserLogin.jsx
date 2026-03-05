import React, { useState } from "react";
import axios from "axios";
import "./UserRegister.css";
import { FaUser, FaLock, FaUserShield } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function UserLogin() {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    username: "",
    password: "",
    role: ""
  });

  const [errors, setErrors] = useState({});
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setLoginData({ ...loginData, [name]: value });
  };

  const validate = () => {
    let temp = {};

    if (!loginData.username) temp.username = "Username required";
    if (!loginData.password) temp.password = "Password required";
    if (!loginData.role) temp.role = "Select role";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);

    try {
      const res = await axios.post(
        "http://localhost:8080/login",
        loginData
      );

      // ✅ SAVE USER INFO FOR NAVBAR
      const userInfo = {
        firstname: res.data.username,       // 👈 important
        role: res.data.role.toLowerCase()   // admin / employee
      };

      localStorage.setItem("userinfo", JSON.stringify(userInfo));

      alert(`✅ Welcome ${userInfo.firstname}`);

      // ✅ ROLE BASED REDIRECT
      if (userInfo.role === "admin") {
        navigate("/admin-dashboard");
      } else {
        navigate("/empnavbar");
      }

    } catch (err) {
      alert("❌ Invalid username or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reg-bg">
      <div className="reg-card">
        <h2>Welcome Back</h2>
        <p className="sub-text">Login to Job Portal</p>

        <form onSubmit={handleSubmit}>
          {/* USERNAME */}
          <div className="input-group">
            <FaUser />
            <input
              name="username"
              placeholder="Username"
              onChange={handleChange}
            />
          </div>
          <small>{errors.username}</small>

          {/* PASSWORD */}
          <div className="input-group">
            <FaLock />
            <input
              type={showPass ? "text" : "password"}
              name="password"
              placeholder="Password"
              onChange={handleChange}
            />
            <span
              className="toggle"
              onClick={() => setShowPass(!showPass)}
            >
              {showPass ? "🙈" : "👁"}
            </span>
          </div>
          <small>{errors.password}</small>

          {/* ROLE */}
          <div className="input-group">
            <FaUserShield />
            <select name="role" onChange={handleChange}>
              <option value="">Select Role</option>
              <option value="Admin">Admin</option>
              <option value="Employee">Employee</option>
            </select>
          </div>
          <small>{errors.role}</small>

          <button type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p className="login-link">
          New user? <a href="/register">Create Account</a>
        </p>
      </div>
    </div>
  );
}

export default UserLogin;
