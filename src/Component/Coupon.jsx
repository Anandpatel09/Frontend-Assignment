import React from "react";

function Coupon({ code, desc, selected }) {
  return (
    <button className={`couponOption ${selected ? "selected" : ""}`}>
      <span>
        <strong>{code}</strong>
        <small>{desc}</small>
      </span>
      {/* <i/> */}
    
    </button>
  );
}

export default Coupon;
