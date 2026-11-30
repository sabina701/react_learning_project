import React, { useCallback, useState } from "react";
import TodoItem from "./components/TodoItem";

const App = () => {
  const [todos, setTodos] = useState([
    { id: 1, title: "Learn React", completed: false },
    { id: 2, title: "Practice useCallback", completed: false },
    { id: 3, title: "Build a portfolio", completed: true },
  ]);
  const [newTodos, setNewTodos] = useState("");
  const [active, setActive] = useState("All");
  const handleChange = (v) => {
    setNewTodos(v);
  };
  const handleClick = () => {
    let newObj = {
      id: Date.now(),
      title: newTodos,
      completed: false,
    };
    let myobj = [...todos, newObj];
    setTodos(myobj);
    setNewTodos("");
  };
  const handleDelete = useCallback((id) => {
    setTodos((prevtodo) =>
      prevtodo.filter((item) => {
        return item.id != id;
      }),
    );
  }, []);
  const handleToggle = useCallback((id) => {
    setTodos((prevItem) =>
      prevItem.map((item) => {
        return item.id === id ? { ...item, completed: !item.completed } : item;
      }),
    );
  }, []);
  const filteredItems = todos.filter((todo) => {
    if (active === "Active") {
      return todo.completed === false;
    } else if (active === "completed") {
      return todo.completed === true;
    } else return true;
  });

  return (
    <div className="ms-3">
      <input
        type="text"
        placeholder="Enter your todos here"
        className="ms-3"
        value={newTodos}
        onChange={(e) => handleChange(e.target.value)}
      />
      <button className="btn btn-success m-3" onClick={handleClick}>
        Add
      </button>
      {filteredItems.map((item) => (
        <TodoItem
          item={item}
          handleToggle={handleToggle}
          key={item.id}
          handleDelete={handleDelete}
        />
      ))}
      <button className="btn btn-primary m-3" onClick={() => setActive("All")}>
        All
      </button>
      <button
        className="btn btn-success ms-1"
        onClick={() => setActive("Active")}
      >
        Active
      </button>
      <button
        className="btn btn-info ms-3"
        onClick={() => setActive("completed")}
      >
        Completed
      </button>
    </div>
  );
};

export default App;
