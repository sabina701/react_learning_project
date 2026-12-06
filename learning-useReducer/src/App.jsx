import React, { useReducer, useState } from "react";
const initialState = [
  {
    id: crypto.randomUUID(),
    title: "Learn React",
    completed: true,
  },
  {
    id: crypto.randomUUID(),
    title: "Learn useReducer",
    completed: false,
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
    case "DELETE_TODO":
      return state.filter((item) => item.id !== action.payload);
    default:
      return state;
  }
};

const App = () => {
  const [todoApp, dispatch] = useReducer(reducer, initialState);
  const [input, setInput] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [filterStatus, setFilterStatus] = useState("All");
  const [search, setSearch] = useState("");
  const filteredTodos = todoApp.filter((item) => {
    if (filterStatus === "Completed") {
      return item.completed === true;
    }

    if (filterStatus === "Pending") {
      return item.completed === false;
    }

    return true;
  });
  return (
    <div className="m-4">
      <h1>Todo App</h1>
      <input
        type="text"
        placeholder="Enter your todo here"
        className="w-75"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button
        className="btn btn-success ms-3"
        onClick={() => {
          if (input.trim === "") {
            return;
          }
          dispatch({
            type: "ADD_TODO",
            payload: {
              id: crypto.randomUUID(),
              title: input,
              completed: false,
            },
          });
          setInput("");
        }}
      >
        Add Todo
      </button>
      <input
        type="text"
        placeholder="Search todos..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="form-control mt-3"
      />
      <div className="mt-3 mb-3">
        <button onClick={() => setFilterStatus("All")}>All</button>

        <button onClick={() => setFilterStatus("Completed")}>Completed</button>

        <button onClick={() => setFilterStatus("Pending")}>Pending</button>
      </div>
      {filteredTodos.map((item, index) => (
        <div key={index}>
          <p>ID: {item.id}</p>
          {editingId === item.id ? (
            <>
              <input
                type="text"
                placeholder="Enter your today's title"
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
                Save
              </button>
              <button
                className="btn btn-danger ms-3"
                onClick={() => {
                  (setEditingId(null), setEditingTitle(""));
                }}
              >
                cancel
              </button>
            </>
          ) : (
            <p>Title: {item.title}</p>
          )}

          <p>Completed: {item.completed ? "Yes" : "No"}</p>
          <button
            className="btn btn-warning"
            onClick={() => {
              dispatch({
                type: "TOGGLE_TODO",
                payload: { id: item.id, completed: !item.completed },
              });
            }}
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
            onClick={() => {
              dispatch({ type: "DELETE_TODO", payload: item.id });
            }}
          >
            Delete
          </button>
          <hr />
        </div>
      ))}
    </div>
  );
};

export default App;

// import React, { useReducer, useState } from "react";
// const initialState = [
//   {
//     id: crypto.randomUUID(),
//     title: "Learn React",
//     Completed: false,
//   },
//   {
//     id: crypto.randomUUID(),
//     title: "Learn useReducer",
//     Completed: false,
//   },
// ];
// const reducer = (state, action) => {
//   switch (action.type) {
//     case "ADD_TODO":
//       return [...state, action.payload];
//     case "DELETE":
//       return state.filter((item) => item.id !== action.payload);
//     case "TOGGLE_TODO":
//       return state.map((item) => {
//         if (action.payload === item.id) {
//           return { ...item, Completed: !item.Completed };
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

//     default:
//       return state;
//   }
// };
// const App = () => {
//   const [todo, dispatch] = useReducer(reducer, initialState);
//   const [input, setInput] = useState("");
//   const [editingId, setEditingId] = useState(null);
//   const [editingTitle, setEditingTitle] = useState("");

//   return (
//     <div className="m-5">
//       <h2>Todo App</h2>
//       <input
//         type="text"
//         placeholder="Enter todo here"
//         className="w-75"
//         value={input}
//         onChange={(e) => setInput(e.target.value)}
//       />
//       <button
//         className="btn btn-success ms-3"
//         onClick={() => {
//           if (input.trim() === "") {
//             return;
//           }
//           dispatch({
//             type: "ADD_TODO",
//             payload: { id: crypto.randomUUID(), title: input, competed: true },
//           });
//           setInput("");
//         }}
//       >
//         Add Todo
//       </button>
//       {todo.map((item) => (
//         <div key={item.id}>
//           <p>ID: {item.id}</p>
//           {editingId === item.id ? (
//             <>
//               <input
//                 type="text"
//                 value={editingTitle}
//                 onChange={(e) => setEditingTitle(e.target.value)}
//               />
//               <button
//                 className="btn btn-success ms-2"
//                 onClick={() => {
//                   dispatch({
//                     type: "EDIT_TODO",
//                     payload: { id: editingId, title: editingTitle },
//                   });
//                   setEditingId(null);
//                   setEditingTitle("");
//                 }}
//               >
//                 Save
//               </button>
//             </>
//           ) : (
//             <p>{item.title}</p>
//           )}
//           <p>Completed: {item.Completed ? "yes" : "no"}</p>
//           <button
//             className="btn btn-warning me-3"
//             onClick={() => dispatch({ type: "TOGGLE_TODO", payload: item.id })}
//           >
//             Toggle todo
//           </button>

//           <button
//             className="btn btn-info me-3"
//             onClick={() => {
//               (setEditingId(item.id), setEditingTitle(item.title));
//             }}
//           >
//             Edit Todo
//           </button>
//           <button
//             className="btn btn-danger me-2"
//             onClick={() => {
//               setEditingId(null);
//               setEditingTitle("");
//             }}
//           >
//             Cancel
//           </button>
//           <button
//             className="btn btn-danger"
//             onClick={() => {
//               dispatch({ type: "DELETE", payload: item.id });
//             }}
//           >
//             Delete
//           </button>
//           <hr />
//         </div>
//       ))}
//     </div>
//   );
// };

// export default App;
