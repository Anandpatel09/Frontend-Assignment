import React from "react";
import { Circle } from "lucide-react";

function PlanCard() {
  return (
    <section className="panel summaryTop">
      <h2>Order Summary</h2>
      <div className="planBox">
        <div>
          <div className="price">
            <span>₹4,999</span>
            <small>/month</small>
          </div>
          <p>Includes 5,000 credits/mo.</p>
        </div>
        <div className="planName">
          <span>Selected Plan</span>
          <strong>Startup</strong>
        </div>
      </div>
      <button className="outline">
        <Circle size={13} />
        Upgrade to Growth Plan
      </button>
    </section>
  );
}

export default PlanCard;
