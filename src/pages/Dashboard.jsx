import { useState, useEffect } from "react";
import { useApp, useUserData } from "../AppContext.jsx";
import { getTip } from "../api.js";
import { iconOf, today, thisMonth, monthName, newId, sum } from "../constants.js";
import Bar from "../components/Bar.jsx";

export default function Dashboard() {
  const { user, money, go } = useApp();
  const [expenses] = useUserData("expenses", []);
  const [income, setIncome] = useUserData("income", []);
  const [budgets] = useUserData("budgets", {});
  const [goals] = useUserData("goals", []);

  const [showForm, setShowForm] = useState(false);
  const [incomeForm, setIncomeForm] = useState({ amount: "", source: "", date: today() });
  const [tip, setTip] = useState("");

  // ---------- useEffect + Promise ----------
  // Page khulte hi tip mangwao. getTip() ek Promise hai.
  useEffect(() => {
    getTip().then((text) => setTip(text));
  }, []);

  const month = thisMonth();
  const monthExpenses = expenses.filter((e) => e.date.startsWith(month));
  const spent = sum(monthExpenses);
  const budget = (budgets[month] && budgets[month].total) || 0;
  const saved = goals.reduce((t, g) => t + g.saved, 0);
  const balance = sum(income) - sum(expenses) - saved;
  const percent = budget > 0 ? (spent / budget) * 100 : 0;

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Morning" : hour < 17 ? "Afternoon" : "Evening";

  const recent = [...expenses].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);

  const saveIncome = (e) => {
    e.preventDefault();
    const amount = Number(incomeForm.amount);
    if (amount <= 0 || !incomeForm.source.trim()) return alert("Enter a valid amount and source.");
    setIncome([...income, { id: newId(), amount, source: incomeForm.source.trim(), date: incomeForm.date }]);
    setIncomeForm({ amount: "", source: "", date: today() });
    setShowForm(false);
  };

  const cards = [
    { icon: "💰", label: "Available Balance", value: money(balance), note: "Income − expenses − savings" },
    { icon: "💳", label: "Monthly Budget", value: money(budget), note: monthName(month) },
    { icon: "🔥", label: "This Month Spent", value: money(spent), note: monthName(month) },
    { icon: "🐷", label: "Savings", value: money(saved), note: "Saved in goals" },
  ];

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Good {greeting}, <span className="yellow">{user.name.split(" ")[0]}</span>! 👋</h1>
          <p className="muted">Here's your financial overview.</p>
        </div>
      </div>

      <section className="grid-4">
        {cards.map((c) => (
          <div className="card" key={c.label}>
            <div className="big-icon">{c.icon}</div>
            <small className="muted">{c.label}</small>
            <h2>{c.value}</h2>
            <small className="muted">{c.note}</small>
          </div>
        ))}
      </section>

      <section className="card">
        <h3>Budget Progress</h3>
        <p>
          <strong>{money(spent)} / {money(budget)} spent</strong>{" "}
          <b className="yellow">{budget > 0 ? Math.round(percent) + "%" : ""}</b>
        </p>
        <Bar percent={percent} />
        <p className="muted small">
          {budget === 0
            ? "No budget set for this month. Go to Budget page to set one."
            : budget >= spent
            ? `${money(budget - spent)} remaining`
            : `${money(spent - budget)} over budget!`}
        </p>
      </section>

      <section className="grid-2">
        <div className="card">
          <div className="row-between">
            <h3>Savings Goals</h3>
            <a className="link" onClick={() => go("savings")}>View All →</a>
          </div>
          {goals.length === 0 && <p className="muted">No goals yet. Create one on the Savings page.</p>}
          {goals.slice(0, 3).map((g) => {
            const p = (g.saved / g.target) * 100;
            return (
              <div key={g.id} className="goal-mini">
                <div className="row-between">
                  <span>{g.name}</span>
                  <small className="muted">{money(g.saved)} / {money(g.target)}</small>
                </div>
                <Bar percent={p} />
              </div>
            );
          })}
        </div>

        <div className="card">
          <div className="row-between">
            <h3>Recent Transactions</h3>
            <a className="link" onClick={() => go("expenses")}>View All →</a>
          </div>
          {recent.length === 0 && <p className="muted">No expenses yet. Add your first one!</p>}
          {recent.map((e) => (
            <div key={e.id} className="row-between line">
              <span>{iconOf(e.category)} {e.description}</span>
              <strong className="red">- {money(e.amount)}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="card">
        <h3>Quick Actions</h3>
        <div className="btn-row">
          <button className="btn-yellow" onClick={() => go("expenses")}>＋ Add Expense</button>
          <button className="btn-outline" onClick={() => setShowForm(!showForm)}>💳 Add Income</button>
          <button className="btn-outline" onClick={() => go("budget")}>🎯 Set Budget</button>
        </div>

        {showForm && (
          <form className="inline-form" onSubmit={saveIncome}>
            <input type="number" step="0.01" placeholder="Amount" value={incomeForm.amount}
              onChange={(e) => setIncomeForm({ ...incomeForm, amount: e.target.value })} required />
            <input placeholder="Source (Pocket money, Salary...)" value={incomeForm.source}
              onChange={(e) => setIncomeForm({ ...incomeForm, source: e.target.value })} required />
            <input type="date" value={incomeForm.date}
              onChange={(e) => setIncomeForm({ ...incomeForm, date: e.target.value })} required />
            <button className="btn-yellow">Save Income</button>
          </form>
        )}
      </section>

      <section className="card tip">
        <div className="big-icon">💡</div>
        <div>
          <h3>Tip of the Day</h3>
          <p>{tip || "Loading tip..."}</p>
        </div>
      </section>
    </>
  );
}
