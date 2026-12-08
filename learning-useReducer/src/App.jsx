import React, { useEffect, useReducer, useState } from "react";
const initialState = [
  {
    id: crypto.randomUUID(),
    title: "Learn React",
    completed: false,
    createdAt: Date.now() - 1000,
  },
  {
    id: crypto.randomUUID(),
    title: "Learn useReducer",
    completed: true,
    createdAt: Date.now(),
  },
];
const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_TODO":
      return [...state, action.payload];
    case "TOGGLE_TODO":
      return state.map((item) => {
        if (item.id === action.payload.id) {
          return { ...item, completed: action.payload.completed };
        }
        return item;
      });
    case "EDIT_TODO":
      return state.map((item) => {
        if (item.id === action.payload.id) {
          return { ...item, title: action.payload.title };
        }
        return item;
      });
    case "CLEAR_COMPLETED":
      return state.filter((todo) => !todo.completed);
    case "DELETE_TODO":
      return state.filter((item) => item.id !== action.payload);

    default:
      return state;
  }
};
const App = () => {
  const [todoApp, dispatch] = useReducer(reducer, initialState, () => {
    const savedItems = localStorage.getItem("todosApp");
    return savedItems ? JSON.parse(savedItems) : initialState;
  });
  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [sort, setSort] = useState("Newest");
  useEffect(() => {
    localStorage.setItem("todoApp", JSON.stringify(todoApp));
  }, [todoApp]);

  const total = todoApp.length;
  const completed = todoApp.filter((todo) => todo.completed).length;
  const pending = todoApp.filter((todo) => !todo.completed).length;

  const filteredTodos = todoApp
    .filter((todo) => {
      let matchSearch = todo.title.toLowerCase().includes(search.toLowerCase());
      let matchStatus =
        filterStatus === "All" ||
        (filterStatus === "Completed" && todo.completed) ||
        (filterStatus === "Pending" && !todo.completed);
      return matchSearch && matchStatus;
    })
    .sort((a, b) => {
      if (sort === "Newest") {
        return b.createdAt - a.createdAt;
      } else {
        return a.createdAt - b.createdAt;
      }
    });

  return (
    <div className="m-5">
      <h2>Todo App</h2>
      <p>
        {" "}
        Total:{total} &nbsp;&nbsp; Completed:{completed} &nbsp;&nbsp; pending:
        {pending}
      </p>
      <input
        type="text"
        placeholder="Enter your todo here..."
        className="w-75"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button
        className="btn btn-success ms-3"
        onClick={() => {
          if (input.trim() === "") {
            return;
          }
          dispatch({
            type: "ADD_TODO",
            payload: {
              id: crypto.randomUUID(),
              title: input.trim(),
              completed: false,
              createdAt: Date.now(),
            },
          });
          setInput("");
        }}
      >
        Add Todo
      </button>
      <br />
      <input
        type="text"
        placeholder="Enter your search todos"
        className="w-55 m-3  ms-0"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <button
        className="btn btn-danger m-3 ms-0"
        onClick={() => dispatch({ type: "CLEAR_COMPLETED" })}
      >
        Clear Completed
      </button>
      <select
        className="form-select"
        value={sort}
        onChange={(e) => setSort(e.target.value)}
      >
        <option value="Newest">Newest</option>
        <option value="Oldest">Oldest</option>
      </select>
      <div className="m-3">
        <button onClick={() => setFilterStatus("All")} className="btn btn-info">
          All
        </button>
        <button
          onClick={() => setFilterStatus("Completed")}
          className="btn btn-success ms-3"
        >
          Completed
        </button>
        <button
          onClick={() => setFilterStatus("Pending")}
          className="btn btn-warning ms-3"
        >
          Pending
        </button>
      </div>
      {filteredTodos.map((item, index) => {
        return (
          <div key={index}>
            <p>ID: {item.id}</p>
            {editingId === item.id ? (
              <>
                <input
                  type="text"
                  placeholder="Enter your desire title..."
                  value={editingTitle}
                  onChange={(e) => setEditingTitle(e.target.value)}
                />
                <button
                  className="btn btn-success ms-3"
                  onClick={() => {
                    dispatch({
                      type: "EDIT_TODO",
                      payload: { id: item.id, title: editingTitle },
                    });
                    setEditingId(null);
                    setEditingTitle("");
                  }}
                >
                  save
                </button>
                <button className="btn btn-danger ms-3">cancel</button>
              </>
            ) : (
              <p>Title: {item.title}</p>
            )}

            <p>Completed: {item.completed ? "yes" : "no"}</p>
            <button
              className="btn btn-warning"
              onClick={() =>
                dispatch({
                  type: "TOGGLE_TODO",
                  payload: { id: item.id, completed: !item.completed },
                })
              }
            >
              Toggle Todo
            </button>
            <button
              className="btn btn-info ms-3"
              onClick={() => {
                (setEditingId(item.id), setEditingTitle(item.title));
              }}
            >
              Edit Todo
            </button>
            <button
              className="btn btn-danger ms-3"
              onClick={() =>
                dispatch({ type: "DELETE_TODO", payload: item.id })
              }
            >
              Delete
            </button>
            <hr />
          </div>
        );
      })}
    </div>
  );
};

export default App;

// import React, { useEffect, useReducer, useState } from "react";
// const initialState = [
//   {
//     id: crypto.randomUUID(),
//     title: "Learn React",
//     completed: true,
//     createdAt: Date.now() - 10000,
//   },
//   {
//     id: crypto.randomUUID(),
//     title: "Learn useReducer",
//     completed: false,
//     createdAt: Date.now(),
//   },
// ];
// const reducer = (state, action) => {
//   switch (action.type) {
//     case "ADD_TODO":
//       return [...state, action.payload];
//     case "TOGGLE_TODO":
//       return state.map((item) => {
//         if (item.id === action.payload.id) {
//           return { ...item, completed: action.payload.completed };
//         }
//         return item;
//       });
//     case "EDIT_TODO":
//       return state.map((item) => {
//         if (item.id === action.payload.id) {
//           return { ...item, title: action.payload.title };
//         }
//         return item;
//       });
//     case "CLEAR_COMPLETED":
//       return state.filter((todo) => !todo.completed);
//     case "DELETE_TODO":
//       return state.filter((item) => item.id !== action.payload);
//     default:
//       return state;
//   }
// };

// const App = () => {
//   const [todoApp, dispatch] = useReducer(reducer, initialState, () => {
//     const savedTodos = localStorage.getItem("todos");
//     return savedTodos ? JSON.parse(savedTodos) : initialState;
//   });

//   const [input, setInput] = useState("");
//   const [editingId, setEditingId] = useState(null);
//   const [editingTitle, setEditingTitle] = useState("");
//   const [filterStatus, setFilterStatus] = useState("All");
//   const [sort, setSort] = useState("Newest");
//   const [search, setSearch] = useState("");
//   useEffect(() => {
//     localStorage.setItem("todos", JSON.stringify(todoApp));
//   }, [todoApp]);
//   const filteredTodos = todoApp.filter((item) => {
//     const matchesStatus =
//       filterStatus === "All" ||
//       (filterStatus === "completed" && item.completed) ||
//       (filterStatus === "Pending" && !item.completed);

//     const matchesSearch = item.title
//       .toLowerCase()
//       .includes(search.toLowerCase());

//     return matchesStatus && matchesSearch;
//   });
//   const sortedTodos = [...filteredTodos].sort((a, b) => {
//     if (sort === "Newest") {
//       return b.createdAt - a.createdAt;
//     }

//     return a.createdAt - b.createdAt;
//   });
//   const totalTodos = todoApp.length;
//   const completedTodos = todoApp.filter((todo) => todo.completed).length;
//   const pendingTodos = todoApp.filter((todo) => !todo.completed).length;
//   return (
//     <div className="m-4">
//       <h1>Todo App</h1>
//       <div className="d-flex gap-4 mt-3 mb-3">
//         <p>Total: {totalTodos}</p>
//         <p>Completed: {completedTodos}</p>
//         <p>Pending: {pendingTodos}</p>
//       </div>
//       <input
//         type="text"
//         placeholder="Enter your todo here"
//         className="w-75"
//         value={input}
//         onChange={(e) => setInput(e.target.value)}
//       />
//       <button
//         className="btn btn-success ms-3"
//         onClick={() => {
//           if (input.trim === "") {
//             return;
//           }
//           dispatch({
//             type: "ADD_TODO",
//             payload: {
//               id: crypto.randomUUID(),
//               title: input,
//               completed: false,
//               createdAt: Date.now(),
//             },
//           });
//           setInput("");
//         }}
//       >
//         Add Todo
//       </button>
//       <input
//         type="text"
//         placeholder="Search todos..."
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         className="form-control mt-3"
//       />
//       <button
//         className="btn btn-danger mt-3"
//         onClick={() => dispatch({ type: "CLEAR_COMPLETED" })}
//       >
//         Clear Completed
//       </button>
//       <select
//         className="form-select mt-3 w-50"
//         value={sort}
//         onChange={(e) => setSort(e.target.value)}
//       >
//         <option value="Newest">Newest</option>
//         <option value="Oldest">Oldest</option>
//       </select>

//       <div className="mt-3 mb-3">
//         <button onClick={() => setFilterStatus("All")}>All</button>

//         <button onClick={() => setFilterStatus("completed")}>Completed</button>

//         <button onClick={() => setFilterStatus("Pending")}>Pending</button>
//       </div>
//       {sortedTodos.length === 0 ? (
//         <h4>No todos found</h4>
//       ) : (
//         sortedTodos.map((item) => (
//           <div key={item.id}>
//             <p>ID: {item.id}</p>
//             {editingId === item.id ? (
//               <>
//                 <input
//                   type="text"
//                   placeholder="Enter your today's title"
//                   value={editingTitle}
//                   onChange={(e) => setEditingTitle(e.target.value)}
//                 />
//                 <button
//                   className="btn btn-success ms-3"
//                   onClick={() => {
//                     dispatch({
//                       type: "EDIT_TODO",
//                       payload: { id: item.id, title: editingTitle },
//                     });
//                     setEditingId(null);
//                     setEditingTitle("");
//                   }}
//                 >
//                   Save
//                 </button>
//                 <button
//                   className="btn btn-danger ms-3"
//                   onClick={() => {
//                     (setEditingId(null), setEditingTitle(""));
//                   }}
//                 >
//                   cancel
//                 </button>
//               </>
//             ) : (
//               <p>Title: {item.title}</p>
//             )}

//             <p>Completed: {item.completed ? "Yes" : "No"}</p>
//             <button
//               className="btn btn-warning"
//               onClick={() => {
//                 dispatch({
//                   type: "TOGGLE_TODO",
//                   payload: { id: item.id, completed: !item.completed },
//                 });
//               }}
//             >
//               Toggle Todo
//             </button>

//             <button
//               className="btn btn-info ms-3"
//               onClick={() => {
//                 (setEditingId(item.id), setEditingTitle(item.title));
//               }}
//             >
//               Edit Todo
//             </button>

//             <button
//               className="btn btn-danger ms-3"
//               onClick={() => {
//                 dispatch({ type: "DELETE_TODO", payload: item.id });
//               }}
//             >
//               Delete
//             </button>
//             <hr />
//           </div>
//         ))
//       )}
//     </div>
//   );
// };

// export default App;
