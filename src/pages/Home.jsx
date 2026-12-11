import { useState, useEffect } from "react";
import { useApp } from "../AppContext.jsx";

// ---------- Images through an Array ----------
// Saari images ek array mein hain, aur .map() se screen par dikhti hain.
const IMAGES = [
  { src: "images/students.jpg", title: "Learn together", text: "Track, plan and save with your friends." },
  { src: "images/city.jpg", title: "Dream big", text: "Every small saving builds a bright future." },
  { src: "images/habits.jpg", title: "Better money habits", text: "Small habits today, big difference tomorrow." },
];

const FEATURES = [
  { icon: "📊", title: "Live Dashboard", text: "Balance, budget, spending and savings at one glance." },
  { icon: "💸", title: "Expense Tracker", text: "Log every rupee and filter, search and sort your history." },
  { icon: "🎯", title: "Smart Budget", text: "Set monthly and category limits and get alerts early." },
  { icon: "🌱", title: "Savings Goals", text: "Set a target for a laptop or a trip and watch it grow." },
];

const STATS = [
  { value: "1000+", label: "Expenses Tracked" },
  { value: "500+", label: "Happy Students" },
  { value: "5", label: "Currencies Supported" },
  { value: "99%", label: "User Satisfaction" },
];

const STEPS = [
  "Set your monthly budget and category limits.",
  "Log daily expenses in seconds.",
  "Create savings goals and grow them.",
];

export default function Home() {
  const { user, go } = useApp();
  const [slide, setSlide] = useState(0);

  // ---------- useEffect (with cleanup) ----------
  // Har 3 second mein next image. Page band hone par interval clear ho jata hai.
  useEffect(() => {
    const timer = setInterval(() => {
      setSlide((s) => (s + 1) % IMAGES.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  return (
    <>
      <section className="hero">
        <div>
          <span className="badge">★ #1 Expense Tracker for Students</span>
          <h1>Your Money.<br />Your <span className="yellow">Future.</span></h1>
          <p className="muted">
            PayNest helps students manage pocket money, track expenses and set savings goals —
            all in one place. No more guessing where your money went.
          </p>
          <div className="btn-row">
            <button className="btn-yellow" onClick={() => go(user ? "dashboard" : "signup")}>
              Get Started Free →
            </button>
            <button className="btn-outline" onClick={() => go("about")}>Learn About PayNest</button>
          </div>
          <p className="muted small">⭐⭐⭐⭐⭐ 4.9/5 — Trusted by 500+ students</p>
        </div>
        <img className="phone" src="images/phone.png" alt="PayNest app on phone" />
      </section>

      <section className="stats-row">
        {STATS.map((s) => (
          <div className="card center" key={s.label}>
            <h2 className="yellow">{s.value}</h2>
            <small className="muted">{s.label}</small>
          </div>
        ))}
      </section>

      <h2 className="section-title">Smart Tools for <span className="yellow">Smart Students</span></h2>
      <section className="grid-4">
        {FEATURES.map((f) => (
          <div className="card" key={f.title}>
            <div className="big-icon">{f.icon}</div>
            <h3>{f.title}</h3>
            <p className="muted">{f.text}</p>
          </div>
        ))}
      </section>

      <h2 className="section-title">Life with <span className="yellow">PayNest</span></h2>
      <section className="slider card">
        <img src={IMAGES[slide].src} alt={IMAGES[slide].title} />
        <div className="slider-text">
          <h3>{IMAGES[slide].title}</h3>
          <p>{IMAGES[slide].text}</p>
        </div>
        <div className="dots">
          {IMAGES.map((img, i) => (
            <span
              key={img.src}
              className={i === slide ? "dot on" : "dot"}
              onClick={() => setSlide(i)}
            />
          ))}
        </div>
      </section>

      <h2 className="section-title">Get Started in <span className="yellow">Minutes</span></h2>
      <section className="grid-3">
        {STEPS.map((text, i) => (
          <div className="card" key={text}>
            <div className="step-num">{i + 1}</div>
            <p>{text}</p>
          </div>
        ))}
      </section>

      <section className="card cta">
        <h2>Ready to Master <span className="yellow">Your Finances?</span></h2>
        <p className="muted">Free, private, and works 100% in your browser.</p>
        <button className="btn-yellow" onClick={() => go(user ? "dashboard" : "signup")}>
          🚀 {user ? "Open Dashboard" : "Create Free Account"}
        </button>
      </section>
    </>
  );
}
