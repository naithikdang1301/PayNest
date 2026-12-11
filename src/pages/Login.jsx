import { useState, useRef, useEffect } from "react";
import { useApp } from "../AppContext.jsx";
import { loginRequest } from "../api.js";
import Captcha, { useCaptcha } from "../components/Captcha.jsx";

export default function Login() {
  const { users, login, go } = useApp();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [typed, setTyped] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const captcha = useCaptcha();

  // ---------- useRef ----------
  // Page khulte hi email box mein cursor aa jaye
  const emailBox = useRef(null);
  useEffect(() => {
    emailBox.current.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (typed.trim().toUpperCase() !== captcha.code) {
      setError("Incorrect CAPTCHA.");
      captcha.refresh();
      setTyped("");
      return;
    }

    setLoading(true);

    // ---------- Promise (.then / .catch) ----------
    loginRequest(users, email.trim(), password)
      .then((foundUser) => {
        login(foundUser);
      })
      .catch((err) => {
        setError(err.message);
        captcha.refresh();
        setTyped("");
      })
      .finally(() => setLoading(false));
  };

  return (
    <div className="form-box">
      <img className="form-logo" src="images/logo.png" alt="logo" />
      <h1>Welcome Back</h1>
      <p className="muted">Login to continue managing your expenses.</p>

      <form onSubmit={handleSubmit}>
        <label>Email Address</label>
        <input ref={emailBox} type="email" value={email} required
          onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" />

        <label>Password</label>
        <input type="password" value={password} required
          onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" />

        <Captcha captcha={captcha} value={typed} onChange={setTyped} />

        {error && <p className="error">{error}</p>}

        <button className="btn-yellow full" disabled={loading}>
          {loading ? "Checking..." : "Login →"}
        </button>
      </form>

      <p className="muted center">
        Don't have an account? <a className="link" onClick={() => go("signup")}>Sign Up</a>
      </p>
    </div>
  );
}
