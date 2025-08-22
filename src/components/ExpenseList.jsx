import React from "react";
import { formatCurrency, formatDate } from "../utils/format";

export default function ExpenseList({ items, onDelete }) {
  return (
    <div className="card">
      {items.length === 0 ? (
        <p className="muted">No expenses for the selected filters.</p>
      ) : (
        <ul className="list">
          {items.map(x => (
            <li key={x.id}>
              <div className="title">{x.title}</div>
              <div className="meta">
                <span>{x.category}</span>
                <span>{formatDate(x.date)}</span>
                <strong>{formatCurrency(x.amount)}</strong>
              </div>
              <button className="danger" onClick={() => onDelete(x.id)}>Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
