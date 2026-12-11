import React, { useState, useEffect } from "react";
import "./OrderSummary.css";
const OrderSummary = ({ subtotal, shippingFee }) => {
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [message, setMessage] = useState("");
  const finalTotal = subtotal + shippingFee - discount;
  const handleApplyCoupon = () => {
    if (couponCode === "SAVE10") {
      const discountAmount = subtotal * 0.1;
      setDiscount(discountAmount);
      setMessage("coupon applied successfully!");
    } else {
      setDiscount(0);
      setMessage("Invalid coupon code!");
    }
  };
  useEffect(() => {
    if (subtotal === 0) {
      setDiscount(0);
      setCouponCode("");
      setMessage("");
    }
  }, [subtotal]);

  return (
    <div className="order-summary">
      <h2>Order Summary</h2>
      <p>Subtotal: Rs. {subtotal.toLocaleString()}</p>
      <p>Shipping Fee: Rs.{shippingFee.toLocaleString()}</p>
      <h4>Have a coupon?</h4>

      <input
        type="text"
        placeholder="Enter coupon code"
        value={couponCode}
        onChange={(e) => setCouponCode(e.target.value)}
      />
      <button className="btn btn-success ms-3" onClick={handleApplyCoupon}>
        Apply
      </button>
      {couponCode === "SAVE10" ? (
        <p className="text-success">{message}</p>
      ) : (
        <p className="text-danger">{message}</p>
      )}
      <p>Discount: Rs.{discount.toLocaleString()}</p>

      <p>
        Final Total: Rs.{" "}
        <span style={{ color: "green" }}>{finalTotal.toLocaleString()}</span>
      </p>
    </div>
  );
};

export default OrderSummary;
