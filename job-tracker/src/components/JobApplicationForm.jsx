import React, { useEffect, useState } from "react";

const JobApplicationForm = ({
  onAddApplication,
  editing,
  onUpdateApplication,
  onCancelEdit,
}) => {
  const [company, setCompany] = useState("");
  const [position, setPosition] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [errors, setErrors] = useState({});
  useEffect(() => {
    if (editing) {
      setCompany(editing.company);
      setPosition(editing.position);
      setEmail(editing.email);
      setStatus(editing.status);
    }
  }, [editing]);

  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};
    if (!company.trim()) {
      newErrors.company = "company name is required";
    }
    if (!position.trim()) {
      newErrors.position = "Job Position is required";
    }
    // Validate email
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!status.trim()) {
      newErrors.status = "Status is required";
    }
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) {
      return;
    }

    if (editing) {
      onUpdateApplication({
        id: editing.id,
        company,
        position,
        email,
        status,
      });
    } else {
      onAddApplication({
        company,
        position,
        email,
        status,
      });
    }

    setCompany("");
    setEmail("");
    setPosition("");
    setStatus("Applied");
    setErrors({});
    onCancelEdit();
  };
  return (
    <form className="p-4" onSubmit={handleSubmit}>
      <h1>Add Job Application</h1>
      <div className="mb-3">
        <label htmlFor="exampleFormControlInput1" className="form-label">
          Company Name
        </label>
        <input
          type="text"
          value={company}
          className="form-control"
          placeholder="Enter company name"
          onChange={(e) => setCompany(e.target.value)}
        />
        {errors.company && <p className="text-danger">{errors.company}</p>}
      </div>

      <div className="mb-3">
        <label htmlFor="exampleFormControlTextarea1" className="form-label">
          Job Position
        </label>
        <input
          type="text"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
          className="form-control"
          placeholder="Enter job position"
        />
        {errors.position && <p className="text-danger">{errors.position}</p>}
      </div>
      <div className="mb-3">
        <label htmlFor="exampleFormControlTextarea1" className="form-label">
          Email Address
        </label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="form-control"
          placeholder="Enter email address"
        />
        {errors.email && <p className="text-danger">{errors.email}</p>}
      </div>

      <select
        className="form-select"
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      >
        <option value="All ">All Applications</option>
        <option value="Applied">Applied</option>
        <option value="Interviewed">Interviewed</option>
        <option value="Rejected">Rejected</option>
      </select>
      {errors.status && <p className="text-danger">{errors.status}</p>}
      <button className="btn btn-primary w-100 mt-3">
        {editing ? "Update Application" : "Add Application"}
      </button>
    </form>
  );
};

export default JobApplicationForm;
