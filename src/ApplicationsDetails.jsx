import React, { useEffect, useState } from "react";
import axios from "axios";

export default function EmployerApplications() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:8080/findallapplication")
      .then(res => setApplications(res.data))
      .catch(() => alert("Failed to load applications"));
  }, []);

  // 📧 SEND MAIL FUNCTION
  const sendMail = (email, name) => {
    const mailData = {
      to: email,
      subject: "Job Application Update",
      body: `Hello ${name},

Your job application has been reviewed by the employer.

We will contact you soon with further updates.

Regards,
Job Portal Team`
    };

    axios
      .post("http://localhost:8080/send-mail", mailData)
      .then(() => alert("📧 Mail sent successfully"))
      .catch(() => alert("❌ Failed to send mail"));
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4 fw-bold">
        📥 Job Applications Received
      </h2>

      <div className="row">
        {applications.length === 0 ? (
          <p className="text-center text-muted">No applications found</p>
        ) : (
          applications.map(app => (
            <div className="col-lg-4 col-md-6 mb-4" key={app.id}>
              <div className="card shadow-lg border-0 h-100 app-card">

                {/* PROFILE IMAGE */}
                <div className="text-center mt-4">
                  <img
                    src={
                      app.profileBase64
                        ? app.profileBase64
                        : "https://via.placeholder.com/100"
                    }
                    alt="Profile"
                    className="rounded-circle shadow"
                    width="100"
                    height="100"
                    style={{ objectFit: "cover" }}
                  />
                </div>

                {/* CARD BODY */}
                <div className="card-body text-center">
                  <h5 className="fw-bold text-primary mb-1">
                    {app.name}
                  </h5>

                  <p className="text-muted mb-1">🎓 {app.education}</p>
                  <p className="mb-1">📧 {app.email}</p>
                  <p className="mb-1">📞 {app.contact}</p>
                  <p className="mb-2">🛠 {app.skills}</p>

                  <span className="badge bg-info">
                    Job ID: {app.jobId}
                  </span>
                </div>

                {/* FOOTER */}
                <div className="card-footer bg-white border-0 text-center d-flex justify-content-center gap-2">
                  {app.resumeBase64 ? (
                    <a
                      href={app.resumeBase64}
                      download={`Resume_${app.name}`}
                      className="btn btn-outline-primary btn-sm"
                    >
                      📄 Resume
                    </a>
                  ) : (
                    <span className="text-muted small">
                      Resume not uploaded
                    </span>
                  )}

                  <button
                    className="btn btn-success btn-sm"
                    onClick={() => sendMail(app.email, app.name)}
                  >
                    📧 Send Mail
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      <style>
        {`
          .app-card {
            border-radius: 16px;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
          }

          .app-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 15px 30px rgba(0,0,0,0.15);
          }
        `}
      </style>
    </div>
  );
}
