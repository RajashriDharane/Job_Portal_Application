import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function UpdateJob() {

  const { jid } = useParams();
  const navigate = useNavigate();

  const [job, setJob] = useState({
    title: "",
    company: "",
    location: "",
    exp: "",
    salary: "",
    description: ""
  });

  // 🔹 Load job by ID
  useEffect(() => {
    axios
      .get(`http://localhost:8080/findbyjid?jid=${jid}`)
      .then(res => setJob(res.data))
      .catch(() => alert("Failed to load job details"));
  }, [jid]);

  // 🔹 Handle input change
  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  // 🔹 Update job
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(
        `http://localhost:8080/updatebyjid?jid=${jid}`,
        job
      );

      alert("Job updated successfully");
      navigate("/viewjob");   // or home page
    } catch {
      alert("Update failed");
    }
  };

  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4 fw-bold">✏️ Update Job</h2>

      <div className="card shadow p-4">
        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">Job Title</label>
            <input
              type="text"
              name="title"
              value={job.title}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Company</label>
            <input
              type="text"
              name="company"
              value={job.company}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Location</label>
            <input
              type="text"
              name="location"
              value={job.location}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Experience</label>
            <input
              type="text"
              name="exp"
              value={job.exp}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Salary</label>
            <input
              type="number"
              name="salary"
              value={job.salary}
              onChange={handleChange}
              className="form-control"
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Description</label>
            <textarea
              name="description"
              value={job.description}
              onChange={handleChange}
              className="form-control"
              rows="3"
              required
            ></textarea>
          </div>

          <button type="submit" className="btn btn-success w-100">
            Update Job
          </button>

        </form>
      </div>
    </div>
  );
}
