import React, { useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";

export default function ApplyJobForm() {
  const { jobId } = useParams();

  const [formData, setFormData] = useState({
    name: "",
    education: "",
    email: "",
    contact: "",
    skills: "",
    profileBase64: "",
    resumeBase64: ""
  });

  // 🔹 Convert file to Base64
  const handleFile = (e, field) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData(prev => ({ ...prev, [field]: reader.result }));
    };
    reader.readAsDataURL(file);
  };

  const submitApplication = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://localhost:8080/applyjob", {
        jobId,
        ...formData
      }, {
        headers: { "Content-Type": "application/json" }
      });

      alert("✅ Application submitted successfully");
    } catch (err) {
      alert("❌ Application failed");
    }
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-lg-8">

          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-header bg-primary text-white text-center">
              <h4 className="mb-0">Apply for Job</h4>
              <small>Job ID: {jobId}</small>
            </div>

            <div className="card-body p-4">

              <form onSubmit={submitApplication}>

                {/* PERSONAL INFO */}
                <h6 className="text-primary mb-3">👤 Personal Information</h6>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Full Name</label>
                    <input className="form-control"
                      placeholder="Enter your name"
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      required />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Education</label>
                    <input className="form-control"
                      placeholder="Degree / Qualification"
                      onChange={e => setFormData({ ...formData, education: e.target.value })}
                      required />
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control"
                      placeholder="example@gmail.com"
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      required />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Contact</label>
                    <input className="form-control"
                      placeholder="Mobile number"
                      onChange={e => setFormData({ ...formData, contact: e.target.value })}
                      required />
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Skills</label>
                  <input className="form-control"
                    placeholder="Java, React, SQL"
                    onChange={e => setFormData({ ...formData, skills: e.target.value })}
                    required />
                </div>

                {/* DOCUMENT UPLOAD */}
                <h6 className="text-primary mt-4 mb-3">📎 Documents</h6>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Profile Photo</label>
                    <input type="file" className="form-control"
                      accept="image/*"
                      onChange={e => handleFile(e, "profileBase64")}
                      required />

                    {formData.profileBase64 && (
                      <img
                        src={formData.profileBase64}
                        alt="Preview"
                        className="mt-2 rounded-circle shadow"
                        width="80"
                        height="80"
                      />
                    )}
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Resume</label>
                    <input type="file" className="form-control"
                      accept=".pdf,.doc,.docx"
                      onChange={e => handleFile(e, "resumeBase64")}
                      required />
                  </div>
                </div>

                <div className="text-center mt-4">
                  <button className="btn btn-success px-5 py-2 rounded-pill">
                    🚀 Submit Application
                  </button>
                </div>

              </form>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
