import { useState } from "react";
import { useApp, useUserData } from "../AppContext.jsx";
import { newId } from "../constants.js";
import Bar from "../components/Bar.jsx";

export default function Savings() {
  const { money } = useApp();
  const [goals, setGoals] = useUserData("goals", []);
  const [activity, setActivity] = useUserData("activity", []);

  const [name, setName] = useState("");
  const [target, setTarget] = useState("");
  const [amounts, setAmounts] = useState({}); // har goal ka apna amount box: { goalId: "500" }

  const totalSaved = goals.reduce((t, g) => t + g.saved, 0);
  const totalTarget = goals.reduce((t, g) => t + g.target, 0);

  const log = (goalName, action, amount) => {
    const entry = { id: newId(), date: new Date().toLocaleDateString("en-IN"), goalName, action, amount };
    setActivity([entry, ...activity].slice(0, 8));
  };

  const addGoal = (e) => {
    e.preventDefault();
    if (Number(target) <= 0) return alert("Enter a valid target.");
    setGoals([...goals, { id: newId(), name: name.trim(), target: Number(target), saved: 0 }]);
    setName("");
    setTarget("");
  };

  // add = +1 (money add), -1 (withdraw)
  const changeMoney = (goal, direction) => {
    const amount = Number(amounts[goal.id]);
    if (!(amount > 0)) return alert("Enter a valid amount.");
    if (direction < 0 && amount > goal.saved) return alert("Insufficient savings.");

    setGoals(goals.map((g) => (g.id === goal.id ? { ...g, saved: g.saved + amount * direction } : g)));
    log(goal.name, direction > 0 ? "Added" : "Withdrawn", amount);
    setAmounts({ ...amounts, [goal.id]: "" });
  };

  const deleteGoal = (goal) => {
    if (window.confirm(`Delete "${goal.name}"? Its saved amount will be removed too.`))
      setGoals(goals.filter((g) => g.id !== goal.id));
  };

  return (
    <>
      <div className="page-head">
        <div>
          <h1>My Savings</h1>
          <p className="muted">Track your savings goals and build a better future.</p>
        </div>
      </div>

      <section className="grid-3">
        <div className="card"><small className="muted">Total Saved</small><h2>{money(totalSaved)}</h2></div>
        <div className="card"><small className="muted">Total Target</small><h2>{money(totalTarget)}</h2></div>
        <div className="card"><small className="muted">Total Goals</small><h2>{goals.length}</h2></div>
      </section>

      <form className="card inline-form" onSubmit={addGoal}>
        <h3>New Goal</h3>
        <input placeholder="Goal name (Laptop, Trip...)" value={name} onChange={(e) => setName(e.target.value)} required />
        <input type="number" step="0.01" placeholder="Target amount" value={target} onChange={(e) => setTarget(e.target.value)} required />
        <button className="btn-yellow">+ Add Goal</button>
      </form>

      <section className="card">
        <h3>Savings Goals</h3>
        {goals.length === 0 && <p className="muted">No goals yet. Create your first goal above.</p>}
        {goals.map((g) => {
          const percent = (g.saved / g.target) * 100;
          return (
            <div className="goal" key={g.id}>
              <div className="row-between">
                <h4>{g.name} {g.saved >= g.target && <span className="tag">✓ Completed</span>}</h4>
                <button className="btn-small" onClick={() => deleteGoal(g)}>🗑️</button>
              </div>
              <p className="muted small">
                {money(g.saved)} / {money(g.target)} — {Math.round(percent)}% • {money(Math.max(0, g.target - g.saved))} remaining
              </p>
              <Bar percent={percent} />
              <div className="inline-form">
                <input type="number" step="0.01" placeholder="Amount" value={amounts[g.id] || ""}
                  onChange={(e) => setAmounts({ ...amounts, [g.id]: e.target.value })} />
                <button className="btn-yellow" onClick={() => changeMoney(g, 1)}>Add</button>
                <button className="btn-outline" onClick={() => changeMoney(g, -1)}>Withdraw</button>
              </div>
            </div>
          );
        })}
      </section>

      <section className="card">
        <h3>Recent Savings Activity</h3>
        {activity.length === 0 && <p className="muted">No savings activity yet.</p>}
        {activity.map((a) => (
          <div className="row-between line" key={a.id}>
            <span>{a.date} • {a.goalName} • {a.action}</span>
            <strong className={a.action === "Added" ? "green" : "red"}>
              {a.action === "Added" ? "+" : "-"}{money(a.amount)}
            </strong>
          </div>
        ))}
      </section>
    </>
  );
}
