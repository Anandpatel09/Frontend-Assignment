import React from "react";
import { ChevronDown } from "lucide-react";

function Field({ label, placeholder, note, select }) {
  return (
    <label className="field">
      <span>
        {label} {note && <em>{note}</em>}
      </span>
      <div className="inputShell">
        <input value={placeholder} readOnly />
        {select && <ChevronDown size={14} color="#1f7aff" strokeWidth={2.2} />}
      </div>
    </label>
  );
}

export default Field;
