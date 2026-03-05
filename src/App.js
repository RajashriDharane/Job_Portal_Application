import React from "react";
import PostJob from "./PostJob";
import "./App.css";
import ViewJobs from "./ViewJobs";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ApplyJobForm from "./ApplyJobForm";
import EmployerApplications from "./ApplicationsDetails";
import UserRegister from "./RegistrationForm";
import UserLogin from "./UserLogin";
import Home from "./Home";
import AdminDashboard from "./AdminDashboard";
import AdminNavBar from "./AdminNavBar";
import UpdateJob from "./UpdateJob";
import AdminDashbord from "./AdminDashboard";
import EmployeeNavbar from "./EmployeeNavBar";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* ✅ Home page for localhost:3000 */}
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />

        {/* Auth */}
        <Route path="/registrationform" element={<UserRegister />} />
        <Route path="/userlogin" element={<UserLogin />} />

        {/* Admin */}
        <Route path="/admin-dashboard" element={<AdminDashbord></AdminDashbord>} />
        <Route path="/postjob" element={<PostJob />} />
        <Route path="/applicationdetails" element={<EmployerApplications />} />

        {/* Employee */}
        <Route path="/viewjob" element={<ViewJobs />} />
        <Route path="/applyjob/:jobId" element={<ApplyJobForm />} />
        <Route path="/updatejob/:jid" element={<UpdateJob />} />
        <Route path="/empnavbar" element={<EmployeeNavbar></EmployeeNavbar>}></Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
