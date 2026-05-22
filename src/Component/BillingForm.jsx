import React from "react";
import Field from "./Field";
import { fields } from "./constants";

function BillingForm() {
  return (
    <section className="panel formPanel">
      <h1>Review your details</h1>
      <h2>Billing Information</h2>
      <div className="formGrid">
        {fields.map(([label, placeholder, note, select]) => (
          <Field key={label} label={label} placeholder={placeholder} note={note} select={select} />
        ))}
      </div>
      <div className="divider" />
      <div className="formActions">
        <button className="ghost">Cancel</button>
        <button className="primary">Save Details</button>
      </div>
    </section>
  );
}

export default BillingForm;
