import React from "react";
import { WalletCards, Tag, ChevronDown } from "lucide-react";
import Coupon from "./Component/Coupon";

function CouponCard() {
  return (
    <section className="panel couponPanel">
      <div className="walletRow">
        <div className="miniIcon">
          <WalletCards size={15} />
        </div>
        <div>
          <strong>Wallet Balance</strong>
          <span>₹500.00 available</span>
        </div>
        <button>Apply</button>
      </div>

      <div className="couponBox">
        <div className="couponTitle">
          <div>
            <Tag size={16} />
            <strong>Apply Coupon</strong>
          </div>
          <ChevronDown className="chevUp" size={15} />
        </div>
        <div className="couponEntry">
          <input placeholder="Enter coupon code" />
          <button>Apply</button>
        </div>
        <Coupon code="WELCOME20" desc="20% off on your first month"  />
        <Coupon code="ANNUAL50" desc="50% off on annual plans" selected/>
      </div>

      <div className="totals">
        <div>
          <span>Subtotal</span>
          <strong>₹14,999.00</strong>
        </div>
        <div>
          <span>Tax (18% GST)</span>
          <strong>₹1,079.64</strong>
        </div>
      </div>
      <div className="due">
        <span>Total due today</span>
        <strong>16,078.64</strong>
      </div>
      <button className="pay">Proceed to Payment</button>
    </section>
  );
}

export default CouponCard;
