import React, { useEffect, useState } from "react";

const JobApplicationForm = ({
  onAddApplication,
  editing,
  onUpdateApplication,
}) => {
  const [company, setCompany] = useState("");
  const [position, setPosition] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState({});
  const [notes, setNotes] = useState("");
  useEffect(() => {
    if (editing) {
      setCompany(editing.company);
      setPosition(editing.position);
      setEmail(editing.email);
      setStatus(editing.status);
      setNotes(editing.notes || "");
    }
  }, [editing]);
  const handleSubmit = (e) => {
    e.preventDefault();
    let newErrors = {};
    if (!company.trim()) {
      newErrors.company = "company is required";
    }
    if (!position.trim()) {
      newErrors.position = "position is required";
    }
    if (!email.trim()) {
      newErrors.email = "email is required";
    }
    if (!status.trim()) {
      newErrors.status = "Application status is required";
    }
    setError(newErrors);
    if (editing) {
      onUpdateApplication({
        id: editing.id,
        company,
        position,
        email,
        status,
        notes,
      });
    } else {
      onAddApplication({ company, position, email, status, notes });
    }

    setCompany("");
    setPosition("");
    setEmail("");
    setNotes("");
    setStatus("");
  };

  return (
    <form className="m-3" onSubmit={handleSubmit}>
      <div className="mb-3 ">
        <label className="form-label">Company name</label>
        <input
          type="text"
          className="form-control"
          placeholder="Enter a company name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
        {error.company && <p className="text-danger">{error.company}</p>}
      </div>

      <div className="mb-3">
        <label className="form-label">Job position</label>
        <input
          type="text"
          className="form-control"
          placeholder="Enter a job position"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
        />
        {error.position && <p className="text-danger">{error.position}</p>}
      </div>
      <div className="mb-3">
        <label className="form-label"> Email address </label>
        <input
          type="email"
          className="form-control"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {error.email && <p className="text-danger">{error.email}</p>}
      </div>

      <div className="mb-3">
        <label className="form-label">Application Status</label>
        <select
          className="form-select"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="All">All Application</option>
          <option value="Applied">Applied</option>
          <option value="Interviewed">Interviewed</option>
          <option value="Rejected">Rejected</option>
        </select>
        {error.status && <p className="text-danger">{error.status}</p>}
      </div>
      <div className="mb-3">
        <label className="form-label">Application Notes</label>
        <textarea
          className="form-control"
          placeholder="Enter your application notes..."
          rows="4"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />
      </div>
      <button className="btn btn-primary w-100">Add Application</button>
    </form>
  );
};

export default JobApplicationForm;
