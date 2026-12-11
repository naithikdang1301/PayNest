import { useState, useEffect } from "react";
import { useApp, useUserData } from "../AppContext.jsx";
import { CATEGORIES, thisMonth, monthName, sum } from "../constants.js";
import Bar from "../components/Bar.jsx";

export default function Budget() {
  const { money } = useApp();
  const [budgets, setBudgets] = useUserData("budgets", {});
  const [expenses] = useUserData("expenses", []);

  const [month, setMonth] = useState(thisMonth());
  const [total, setTotal] = useState("");
  const [limits, setLimits] = useState({});

  // ---------- useEffect ----------
  // Month badle to us month ka saved budget form mein bhar do
  useEffect(() => {
    const saved = budgets[month] || { total: 0, limits: {} };
    setTotal(saved.total || "");
    setLimits(saved.limits || {});
  }, [month]);

  const saved = budgets[month] || { total: 0, limits: {} };
  const monthExpenses = expenses.filter((e) => e.date.startsWith(month));
  const spent = sum(monthExpenses);
  const remaining = saved.total - spent;
  const percent = saved.total > 0 ? (spent / saved.total) * 100 : 0;

  // Month ke bache hue din
  const [y, m] = month.split("-").map(Number);
  const lastDay = new Date(y, m, 0);
  const now = new Date();
  const daysLeft = now > lastDay ? 0 : now < new Date(y, m - 1, 1) ? lastDay.getDate() : lastDay.getDate() - now.getDate() + 1;

  const saveBudget = (e) => {
    e.preventDefault();
    const cleanLimits = {};
    Object.keys(limits).forEach((name) => {
      if (Number(limits[name]) > 0) cleanLimits[name] = Number(limits[name]);
    });
    setBudgets({ ...budgets, [month]: { total: Number(total) || 0, limits: cleanLimits } });
    alert("Budget saved!");
  };

  // Alerts ki list banao
  const alerts = [];
  if (saved.total === 0) alerts.push({ type: "info", text: "Set your monthly budget below." });
  else if (spent > saved.total) alerts.push({ type: "bad", text: "Monthly budget exceeded!" });
  else if (percent >= 80) alerts.push({ type: "warn", text: "You have used 80% or more of your budget." });
  else alerts.push({ type: "good", text: "Your monthly budget is on track." });

  CATEGORIES.forEach((c) => {
    const limit = saved.limits[c.name];
    const catSpent = sum(monthExpenses.filter((e) => e.category === c.name));
    if (limit && catSpent > limit) alerts.push({ type: "bad", text: `${c.name} limit exceeded!` });
    else if (limit && catSpent >= limit * 0.8) alerts.push({ type: "warn", text: `${c.name} is close to its limit.` });
  });

  return (
    <>
      <div className="page-head">
        <div>
          <h1>Budget <span className="yellow">Planner</span></h1>
          <p className="muted">Track your monthly budget and stay in control.</p>
        </div>
        <input type="month" value={month} onChange={(e) => e.target.value && setMonth(e.target.value)} />
      </div>

      <section className="grid-4">
        <div className="card"><small className="muted">Monthly Budget</small><h2>{money(saved.total)}</h2></div>
        <div className="card"><small className="muted">Spent So Far</small><h2>{money(spent)}</h2></div>
        <div className="card"><small className="muted">Remaining</small><h2>{money(remaining)}</h2></div>
        <div className="card"><small className="muted">Days Left</small><h2>{daysLeft}</h2>
          <small className="muted">
            {saved.total > 0 && daysLeft > 0 ? `${money(Math.max(0, remaining) / daysLeft)} / day` : monthName(month)}
          </small>
        </div>
      </section>

      <section className="grid-2">
        <div className="card">
          <h3>Budget Progress</h3>
          <h2>{saved.total > 0 ? Math.round(percent) + "%" : "—"} <small className="muted">of budget used</small></h2>
          <Bar percent={percent} />
        </div>
        <div className="card">
          <h3>🔔 Budget Alerts</h3>
          {alerts.map((a, i) => (
            <div key={i} className={"alert " + a.type}>{a.text}</div>
          ))}
        </div>
      </section>

      <form className="card" onSubmit={saveBudget}>
        <h3>Set Budget for {monthName(month)}</h3>
        <label>Monthly budget</label>
        <input type="number" min="0" step="0.01" value={total} placeholder="Total budget"
          onChange={(e) => setTotal(e.target.value)} />

        <label>Category limits (optional)</label>
        <div className="grid-limits">
          {CATEGORIES.map((c) => {
            const catSpent = sum(monthExpenses.filter((e) => e.category === c.name));
            const limit = saved.limits[c.name] || 0;
            return (
              <div key={c.name} className="limit-box">
                <div className="row-between">
                  <span>{c.icon} {c.name}</span>
                  <small className="muted">Spent: {money(catSpent)}</small>
                </div>
                <input type="number" min="0" step="0.01" placeholder="No limit" value={limits[c.name] || ""}
                  onChange={(e) => setLimits({ ...limits, [c.name]: e.target.value })} />
                {limit > 0 && <Bar percent={(catSpent / limit) * 100} />}
              </div>
            );
          })}
        </div>

        <button className="btn-yellow">Save Budget</button>
      </form>

      <section className="card">
        <h3>🧠 Smart Budget Moves</h3>
        <ul className="tips-list">
          <li>Review your category limits every month.</li>
          <li>Keep tracking expenses regularly — even the small ones.</li>
          <li>Try 50/30/20: needs, wants, savings.</li>
        </ul>
      </section>
    </>
  );
}
