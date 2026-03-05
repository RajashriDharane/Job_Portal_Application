import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function ViewJobs() {
  const [jobs, setJobs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:8080/findalljob")
      .then((res) => setJobs(res.data))
      .catch(() => alert("Failed to load jobs"));
  }, []);

  const deleteJob = async (jid) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;

    try {
      await axios.delete(
        `http://localhost:8080/deletejobbyjid?jid=${jid}`
      );
      setJobs(jobs.filter((job) => job.jid !== jid));
      alert("Job deleted successfully");
    } catch {
      alert("Delete failed");
    }
  };

  return (
    <div className="container py-5">
      {/* HEADER */}
      <div className="text-center mb-5">
        <h1 className="fw-bold text-primary">Job Openings</h1>
        <p className="text-muted fs-5">
          Discover & manage available job opportunities
        </p>
      </div>

      <div className="row g-4">
        {jobs.length === 0 ? (
          <p className="text-center text-muted">No jobs found</p>
        ) : (
          jobs.map((job) => (
            <div className="col-lg-4 col-md-6" key={job.jid}>
              <div className="card h-100 border-0 shadow-lg rounded-4">

                {/* CARD HEADER */}
                <div className="card-header bg-primary text-white rounded-top-4">
                  <h5 className="mb-0 fw-bold">{job.title}</h5>
                  <small>{job.company}</small>
                </div>

                {/* CARD BODY */}
                <div className="card-body">
                  <span className="badge bg-secondary mb-2">
                    📍 {job.location}
                  </span>

                  <p className="mt-3 mb-1">
                    <b>Experience:</b> {job.exp}
                  </p>

                  <p className="mb-1">
                    <b>Salary:</b> ₹ {job.salary}
                  </p>

                  <p className="text-muted small mt-3">
                    {job.description}
                  </p>
                </div>

                {/* ACTIONS */}
                <div className="card-footer bg-white border-0">
                  <div className="d-grid gap-2">

                    <button
                      className="btn btn-outline-primary fw-semibold"
                      onClick={() => navigate(`/applyjob/${job.jid}`)}
                    >
                      Apply Now
                    </button>

                    <div className="d-flex gap-2">
                      <button
                        className="btn btn-warning w-50 fw-semibold"
                        onClick={() => navigate(`/updatejob/${job.jid}`)}
                      >
                        ✏️ Update
                      </button>

                      <button
                        className="btn btn-danger w-50 fw-semibold"
                        onClick={() => deleteJob(job.jid)}
                      >
                        🗑 Delete
                      </button>
                    </div>

                  </div>
                </div>

              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
