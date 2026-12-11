// import React, { useReducer } from "react";
// import OrderSummary from "./components/OrderSummary";
// const initialState = [];
// const product = [
//   {
//     id: 1,
//     name: "Laptop",
//     image:
//       "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
//     price: 120000,
//   },
//   {
//     id: 2,
//     name: "keyboard",
//     image:
//       "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
//     price: 50000,
//   },
//   {
//     id: 3,
//     name: "Mouse",
//     image:
//       "https://tiimg.tistatic.com/fp/1/007/710/long-durable-and-high-performance-black-usb-optical-computer-mouse-with-curser-093.jpg",
//     price: 20000,
//   },
// ];
// const reduce = (state, action) => {
//   switch (action.type) {
//     case "ADD_TO_CART":
//       const existingProduct = state.find(
//         (item) => item.id === action.payload.id,
//       );
//       if (!existingProduct) {
//         return [...state, { ...action.payload, quantity: 1 }];
//       }
//       return state.map((item) => {
//         if (item.id === action.payload.id) {
//           return { ...item, quantity: item.quantity + 1 };
//         }
//         return item;
//       });

//     case "REMOVE_FROM_CART":
//       return state.filter((item) => item.id !== action.payload);
//     case "INCREASE_QUANTITY":
//       return state.map((item) => {
//         if (item.id === action.payload) {
//           return { ...item, quantity: item.quantity + 1 };
//         }
//         return item;
//       });

//     case "DECREASE_QUANTITY":
//       return state.map((item) => {
//         if (item.id === action.payload) {
//           if (item.quantity > 1) {
//             return { ...item, quantity: item.quantity - 1 };
//           }
//         }
//         return item;
//       });

//     default:
//       return state;
//   }
// };

// const App = () => {
//   const [shoppingCart, dispatch] = useReducer(reduce, initialState);
//   const shippingFee = 200;
//   const total = shoppingCart.reduce((accumulator, item) => {
//     return accumulator + item.price * item.quantity;
//   }, 0);
//   return (
//     <div>
//       <header className="header text-center">
//         <h1>My Store</h1>
//         <p className="fs-4">Find your tech product</p>
//       </header>
//       <main className="shopping-container">
//         <section className="products-section">
//           <h1 className="text-center mt-4">Available Products</h1>
//           <div className="products-grid">
//             {product.map((item) => (
//               <div key={item.id} className="product-card">
//                 <div className="images">
//                   <img
//                     src={item.image}
//                     alt={item.name}
//                     style={{
//                       height: "100px",
//                       width: "100px",
//                       marginTop: "15px",
//                     }}
//                   />
//                 </div>
//                 <p className="mt-3">
//                   <b>{item.name}</b>
//                 </p>
//                 <p>Price: {item.price}</p>
//                 <button
//                   className="btn btn-success mb-3"
//                   onClick={() =>
//                     dispatch({ type: "ADD_TO_CART", payload: item })
//                   }
//                 >
//                   + Add To Cart
//                 </button>
//               </div>
//             ))}
//           </div>
//         </section>

//         <section className="cart-section">
//           <h2>Shopping Cart</h2>
//           {shoppingCart.length === 0 ? (
//             <p>Your cart is empty</p>
//           ) : (
//             shoppingCart.map((item) => (
//               <div
//                 key={item.id}
//                 className="cart-container"
//                 style={{
//                   display: "flex",
//                   justifyContent: "space-between",
//                   alignItems: "center",
//                 }}
//               >
//                 {/* Left side */}
//                 <div>
//                   <p className="fs-4">
//                     <b>{item.name}</b>
//                   </p>
//                   <p style={{ color: "green" }}>Price: {item.price}</p>
//                 </div>

//                 {/* Right side */}
//                 <div
//                   style={{
//                     display: "flex",
//                     flexDirection: "column",

//                     gap: "13px",
//                   }}
//                 >
//                   <button
//                     style={{
//                       background: "red",
//                       color: "white",
//                       border: "none",
//                     }}
//                     onClick={() =>
//                       dispatch({ type: "REMOVE_FROM_CART", payload: item.id })
//                     }
//                   >
//                     Remove
//                   </button>

//                   <div>
//                     <button
//                       style={{ background: "green", color: "white" }}
//                       onClick={() =>
//                         dispatch({
//                           type: "INCREASE_QUANTITY",
//                           payload: item.id,
//                         })
//                       }
//                     >
//                       +
//                     </button>
//                     <span className="m-2">{item.quantity}</span>
//                     <button
//                       style={{ background: "green", color: "white" }}
//                       onClick={() =>
//                         dispatch({
//                           type: "DECREASE_QUANTITY",
//                           payload: item.id,
//                         })
//                       }
//                     >
//                       -
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             ))
//           )}

//           <span style={{ fontSize: "23px", fontWeight: "bold" }}>
//             Total : Rs.{total}
//           </span>
//         </section>
//         <OrderSummary subTotal={total} shippingFee={shippingFee} />
//       </main>
//     </div>
//   );
// };

// export default App;

import React from "react";
import AdminDashboard from "./components/AdminDashboard";

const App = () => {
  return (
    <div>
      <AdminDashboard />
    </div>
  );
};

export default App;
