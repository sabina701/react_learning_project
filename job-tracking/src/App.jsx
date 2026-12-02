import React, { useEffect, useState } from "react";
import JobApplicationForm from "./components/JobApplicationForm";

const App = () => {
  const [application, setApplication] = useState(() => {
    const savedItem = localStorage.getItem("application");
    return savedItem ? JSON.parse(savedItem) : [];
  });
  useEffect(() => {
    localStorage.setItem("application", JSON.stringify(application));
  }, [application]);
  const [editing, setEditing] = useState("");
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");

  const handleAddApplication = (newApplication) => {
    let setAdd = setApplication((prevApplication) => [
      ...prevApplication,
      { ...newApplication, id: Date.now() },
    ]);
    return setAdd;
  };
  const handleDelete = (id) => {
    setApplication((prevApplication) =>
      prevApplication.filter((item) => item.id !== id),
    );
  };
  const handleUpdateApplication = (editApplication) => {
    setApplication((prevEdit) =>
      prevEdit.map((item) =>
        item.id === editApplication.id ? editApplication : item,
      ),
    );
  };
  const filteredApplications = application.filter((item) => {
    let matchSearch = item.company.toLowerCase().includes(search.toLowerCase());
    let matchStatus = filterStatus === "All" || filterStatus === item.status;
    return matchSearch && matchStatus;
  });
  return (
    <div className="m-5">
      <h2 className="m-3">Job Application Tracker</h2>

      <JobApplicationForm
        onAddApplication={handleAddApplication}
        editing={editing}
        onUpdateApplication={handleUpdateApplication}
      />
      <hr />
      <h2>My Application</h2>
      <input
        type="text"
        placeholder="Enter a company name"
        className="w-100 p-2 text-center fs-5"
        onChange={(e) => setSearch(e.target.value)}
      />

      <hr />
      <select
        className="form-select"
        value={filterStatus}
        onChange={(e) => setFilterStatus(e.target.value)}
      >
        <option value="All">All Application</option>
        <option value="Applied">Applied</option>
        <option value="Interviewed">Interviewed</option>
        <option value="Rejected">Rejected</option>
      </select>
      <hr />
      {filteredApplications.length === 0 ? (
        <p className="text-center">No more job application</p>
      ) : (
        filteredApplications.map((item) => (
          <div key={item.id}>
            <p>{item.company}</p>
            <div className="d-flex justify-content-between w-100">
              <p>{item.position}</p>
              <p className="me-3">{item.status}</p>
            </div>
            <p>{item.email}</p>
            <button
              className="btn btn-success me-3"
              onClick={() => setEditing(item)}
            >
              Edit
            </button>
            <button
              className="btn btn-danger"
              onClick={() => handleDelete(item.id)}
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
