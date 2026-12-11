import { useState } from "react";
import { useApp } from "../AppContext.jsx";
import { sendMessage } from "../api.js";

export default function Contact() {
  const { user } = useApp();
  const [form, setForm] = useState({
    name: user ? user.name : "",
    email: user ? user.email : "",
    subject: "",
    message: "",
    agree: false,
  });
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // ---------- Promise (async / await) ----------
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!/^[a-zA-Z\s]+$/.test(form.name.trim())) return setStatus("Name should contain letters only.");
    if (form.message.trim().length < 10) return setStatus("Message must be at least 10 characters.");

    setSending(true);
    setStatus("");
    try {
      await sendMessage({ name: form.name, email: form.email, subject: form.subject, message: form.message });
      setStatus(`✓ Thank you, ${form.name}! Your message has been saved.`);
      setForm({ ...form, subject: "", message: "", agree: false });
    } catch (err) {
      setStatus("Something went wrong. Please try again.");
    }
    setSending(false);
  };

  const details = [
    { icon: "✉", title: "Email Us", text: "support@paynest.com" },
    { icon: "☎", title: "Call Us", text: "+91 98765 43210" },
    { icon: "📍", title: "Address", text: "Chitkara University, Rajpura, Punjab, India - 140401" },
    { icon: "◷", title: "Working Hours", text: "Mon - Sat: 9:00 AM - 6:00 PM" },
  ];

  return (
    <section className="grid-2 contact">
      <div>
        <span className="badge">💬 We're Here to Help!</span>
        <h1>Get in Touch.<br />We'd love to <span className="yellow">hear from you.</span></h1>
        <p className="muted">Have a question or suggestion? Send us a message and we'll get back to you soon.</p>
        {details.map((d) => (
          <div className="card detail" key={d.title}>
            <span className="big-icon">{d.icon}</span>
            <div><h4>{d.title}</h4><p className="muted">{d.text}</p></div>
          </div>
        ))}
      </div>

      <form className="card" onSubmit={handleSubmit}>
        <h2>Send Us a Message</h2>
        <label>Full Name *</label>
        <input name="name" value={form.name} onChange={change} required placeholder="Enter your full name" />
        <label>Email Address *</label>
        <input name="email" type="email" value={form.email} onChange={change} required placeholder="Enter your email" />
        <label>Subject *</label>
        <select name="subject" value={form.subject} onChange={change} required>
          <option value="">Select a subject</option>
          <option>General Question</option>
          <option>Technical Support</option>
          <option>Feedback</option>
          <option>Account Issue</option>
          <option>Other</option>
        </select>
        <label>Message *</label>
        <textarea name="message" rows="5" value={form.message} onChange={change} required placeholder="Type your message here..." />
        <label className="check">
          <input type="checkbox" checked={form.agree} required
            onChange={(e) => setForm({ ...form, agree: e.target.checked })} />
          I agree to the Terms & Conditions and Privacy Policy.
        </label>
        <button className="btn-yellow full" disabled={sending}>{sending ? "Sending..." : "➤ Send Message"}</button>
        {status && <p className="status">{status}</p>}
      </form>
    </section>
  );
}
