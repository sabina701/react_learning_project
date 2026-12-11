import React, { useState } from "react";
import "./OrderSummary.css";
const OrderSummary = ({ subTotal, shippingFee }) => {
  const [couponCode, setCouponCode] = useState("");
  const [discount, setDiscount] = useState(0);
  const [message, setMessage] = useState("");
  const finalTotal = subTotal + shippingFee - discount;

  const handleClick = () => {
    if (couponCode === "SAVE10") {
      const discountAmount = subTotal * 0.1;
      setDiscount(discountAmount);
      setMessage("coupon coded successfully!");
    } else {
      setDiscount(0);
      setMessage("Wrong coupon code!");
    }
  };
  return (
    <div>
      <div className="card">
        <h2 className="text-center">Order Summary</h2>
        <p className="mt-3">
          <b>Subtotal</b> : {subTotal}
        </p>
        <p>
          <b>Shipping Fee: </b> {shippingFee}{" "}
        </p>
        <p>Have a Couple?</p>
        <div>
          <input
            type="text"
            placeholder="Enter coupon code"
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value)}
          />{" "}
          <button className="btn btn-success ms-2" onClick={handleClick}>
            Apply
          </button>
        </div>
        <p>{message}</p>
        <span>
          <b>Discount : </b>
          Rs. {discount}
        </span>
        <hr />
        <p>
          <b>FinalTotal: </b>
          Rs.{finalTotal}
        </p>
      </div>
    </div>
  );
};

export default OrderSummary;
