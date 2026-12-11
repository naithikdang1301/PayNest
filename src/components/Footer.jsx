import { useApp } from "../AppContext.jsx";

export default function Footer() {
  const { go } = useApp();

  return (
    <footer className="footer">
      <div>
        <h3>Pay<span className="yellow">Nest</span></h3>
        <p>Smart Spend. Bright Future.</p>
      </div>
      <div className="footer-links">
        <a onClick={() => go("home")}>Home</a>
        <a onClick={() => go("dashboard")}>Dashboard</a>
        <a onClick={() => go("expenses")}>Expenses</a>
        <a onClick={() => go("budget")}>Budget</a>
        <a onClick={() => go("savings")}>Savings</a>
        <a onClick={() => go("about")}>About</a>
        <a onClick={() => go("contact")}>Contact</a>
      </div>
      <p className="footer-bottom">© 2026 PayNest. All rights reserved.</p>
    </footer>
  );
}
