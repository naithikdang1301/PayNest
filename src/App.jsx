import { useEffect } from "react";
import { useApp } from "./AppContext.jsx";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Expenses from "./pages/Expenses.jsx";
import Budget from "./pages/Budget.jsx";
import Savings from "./pages/Savings.jsx";
import Profile from "./pages/Profile.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";

// Ye pages sirf logged-in user dekh sakta hai
const PRIVATE_PAGES = ["dashboard", "expenses", "budget", "savings", "profile"];

export default function App() {
  const { page, user } = useApp();

  // Login nahi hai aur private page khola? -> login page dikhao
  const current = PRIVATE_PAGES.includes(page) && !user ? "login" : page;

  // useEffect: browser tab ka title page ke hisaab se
  useEffect(() => {
    const name = current.charAt(0).toUpperCase() + current.slice(1);
    document.title = `PayNest | ${name}`;
  }, [current]);

  const pages = {
    home: <Home />,
    login: <Login />,
    signup: <Signup />,
    dashboard: <Dashboard />,
    expenses: <Expenses />,
    budget: <Budget />,
    savings: <Savings />,
    profile: <Profile />,
    about: <About />,
    contact: <Contact />,
  };

  return (
    <>
      <Navbar current={current} />
      <main className="container">{pages[current]}</main>
      <Footer />
    </>
  );
}
