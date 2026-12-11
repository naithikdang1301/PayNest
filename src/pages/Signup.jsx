import { useState } from "react";
import { useApp } from "../AppContext.jsx";
import { CURRENCIES, strongPassword } from "../constants.js";
import Captcha, { useCaptcha } from "../components/Captcha.jsx";

export default function Signup() {
  const { users, setUsers, go } = useApp();

  // Poora form ek object mein (ek hi useState)
  const [form, setForm] = useState({
    name: "", email: "", password: "", confirm: "", currency: "INR",
  });
  const [typed, setTyped] = useState("");
  const [error, setError] = useState("");
  const captcha = useCaptcha();

  // Jo field badli sirf wahi update hoti hai
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const email = form.email.trim().toLowerCase();

    if (form.name.trim().length < 2) return setError("Please enter your full name.");
    if (!strongPassword(form.password))
      return setError("Password needs 8+ characters with uppercase, lowercase and a number.");
    if (form.password !== form.confirm) return setError("Passwords do not match.");
    if (typed.trim().toUpperCase() !== captcha.code) {
      captcha.refresh();
      setTyped("");
      return setError("Incorrect CAPTCHA.");
    }
    if (users.some((u) => u.email === email))
      return setError("An account with this email already exists.");

    setUsers([
      ...users,
      {
        name: form.name.trim(),
        email,
        password: form.password,
        currency: form.currency,
        memberSince: new Date().toLocaleDateString("en-IN"),
      },
    ]);
    alert("Account created successfully! Please login.");
    go("login");
  };

  return (
    <div className="form-box">
      <img className="form-logo" src="images/logo.png" alt="logo" />
      <h1>Create Account</h1>
      <p className="muted">Start managing your expenses with PayNest.</p>

      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input name="name" value={form.name} onChange={change} required placeholder="Enter your full name" />

        <label>Email Address</label>
        <input name="email" type="email" value={form.email} onChange={change} required placeholder="Enter your email" />

        <label>Password</label>
        <input name="password" type="password" value={form.password} onChange={change} required placeholder="Create a password" />

        <label>Confirm Password</label>
        <input name="confirm" type="password" value={form.confirm} onChange={change} required placeholder="Confirm password" />

        <label>Select Currency</label>
        <select name="currency" value={form.currency} onChange={change}>
          {Object.entries(CURRENCIES).map(([code, label]) => (
            <option key={code} value={code}>{label}</option>
          ))}
        </select>

        <Captcha captcha={captcha} value={typed} onChange={setTyped} />

        {error && <p className="error">{error}</p>}

        <button className="btn-yellow full">Create Account →</button>
      </form>

      <p className="muted center">
        Already have an account? <a className="link" onClick={() => go("login")}>Login</a>
      </p>
    </div>
  );
}
