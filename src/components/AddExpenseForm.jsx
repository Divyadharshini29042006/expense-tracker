import React, { useState } from "react";

const today = () => new Date().toISOString().split("T")[0];

export default function AddExpenseForm({ onAdd }) {
  const [form, setForm] = useState({
    title: "", amount: "", category: "Food", date: today()
  });

  const submit = (e) => {
    e.preventDefault();
    if (!form.title || !form.amount) return;
    onAdd({
      id: crypto.randomUUID(),
      title: form.title.trim(),
      amount: Number(form.amount),
      category: form.category,
      date: form.date
    });
    setForm({ title: "", amount: "", category: "Food", date: today() });
  };

  const upd = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <form className="card form" onSubmit={submit}>
      <input name="title" placeholder="Title (e.g., Coffee)"
             value={form.title} onChange={upd} required />
      <input name="amount" type="number" min="0" step="0.01"
             placeholder="Amount" value={form.amount} onChange={upd} required />
      <select name="category" value={form.category} onChange={upd}>
        <option>Food</option><option>Travel</option><option>Shopping</option>
        <option>Bills</option><option>Health</option><option>Other</option>
      </select>
      <input name="date" type="date" value={form.date} onChange={upd} />
      <button type="submit">Add</button>
    </form>
  );
}
