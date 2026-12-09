import React, { useReducer } from "react";
import "../components/ShoppingCart.css";
import { useEffect } from "react";
import OrderSummary from "./OrderSummary";
import "./ShoppingCart.css";

const initialState = [];
const shippingFee = 200;

const products = [
  { id: 1, name: "Laptop", price: 80000 },
  { id: 2, name: "Headphones", price: 3000 },
  { id: 3, name: "Keyboard", price: 2000 },
];

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD_TO_CART": {
      const existingProduct = state.find(
        (item) => item.id === action.payload.id,
      );

      if (!existingProduct) {
        return [...state, { ...action.payload, quantity: 1 }];
      }

      return state.map((item) => {
        if (item.id === action.payload.id) {
          return {
            ...item,
            quantity: item.quantity + 1,
          };
        }

        return item;
      });
    }
    case "INCREASE_QUANTITY": {
      return state.map((item) => {
        if (item.id === action.payload) {
          return {
            ...item,
            quantity: item.quantity + 1,
          };
        }

        return item;
      });
    }

    case "DECREASE_QUANTITY":
      return state.map((item) => {
        if (item.id === action.payload) {
          if (item.quantity > 1) {
            return { ...item, quantity: item.quantity - 1 };
          }
        }
        return item;
      });
    case "REMOVE_FROM_CART":
      return state.filter((item) => item.id !== action.payload);

    case "CLEAR_CART":
      return [];
    default:
      return state;
  }
};

const ShoppingCart = () => {
  const [shoppingCart, dispatch] = useReducer(reducer, initialState, () => {
    const savedItems = localStorage.getItem("shoppingCart");
    return savedItems ? JSON.parse(savedItems) : initialState;
  });
  const totalPrice = shoppingCart.reduce((accumulator, item) => {
    return accumulator + item.price * item.quantity;
  }, 0);
  useEffect(() => {
    if (shoppingCart) {
      localStorage.setItem("shoppingCart", JSON.stringify(shoppingCart));
    }
  }, [shoppingCart]);
  const totalQuantity = shoppingCart.reduce((accumulator, item) => {
    return accumulator + item.quantity;
  }, 0);
  return (
    <div className="shopping-page">
      <header className="shop-header">
        <h1>My Store</h1>
        <p>Find your favourite tech products</p>
      </header>

      <main className="shop-container">
        <section className="products-section">
          <h2>Available Products</h2>

          <div className="products-grid">
            {products.map((product) => (
              <div className="product-card" key={product.id}>
                <div className="product-icon">🛍️</div>
                <h3>{product.name}</h3>
                <p className="product-price">
                  Rs. {product.price.toLocaleString()}
                </p>

                <button
                  className="add-button"
                  onClick={() =>
                    dispatch({
                      type: "ADD_TO_CART",
                      payload: product,
                    })
                  }
                >
                  + Add to Cart
                </button>
              </div>
            ))}
          </div>
        </section>
        <div className="cart-summary-container">
          <section className="cart-section">
            <h2>Shopping Cart</h2>
            <h4>
              Different Products:{" "}
              <span style={{ color: "green", fontSize: "16px" }}>
                {shoppingCart.length}
              </span>
            </h4>
            <h4>
              Total Items:{" "}
              <span style={{ color: "green", fontSize: "16px" }}>
                {totalQuantity}
              </span>
            </h4>
            {shoppingCart.length === 0 ? (
              <p className="empty-cart">Your cart is empty.</p>
            ) : (
              shoppingCart.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div>
                    <h3>{item.name}</h3>
                    <p>Rs. {item.price.toLocaleString()}</p>
                    <p>
                      Subtotal: Rs.{" "}
                      {(item.price * item.quantity).toLocaleString()}
                    </p>
                    <button
                      className="remove-button"
                      onClick={() =>
                        dispatch({
                          type: "REMOVE_FROM_CART",
                          payload: item.id,
                        })
                      }
                    >
                      Remove
                    </button>
                  </div>

                  <div className="quantity-controls">
                    <button
                      className="m-2"
                      style={{ background: "green", color: "white" }}
                      onClick={() =>
                        dispatch({
                          type: "INCREASE_QUANTITY",
                          payload: item.id,
                        })
                      }
                    >
                      +
                    </button>

                    <span style={{ fontSize: "16px" }}>{item.quantity}</span>

                    <button
                      className="m-2"
                      style={{ background: "green", color: "white" }}
                      onClick={() =>
                        dispatch({
                          type: "DECREASE_QUANTITY",
                          payload: item.id,
                        })
                      }
                    >
                      -
                    </button>
                  </div>
                </div>
              ))
            )}

            <h2>Total: Rs. {totalPrice.toLocaleString()}</h2>
            <button
              className="btn btn-danger mt-3"
              onClick={() => dispatch({ type: "CLEAR_CART" })}
            >
              Clear Cart
            </button>
          </section>
        </div>
        <OrderSummary subtotal={totalPrice} shippingFee={shippingFee} />
      </main>
    </div>
  );
};

export default ShoppingCart;
