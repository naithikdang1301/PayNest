// Saare pages ye same categories use karte hain (isliye Budget aur Expenses sync rehte hain)
export const CATEGORIES = [
  { name: "Food & Dining", icon: "🍔" },
  { name: "Travel & Transport", icon: "🚘" },
  { name: "Shopping", icon: "🛍️" },
  { name: "Bills & Utilities", icon: "📄" },
  { name: "Education", icon: "📚" },
  { name: "Entertainment", icon: "🎬" },
  { name: "Others", icon: "📦" },
];

export const iconOf = (name) =>
  (CATEGORIES.find((c) => c.name === name) || {}).icon || "📦";

export const CURRENCIES = {
  INR: "₹ Indian Rupee (INR)",
  USD: "$ US Dollar (USD)",
  EUR: "€ Euro (EUR)",
  GBP: "£ Pound (GBP)",
  JPY: "¥ Japanese Yen (JPY)",
};

// "2026-12-08"
export const today = () => {
  const d = new Date();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
};

// "2026-12"
export const thisMonth = () => today().slice(0, 7);

export const monthName = (key) =>
  new Date(Number(key.slice(0, 4)), Number(key.slice(5, 7)) - 1, 1).toLocaleDateString(
    "en-IN",
    { month: "long", year: "numeric" }
  );

export const newId = () => Date.now() + "-" + Math.random().toString(36).slice(2, 7);

export const sum = (list) => list.reduce((total, item) => total + Number(item.amount), 0);

// Password rule: 8+ chars, capital, small, number
export const strongPassword = (p) =>
  p.length >= 8 && /[A-Z]/.test(p) && /[a-z]/.test(p) && /[0-9]/.test(p);
