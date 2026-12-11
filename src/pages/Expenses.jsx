import { useState, useRef } from "react";
import { useApp, useUserData } from "../AppContext.jsx";
import { CATEGORIES, iconOf, today, thisMonth, monthName, newId, sum } from "../constants.js";

const emptyForm = { amount: "", category: "", description: "", date: today() };

export default function Expenses() {
  const { money } = useApp();
  const [expenses, setExpenses] = useUserData("expenses", []);

  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [month, setMonth] = useState(thisMonth());
  const [category, setCategory] = useState("");
  const [search, setSearch] = useState("");

  // ---------- useRef ----------
  // Form khulte hi "Amount" box mein cursor
  const amountBox = useRef(null);

  const openForm = (expense) => {
    if (expense) {
      setForm({ ...expense });
      setEditId(expense.id);
    } else {
      setForm(emptyForm);
      setEditId(null);
    }
    setShowForm(true);
    // form render hone ke baad focus karna hai
    setTimeout(() => amountBox.current && amountBox.current.focus(), 0);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditId(null);
  };

  const saveExpense = (e) => {
    e.preventDefault();
    const amount = Number(form.amount);
    if (amount <= 0) return alert("Enter a valid amount.");
    if (!form.category) return alert("Select a category.");

    const data = { ...form, amount, description: form.description.trim() };

    if (editId) {
      setExpenses(expenses.map((x) => (x.id === editId ? { ...data, id: editId } : x)));
    } else {
      setExpenses([...expenses, { ...data, id: newId() }]);
    }
    setMonth(data.date.slice(0, 7)); // naya expense wale month par chale jao
    closeForm();
  };

  const deleteExpense = (id) => {
    if (window.confirm("Delete this expense?")) setExpenses(expenses.filter((x) => x.id !== id));
  };

  // ---------- Filters ----------
  const months = [...new Set([thisMonth(), ...expenses.map((x) => x.date.slice(0, 7))])].sort().reverse();
  const monthList = expenses.filter((x) => x.date.startsWith(month));

  const shown = monthList
    .filter((x) => !category || x.category === category)
    .filter((x) => (x.description + x.category).toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => b.date.localeCompare(a.date));

  // ---------- Summary ----------
  const total = sum(monthList);
  const [year, mon] = month.split("-").map(Number);
  const daysInMonth = new Date(year, mon, 0).getDate();

  const byCategory = CATEGORIES.map((c) => ({
    ...c,
    amount: sum(monthList.filter((x) => x.category === c.name)),
  }));
  const top = byCategory.reduce((best, c) => (c.amount > best.amount ? c : best), byCategory[0]);
  const maxAmount = Math.max(...byCategory.map((c) => c.amount));

  const exportCsv = () => {
    if (shown.length === 0) return alert("No expenses to export.");
    const rows = [["Date", "Category", "Description", "Amount"]];
    shown.forEach((x) => rows.push([x.date, x.category, x.description, x.amount]));
    const csv = rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(",")).join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    link.download = "PayNest_Expenses.csv";
    link.click();
  };

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Expenses</h1>
          <p className="muted">Manage and analyze all your daily expenses.</p>
        </div>
        <button className="btn-yellow" onClick={() => openForm()}>+ Add Expense</button>
      </div>

      {showForm && (
        <form className="card inline-form" onSubmit={saveExpense}>
          <h3>{editId ? "Edit Expense" : "Add Expense"}</h3>
          <input ref={amountBox} type="number" step="0.01" placeholder="Amount" value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })} required />
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} required>
            <option value="">Select category</option>
            {CATEGORIES.map((c) => (
              <option key={c.name} value={c.name}>{c.icon} {c.name}</option>
            ))}
          </select>
          <input placeholder="What did you spend on?" value={form.description} maxLength={100}
            onChange={(e) => setForm({ ...form, description: e.target.value })} required />
          <input type="date" value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })} required />
          <div className="btn-row">
            <button className="btn-yellow">{editId ? "Update" : "Save"}</button>
            <button type="button" className="btn-outline" onClick={closeForm}>Cancel</button>
          </div>
        </form>
      )}

      <div className="filters">
        <select value={month} onChange={(e) => setMonth(e.target.value)}>
          {months.map((m) => <option key={m} value={m}>📅 {monthName(m)}</option>)}
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="">All Categories</option>
          {CATEGORIES.map((c) => <option key={c.name} value={c.name}>{c.icon} {c.name}</option>)}
        </select>
        <input placeholder="Search expenses... 🔍" value={search} onChange={(e) => setSearch(e.target.value)} />
      </div>

      <section className="grid-3">
        <div className="card">
          <small className="muted">Total Expenses</small>
          <h2>{money(total)}</h2>
          <small className="muted">{monthList.length} transactions</small>
        </div>
        <div className="card">
          <small className="muted">Average Daily Expense</small>
          <h2>{money(total / daysInMonth)}</h2>
          <small className="muted">Per calendar day</small>
        </div>
        <div className="card">
          <small className="muted">Highest Category</small>
          <h2>{top.amount > 0 ? top.icon + " " + top.name : "—"}</h2>
          <small className="muted">
            {money(top.amount)} {total > 0 && `(${((top.amount / total) * 100).toFixed(0)}%)`}
          </small>
        </div>
      </section>

      <section className="card">
        <h3>Expenses by Category</h3>
        <div className="chart">
          {byCategory.map((c) => (
            <div className="chart-col" key={c.name}>
              <small>{money(c.amount)}</small>
              <div className="chart-bar" style={{ height: maxAmount ? (c.amount / maxAmount) * 100 + "%" : "0%" }} />
              <span>{c.icon}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <div className="row-between">
          <h3>Expense History</h3>
          <button className="btn-outline" onClick={exportCsv}>📥 Export CSV</button>
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr><th>Date</th><th>Category</th><th>Description</th><th>Amount</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {shown.length === 0 && (
                <tr><td colSpan="5" className="muted center">No expenses found. Click + Add Expense.</td></tr>
              )}
              {shown.map((x) => (
                <tr key={x.id}>
                  <td>{x.date}</td>
                  <td>{iconOf(x.category)} {x.category}</td>
                  <td>{x.description}</td>
                  <td><strong>{money(x.amount)}</strong></td>
                  <td>
                    <button className="btn-small" onClick={() => openForm(x)}>✏️</button>
                    <button className="btn-small" onClick={() => deleteExpense(x.id)}>🗑️</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}
