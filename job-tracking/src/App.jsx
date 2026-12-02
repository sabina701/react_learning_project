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
  const [sortOrder, setSortOrder] = useState("newest");

  const handleAddApplication = (newApplication) => {
    let setAdd = setApplication((prevApplication) => [
      ...prevApplication,
      {
        ...newApplication,
        id: Date.now(),
        applicationDate: new Date().toLocaleDateString(),
      },
    ]);
    return setAdd;
  };
  const handleDelete = (id) => {
    let confirm = window.confirm(
      "Are you sure you want to delete the application?",
    );
    if (confirm) {
      setApplication((prevApplication) =>
        prevApplication.filter((item) => item.id !== id),
      );
    }
  };
  const handleUpdateApplication = (editApplication) => {
    setApplication((prevEdit) =>
      prevEdit.map((item) =>
        item.id === editApplication.id ? editApplication : item,
      ),
    );
  };
  const filteredApplications = application
    .filter((item) => {
      let matchSearch = item.company
        .toLowerCase()
        .includes(search.toLowerCase());
      let matchStatus = filterStatus === "All" || filterStatus === item.status;
      return matchSearch && matchStatus;
    })
    .sort((a, b) => {
      if (sortOrder === "newest") {
        return b.id - a.id;
      } else {
        return a.id - b.id;
      }
    });
  let totalApplication = application.length;
  const appliedCount = application.filter((item) => {
    return item.status === "Applied";
  }).length;
  const interviewCount = application.filter((item) => {
    return item.status === "Interviewed";
  }).length;
  const rejectCount = application.filter((item) => {
    return item.status === "Rejected";
  }).length;
  //Updating applications
  const handleStatusChange = (id, newStatus) => {
    setApplication((prevApplications) => {
      return prevApplications.map((item) => {
        if (item.id === id) {
          return {
            ...item,
            status: newStatus,
          };
        }

        return item;
      });
    });
  };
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
      <select
        className="form-select mb-3"
        value={sortOrder}
        onChange={(e) => setSortOrder(e.target.value)}
      >
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
      </select>
      <div className="row mb-5">
        <div className="col-md-3">
          <div className="card p-3 text-center">
            <h1>Total Applications</h1>
            <h5>{totalApplication}</h5>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card p-3 text-center">
            <h1>Applied</h1>
            <h5>{appliedCount}</h5>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card p-3 text-center">
            <h1>Interview</h1>
            <h5>{interviewCount}</h5>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card p-3 text-center">
            <h1>Rejected</h1>
            <h5>{rejectCount}</h5>
          </div>
        </div>
      </div>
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
            {item.notes && (
              <div className="mt-2">
                <strong>Notes:</strong>
                <p>{item.notes}</p>
              </div>
            )}
            <div className="d-flex justify-content-between w-100">
              <p>
                <b>{item.email}</b>
              </p>

              <p>created in:{item.applicationDate}</p>
            </div>
            <select
              className="form-select w-auto mb-3"
              value={item.status}
              onChange={(e) => handleStatusChange(item.id, e.target.value)}
            >
              <option value="Applied">Applied</option>
              <option value="Interviewed">Interviewed</option>
              <option value="Rejected">Rejected</option>
            </select>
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
