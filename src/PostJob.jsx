import React, { useState } from "react";
import axios from "axios";

export default function PostJob() {

  let [title, setTitle] = useState("");
  let [description, setDescription] = useState("");
  let [location, setLocation] = useState("");
  let [company, setCompany] = useState("");
  let [salary, setSalary] = useState("");
  let [bond, setBond] = useState("");
  let [exp, setExp] = useState("");

 let postjob=(e)=>{
  e.preventDefault();
  let job={title,description,location,company,salary,bond,exp}
  axios.post("http://localhost:8080/addjob",job)
  .then((r)=>{
  alert(r.data)
  })
  .catch((error)=>{
    alert("Error....")
  })
 }
  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-8">

          <div className="card shadow-lg border-0">
            <div className="card-header bg-primary text-white text-center">
              <h4 className="mb-0">Post a New Job</h4>
            </div>

            <div className="card-body p-4">
              <form onSubmit={postjob}>

                <div className="mb-3">
                  <label className="form-label">Job Title</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Java Developer"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Job Description</label>
                  <textarea
                    className="form-control"
                    rows="3"
                    placeholder="Enter job description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                  />
                </div>

                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Location</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="City"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      required
                    />
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Company</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Company Name"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="row">
                  <div className="col-md-4 mb-3">
                    <label className="form-label">Salary (₹)</label>
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Salary"
                      value={salary}
                      onChange={(e) => setSalary(e.target.value)}
                      required
                    />
                  </div>

                  <div className="col-md-4 mb-3">
                    <label className="form-label">Bond (Years)</label>
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Bond"
                      value={bond}
                      onChange={(e) => setBond(e.target.value)}
                    />
                  </div>

                  <div className="col-md-4 mb-3">
                    <label className="form-label">Experience</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="e.g. 2+ Years"
                      value={exp}
                      onChange={(e) => setExp(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="text-center mt-4">
                  <button className="btn btn-success px-5">Post Job </button>
                </div>

              </form>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
