import React from "react";
import { ArrowLeft } from "lucide-react";
import Header from "./Component/Header";
import BillingForm from "./BillingForm";
import PlanCard from "./PlanCard";
import CouponCard from "./CouponCard";

function App() {
  return (
    <main className="page">
      <Header />
      <div className="content">
        <a className="back" href="#">
          <ArrowLeft size={16} />
          Back to plans
        </a>
        <div className="layout">
          <BillingForm />
          <aside className="summary">
            <PlanCard />
            <CouponCard />
          </aside>
        </div>
      </div>
    </main>
  );
}

export default App;
