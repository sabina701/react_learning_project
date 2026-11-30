import React, { useState, useEffect } from "react";
import Form from "./components/Form";

const App = () => {
  const [applications, setApplications] = useState(() => {
    const savedApplications = localStorage.getItem("applications");

    return savedApplications ? JSON.parse(savedApplications) : [];
  });
  const [editingApplication, setEditingApplication] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const handleAddApplication = (newApplication) => {
    setApplications((prevApplications) => {
      const updatedApplications = [
        ...prevApplications,
        { ...newApplication, id: crypto.randomUUID() },
      ];

      return updatedApplications;
    });
  };
  const handleDeleteApplication = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this application?",
    );

    if (confirmDelete) {
      setApplications((prev) => prev.filter((item) => item.id !== id));
    }
  };
  const handleUpdateApplication = (updatedApplication) => {
    setApplications((prevApplications) =>
      prevApplications.map((application) =>
        application.id === updatedApplication.id
          ? updatedApplication
          : application,
      ),
    );
  };
  const handleCancelEdit = () => {
    setEditingApplication(null);
  };
  const filteredApplications = applications.filter((application) => {
    const matchesSearch = application.company
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesStatus =
      filterStatus === "All" || application.status === filterStatus;

    return matchesSearch && matchesStatus;
  });
  const totalApplications = applications.length;

  const appliedCount = applications.filter(
    (application) => application.status === "Applied",
  ).length;

  const interviewCount = applications.filter(
    (application) => application.status === "Interview",
  ).length;

  const rejectedCount = applications.filter(
    (application) => application.status === "Rejected",
  ).length;

  useEffect(() => {
    localStorage.setItem("applications", JSON.stringify(applications));
  }, [applications]);
  return (
    <div>
      <Form
        onAddApplication={handleAddApplication}
        editingApplication={editingApplication}
        onUpdateApplication={handleUpdateApplication}
        onCancelEdit={handleCancelEdit}
      />
      <h2>My Applications</h2>
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card p-3">
            <h5>Total Applications</h5>
            <h2>{totalApplications}</h2>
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
            <h5>Interview</h5>
            <h2>{interviewCount}</h2>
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
        className="form-control mb-3"
        placeholder="Search by company name..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <select
        className="form-select mb-3"
        value={filterStatus}
        onChange={(e) => setFilterStatus(e.target.value)}
      >
        <option value="All">All Applications</option>
        <option value="Applied">Applied</option>
        <option value="Interview">Interview</option>
        <option value="Rejected">Rejected</option>
      </select>
      {filteredApplications.length === 0 ? (
        <div className="text-center p-5">
          <h4>No applications found</h4>
          <p className="text-muted">
            Start tracking your job applications by adding your first
            application.
          </p>
        </div>
      ) : (
        filteredApplications.map((application) => (
          <div key={application.id} className="card p-3 mb-3">
            <div>
              <h5>{application.company}</h5>
              <p>Position: {application.position}</p>
              <p>Email: {application.email}</p>

              <span
                className={`badge ${
                  application.status === "Applied"
                    ? "bg-primary"
                    : application.status === "Interview"
                      ? "bg-success"
                      : "bg-danger"
                }`}
              >
                {application.status}
              </span>

              <div className="mt-3">
                <button
                  className="me-3 btn btn-success"
                  onClick={() => setEditingApplication(application)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger"
                  onClick={() => handleDeleteApplication(application.id)}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default App;
