import { useState } from "react";
import { useApp } from "../AppContext.jsx";

// Navbar ke links ka array - .map() se render honge
const LINKS = [
  { page: "home", label: "🏠 Home" },
  { page: "dashboard", label: "📊 Dashboard" },
  { page: "expenses", label: "💸 Expenses" },
  { page: "budget", label: "🎯 Budget" },
  { page: "savings", label: "🌱 Savings" },
  { page: "about", label: "💬 About Us" },
  { page: "contact", label: "📩 Contact Us" },
];

export default function Navbar({ current }) {
  const { user, go, logout, theme, setTheme } = useApp();
  const [open, setOpen] = useState(false); // mobile menu open/close

  const openPage = (name) => {
    go(name);
    setOpen(false);
  };

  const handleLogout = () => {
    if (window.confirm("Log out of PayNest?")) {
      logout();
      setOpen(false);
    }
  };

  return (
    <header className="navbar">
      <div className="logo" onClick={() => openPage("home")}>
        <img src="images/logo.png" alt="PayNest logo" />
        <div>
          <strong>Pay<span className="yellow">Nest</span></strong>
          <small>Smart Spend. Bright Future.</small>
        </div>
      </div>

      <button className="hamburger" onClick={() => setOpen(!open)}>☰</button>

      <div className={open ? "nav-menu open" : "nav-menu"}>
        <nav className="nav-links">
          {LINKS.map((link) => (
            <a
              key={link.page}
              className={current === link.page ? "active" : ""}
              onClick={() => openPage(link.page)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="nav-buttons">
          <button className="btn-icon" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
            {theme === "dark" ? "☀️" : "🌙"}
          </button>

          {user ? (
            <>
              <button className="btn-outline" onClick={() => openPage("profile")}>👤 {user.name.split(" ")[0]}</button>
              <button className="btn-danger" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <button className="btn-outline" onClick={() => openPage("login")}>Log In</button>
              <button className="btn-yellow" onClick={() => openPage("signup")}>Sign Up</button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
