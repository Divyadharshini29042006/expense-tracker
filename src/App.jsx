import React, { useEffect, useMemo, useState } from "react";
import AddExpenseForm from "./components/AddExpenseForm";
import ExpenseList from "./components/ExpenseList";
import Summary from "./components/Summary";
import "./App.css"; 
const LS_KEY = "et_expenses_v1";

export default function App() {
  const [expenses, setExpenses] = useState(() => {
    try { return JSON.parse(localStorage.getItem(LS_KEY)) || []; }
    catch { return []; }
  });

  // central filters (shared by Summary and List)
  const [filters, setFilters] = useState({
    q: "",
    category: "All",
    startDate: "",   // YYYY-MM-DD
    endDate: ""      // YYYY-MM-DD
  });

  useEffect(() => {
    localStorage.setItem(LS_KEY, JSON.stringify(expenses));
  }, [expenses]);

  const addExpense = (e) => setExpenses((prev) => [e, ...prev]);
  const deleteExpense = (id) => setExpenses((prev) => prev.filter(x => x.id !== id));

  const filteredExpenses = useMemo(() => {
    const sd = filters.startDate ? new Date(filters.startDate) : null;
    const ed = filters.endDate ? new Date(filters.endDate) : null;

    return expenses.filter(x => {
      const titleOk = x.title.toLowerCase().includes(filters.q.toLowerCase());
      const catOk = filters.category === "All" || x.category === filters.category;

      // x.date is "YYYY-MM-DD" (from form). Safe to new Date(x.date).
      const d = x.date ? new Date(x.date) : null;
      const startOk = !sd || (d && d >= sd);
      const endOk = !ed || (d && d <= ed);

      return titleOk && catOk && startOk && endOk;
    });
  }, [expenses, filters]);

  const totals = useMemo(() => {
    const sum = filteredExpenses.reduce((s, x) => s + Number(x.amount || 0), 0);
    const byCat = filteredExpenses.reduce((acc, x) => {
      acc[x.category] = (acc[x.category] || 0) + Number(x.amount || 0);
      return acc;
    }, {});
    return { sum, byCat };
  }, [filteredExpenses]);

  return (
    <div className="container">
      <header className="hero">
        <h1>💸 Expense Tracker</h1>
        <p className="muted">Track your spending with local storage (no backend).</p>
      </header>

      {/* Date & basic filters bar */}
      <div className="card filters">
        <div className="filters-row">
          <div className="filters-group">
            <label>Search</label>
            <input
              placeholder="Search title…"
              value={filters.q}
              onChange={(e) => setFilters({ ...filters, q: e.target.value })}
            />
          </div>

          <div className="filters-group">
            <label>Category</label>
            <select
              value={filters.category}
              onChange={(e) => setFilters({ ...filters, category: e.target.value })}
            >
              <option>All</option>
              <option>Food</option>
              <option>Travel</option>
              <option>Shopping</option>
              <option>Bills</option>
              <option>Health</option>
              <option>Other</option>
            </select>
          </div>

          <div className="filters-group">
            <label>From</label>
            <input
              type="date"
              value={filters.startDate}
              onChange={(e) => setFilters({ ...filters, startDate: e.target.value })}
            />
          </div>

          <div className="filters-group">
            <label>To</label>
            <input
              type="date"
              value={filters.endDate}
              onChange={(e) => setFilters({ ...filters, endDate: e.target.value })}
            />
          </div>

          <button
            className="btn ghost"
            onClick={() =>
              setFilters({ q: "", category: "All", startDate: "", endDate: "" })
            }
          >
            Clear
          </button>
        </div>
      </div>

      <Summary total={totals.sum} byCategory={totals.byCat} />

      <AddExpenseForm onAdd={addExpense} />

      {/* Pass already-filtered items so the list matches the totals */}
      <ExpenseList items={filteredExpenses} onDelete={deleteExpense} />
    </div>
  );
}
