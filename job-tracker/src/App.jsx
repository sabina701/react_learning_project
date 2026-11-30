import React, { useState, useEffect } from "react";
import JobApplicationForm from "./components/JobApplicationForm";

const App = () => {
  const [application, setApplication] = useState(() => {
    const savedApplication = localStorage.getItem("application");

    return savedApplication ? JSON.parse(savedApplication) : [];
  });
  useEffect(() => {
    localStorage.setItem("application", JSON.stringify(application));
  }, [application]);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  //Dashboard logic
  const totalApplication = application.length;
  const appliedCount = application.filter((item) => {
    return item.status === "Applied";
  }).length;
  const InterviewedCount = application.filter((item) => {
    return item.status === "Interview";
  }).length;
  const rejectedCount = application.filter((item) => {
    return item.status === "Rejected";
  }).length;

  const onAddApplication = (newApplication) => {
    const addApplication = setApplication((prevApplication) => [
      ...prevApplication,
      {
        ...newApplication,
        id: Date.now(),
        applicationDate: new Date().toLocaleDateString(),
      },
    ]);
    return addApplication;
  };
  const handleUpdateApplication = (updated) => {
    setApplication((prev) =>
      prev.map((item) => (item.id === updated.id ? updated : item)),
    );
  };
  const handleCancelEdit = () => {
    setEditing(null);
  };
  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?",
    );
    if (confirmDelete) {
      setApplication((item) => item.filter((prev) => prev.id !== id));
    }
  };
  const filteredApplication = application.filter((item) => {
    const matchSearch = item.company
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchSelect = filterStatus === "All" || item.status === filterStatus;

    return matchSearch && matchSelect;
  });

  return (
    <div>
      <JobApplicationForm
        onAddApplication={onAddApplication}
        editing={editing}
        onUpdateApplication={handleUpdateApplication}
        onCancelEdit={handleCancelEdit}
      />
      <hr />
      <h2 className="ms-5">My Application</h2>
      <div className="row mb-4">
        <div className="col-md-3 ">
          <div className="card p-3">
            <h5>Total Application</h5>
            <h2>{totalApplication}</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card p-3">
            <h5>Applied</h5>
            <h2>{appliedCount}</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card p-3">
            <h5>Interviewed</h5>
            <h2>{InterviewedCount}</h2>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card p-3">
            <h5>Rejected</h5>
            <h2>{rejectedCount}</h2>
          </div>
        </div>
      </div>
      <input
        type="text"
        placeholder="Enter your company name"
        className="w-100 p-2 m-4 text-center"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        className="form-select mb-3"
        value={filterStatus}
        onChange={(e) => setFilterStatus(e.target.value)}
      >
        <option value="All">All Application</option>
        <option value="Applied">Applied</option>
        <option value="Interviewed">Interviewed</option>
        <option value="Rejected">Rejected</option>
      </select>
      <hr />
      {filteredApplication.length === 0 ? (
        <div className="text-center p-5">
          <h4>No applications found</h4>
          <p className="text-muted">
            Start tracking your job applications by adding your first
            application.
          </p>
        </div>
      ) : (
        filteredApplication.map((item) => (
          <div className="m-5" key={item.id}>
            <div className="d-flex justify-content-between align-items-center w-100 mb-3">
              <h4 className="mb-0">{item.company}</h4>
              <small className="text-muted">
                <p>Applied on:{item.applicationDate}</p>
              </small>
            </div>

            <div className="d-flex justify-content-between align-items-center w-100 mb-3">
              <p>{item.position}</p>
              <p
                className={`badge ${
                  item.status === "Applied"
                    ? "bg-primary"
                    : item.status === "Interview"
                      ? "bg-success"
                      : "bg-danger"
                }`}
              >
                {item.status}
              </p>
            </div>

            <p>{item.email}</p>

            <br />
            <button
              className="btn btn-success"
              onClick={() => setEditing(item)}
            >
              Edit
            </button>
            <button
              className="btn btn-danger ms-3"
              onClick={() => {
                handleDelete(item.id);
              }}
            >
              Delete
            </button>
            <hr />
          </div>
        ))
      )}
    </div>
  );
};

export default App;
