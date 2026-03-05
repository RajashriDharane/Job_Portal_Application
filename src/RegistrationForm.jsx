import React, { useState } from "react";
import axios from "axios";
import "./UserRegister.css";
import { FaUser, FaEnvelope, FaLock, FaPhone } from "react-icons/fa";

function UserRegister() {

  const [user, setUser] = useState({
    name: "",
    lastname: "",
    gender: "",
    contactno: "",
    email: "",
    username: "",
    password: "",
    confirmpassword: "",
    role: ""
  });

  const [errors, setErrors] = useState({});
  const [showPass, setShowPass] = useState(false);

  const handleChange = (e) => {
    let { name, value } = e.target;
    setUser({ ...user, [name]: value });
  };

  const passwordStrength = () => {
    if (user.password.length >= 8) return "strong";
    if (user.password.length >= 6) return "medium";
    return "weak";
  };

  const validate = () => {
    let temp = {};

    if (!user.name) temp.name = "First name required";
    if (!user.lastname) temp.lastname = "Last name required";
    if (!user.gender) temp.gender = "Select gender";

    if (!user.contactno || !/^[0-9]{10}$/.test(user.contactno))
      temp.contactno = "Valid 10-digit number required";

    if (!user.email || !/\S+@\S+\.\S+/.test(user.email))
      temp.email = "Valid email required";

    if (!user.username) temp.username = "Username required";

    if (!user.password || user.password.length < 6)
      temp.password = "Min 6 characters";

    if (user.password !== user.confirmpassword)
      temp.confirmpassword = "Passwords do not match";

    if (!user.role) temp.role = "Select role";

    setErrors(temp);
    return Object.keys(temp).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      await axios.post("http://localhost:8080/register", user);
      alert("🎉 Registration Successful");
    } catch {
      alert("❌ Registration Failed");
    }
  };

  return (
    <div className="reg-bg">
      <div className="reg-card">
        <h2>Create Account</h2>
        <p className="sub-text">Professional Job Portal Access</p>

        <form onSubmit={handleSubmit}>

          {/* NAME */}
          <div className="input-group">
            <FaUser />
            <input name="name" placeholder="First Name" onChange={handleChange} />
          </div>

          <div className="input-group">
            <FaUser />
            <input name="lastname" placeholder="Last Name" onChange={handleChange} />
          </div>
          <small>{errors.name || errors.lastname}</small>

          {/* GENDER */}
          <select name="gender" onChange={handleChange}>
            <option value="">Select Gender</option>
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>
          <small>{errors.gender}</small>

          {/* CONTACT */}
          <div className="input-group">
            <FaPhone />
            <input name="contactno" placeholder="Contact Number" onChange={handleChange} />
          </div>
          <small>{errors.contactno}</small>

          {/* EMAIL */}
          <div className="input-group">
            <FaEnvelope />
            <input name="email" placeholder="Email Address" onChange={handleChange} />
          </div>
          <small>{errors.email}</small>

          {/* USERNAME */}
          <div className="input-group">
            <FaUser />
            <input name="username" placeholder="Username" onChange={handleChange} />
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
            <span onClick={() => setShowPass(!showPass)} className="toggle">
              {showPass ? "🙈" : "👁"}
            </span>
          </div>

          <div className={`strength ${passwordStrength()}`}>
            Password strength: {passwordStrength()}
          </div>

          {/* CONFIRM PASSWORD */}
          <input
            type="password"
            name="confirmpassword"
            placeholder="Confirm Password"
            onChange={handleChange}
          />
          <small>{errors.confirmpassword}</small>

          {/* ROLE */}
          <select name="role" onChange={handleChange}>
            <option value="">Select Role</option>
            <option value="Admin">Admin</option>
            <option value="Employee">Employee</option>
          </select>
          <small>{errors.role}</small>

          <button type="submit">Create Account</button>
        </form>

        <p className="login-link">
          Already registered? <a href="/userlogin">Login here</a>
        </p>
      </div>
    </div>
  );
}

export default UserRegister;
