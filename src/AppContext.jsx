import { createContext, useContext, useState, useEffect } from "react";
import useLocalStorage from "./useLocalStorage.js";

// ---------- useContext ----------
// Context ek "global box" hai. Yahan user, theme, page-navigation aur money()
// rakhe hain, taaki har page ko props pass na karne padein.
const AppContext = createContext();

// Chhota shortcut: const { user } = useApp();
export function useApp() {
  return useContext(AppContext);
}

export function AppProvider({ children }) {
  const [users, setUsers] = useLocalStorage("paynest_users", []);
  const [theme, setTheme] = useLocalStorage("paynest_theme", "dark");
  const [page, setPage] = useState("home");

  // Logged-in user ka email sessionStorage mein rehta hai (tab band = logout)
  const [email, setEmail] = useState(() => sessionStorage.getItem("paynest_session") || "");
  const user = users.find((u) => u.email === email) || null;

  // useEffect: theme badle to body ki class badlo
  useEffect(() => {
    document.body.classList.toggle("light-theme", theme === "light");
  }, [theme]);

  // useEffect: page badle to upar scroll karo
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  const go = (name) => setPage(name);

  const login = (u) => {
    sessionStorage.setItem("paynest_session", u.email);
    setEmail(u.email);
    setPage("dashboard");
  };

  const logout = () => {
    sessionStorage.removeItem("paynest_session");
    setEmail("");
    setPage("home");
  };

  const updateUser = (changes) => {
    setUsers(users.map((u) => (u.email === email ? { ...u, ...changes } : u)));
  };

  // Paise ko user ki currency mein dikhana
  const money = (amount) => {
    try {
      return new Intl.NumberFormat("en-IN", {
        style: "currency",
        currency: (user && user.currency) || "INR",
        maximumFractionDigits: 2,
      }).format(amount);
    } catch (e) {
      return "₹" + Number(amount).toFixed(2);
    }
  };

  const value = {
    users, setUsers, user, page, go,
    login, logout, updateUser,
    theme, setTheme, money,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

// Logged-in user ka data (expenses, income, budget, goals) alag-alag save hota hai
export function useUserData(name, initialValue) {
  const { user } = useApp();
  return useLocalStorage(`paynest_${name}_${user.email}`, initialValue);
}
