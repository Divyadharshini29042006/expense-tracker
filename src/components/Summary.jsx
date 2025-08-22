import React from "react";
import { formatCurrency } from "../utils/format";

export default function Summary({ total, byCategory }) {
  return (
    <div className="card summary">
      <div>
        <div className="muted">Total Spent</div>
        <h2>{formatCurrency(total)}</h2>
      </div>
      <div className="chips">
        {Object.entries(byCategory).map(([k, v]) => (
          <span key={k} className="chip">{k}: {formatCurrency(v)}</span>
        ))}
      </div>
    </div>
  );
}
