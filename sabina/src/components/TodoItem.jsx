import React from "react";

const TodoItem = React.memo(({ item, handleDelete, handleToggle }) => {
  return (
    <div>
      <div key={item.id} className="d-flex ms-3 mt-3">
        <p className="ms-3 ">{item.title}</p>
        <p className="ms-3">{item.completed ? "completed" : "Pending"}</p>
        <button
          className="btn btn-danger ms-3"
          onClick={() => {
            handleDelete(item.id);
          }}
        >
          Delete
        </button>
        <button
          className="btn btn-warning ms-3"
          onClick={() => {
            handleToggle(item.id);
          }}
        >
          Toggle Status
        </button>
      </div>
    </div>
  );
});

export default TodoItem;
