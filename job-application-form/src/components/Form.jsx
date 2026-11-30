import React, { useEffect, useState } from "react";

const Form = ({
  onAddApplication,
  editingApplication,
  onUpdateApplication,
  onCancelEdit,
}) => {
  const [company, setCompany] = useState("");
  const [position, setPosition] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("Applied");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (editingApplication) {
      setCompany(editingApplication.company);
      setPosition(editingApplication.position);
      setEmail(editingApplication.email);
      setStatus(editingApplication.status);
    }
  }, [editingApplication]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    //validate company
    if (!company.trim()) {
      newErrors.company = "company name is required";
    }
    //validate position
    if (!position.trim()) {
      newErrors.position = "Job position is required";
    }
    //validate email

    // Validate email
    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    // onAddApplication({
    //   company,
    //   position,
    //   email,
    //   status,
    // });
    if (editingApplication) {
      onUpdateApplication({
        id: editingApplication.id,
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

    // Clear the form
    setCompany("");
    setPosition("");
    setEmail("");
    setStatus("Applied");
    setErrors({});
    onCancelEdit();
  };

  return (
    <form
      style={{ border: "2px solid black", padding: "40px" }}
      onSubmit={handleSubmit}
    >
      <h2>Add Job Application</h2>
      <div className="mb-3">
        <label htmlFor="formGroupExampleInput" className="form-label">
          Company Name
        </label>

        <input
          onChange={(e) => setCompany(e.target.value)}
          value={company}
          type="text"
          className="form-control"
          id="company name"
          placeholder="Enter company name"
        />
        {errors.company && <p className="text-danger">{errors.company}</p>}
      </div>

      <div className="mb-3">
        <label htmlFor="formGroupExampleInput2" className="form-label">
          Job Position
        </label>
        <input
          onChange={(e) => setPosition(e.target.value)}
          value={position}
          type="text"
          className="form-control"
          id="job position"
          placeholder="Enter job position"
        />
        {errors.position && <p className="text-danger">{errors.position}</p>}
      </div>
      <div className="mb-3">
        <label htmlFor="formGroupExampleInput2" className="form-label">
          Email Address
        </label>
        <input
          type="email"
          onChange={(e) => setEmail(e.target.value)}
          value={email}
          className="form-control"
          id="email"
          placeholder="Enter email address"
        />
        {errors.email && <p className="text-danger">{errors.email}</p>}
      </div>
      <div className="mb-3">
        <label htmlFor="formGroupExampleInput2" className="form-label">
          Application Status
        </label>
        <select
          className="form-select form-select-sm"
          onChange={(e) => setStatus(e.target.value)}
          value={status}
        >
          <option value="Applied">Applied</option>
          <option value="Interview">Interviewed</option>
          <option value="Rejected">Rejected</option>
        </select>
      </div>
      <button className="w-100 btn btn-primary" type="submit">
        {editingApplication ? "Update Application" : "Add Application"}
      </button>
    </form>
  );
};

export default Form;
