import { useState, useRef } from "react";
import { useApp } from "../AppContext.jsx";
import { CURRENCIES, strongPassword } from "../constants.js";

export default function Profile() {
  const { user, users, setUsers, updateUser, logout, theme, setTheme } = useApp();

  const [form, setForm] = useState({
    name: user.name,
    phone: user.phone || "",
    college: user.college || "",
    course: user.course || "",
    studentId: user.studentId || "",
    currency: user.currency || "INR",
  });
  const [pass, setPass] = useState({ current: "", next: "", confirm: "" });

  // ---------- useRef ----------
  // Chhupa hua file input; camera button click par ye khulta hai
  const fileBox = useRef(null);

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const saveProfile = (e) => {
    e.preventDefault();
    if (form.name.trim().length < 2) return alert("Name must be at least 2 characters.");
    updateUser({ ...form, name: form.name.trim() });
    alert("Profile saved!");
  };

  const pickPhoto = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 500 * 1024) return alert("Image must be smaller than 500 KB.");
    const reader = new FileReader();
    reader.onload = () => updateUser({ photo: reader.result });
    reader.readAsDataURL(file);
  };

  const changePassword = (e) => {
    e.preventDefault();
    if (pass.current !== user.password) return alert("Current password is incorrect.");
    if (!strongPassword(pass.next)) return alert("New password needs 8+ characters with uppercase, lowercase and a number.");
    if (pass.next !== pass.confirm) return alert("Passwords do not match.");
    updateUser({ password: pass.next });
    setPass({ current: "", next: "", confirm: "" });
    alert("Password updated!");
  };

  const exportProfile = () => {
    const rows = [["Field", "Value"], ["Name", user.name], ["Email", user.email], ["Phone", user.phone || ""],
      ["College", user.college || ""], ["Course", user.course || ""], ["Currency", user.currency]];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(",")).join("\n");
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    link.download = "PayNest_Profile.csv";
    link.click();
  };

  const resetData = () => {
    if (!window.confirm("Delete all your expenses, income, budget and savings? This cannot be undone.")) return;
    if (window.prompt("Type RESET to confirm") !== "RESET") return;
    ["expenses", "income", "budgets", "goals", "activity"].forEach((n) =>
      localStorage.removeItem(`paynest_${n}_${user.email}`)
    );
    alert("Your financial data has been reset.");
    window.location.reload();
  };

  const deleteAccount = () => {
    if (!window.confirm("Delete your account permanently?")) return;
    resetDataSilently();
    setUsers(users.filter((u) => u.email !== user.email));
    logout();
  };

  const resetDataSilently = () =>
    ["expenses", "income", "budgets", "goals", "activity"].forEach((n) =>
      localStorage.removeItem(`paynest_${n}_${user.email}`)
    );

  return (
    <>
      <div className="page-head">
        <div>
          <h1>My Profile</h1>
          <p className="muted">Manage your PayNest account and preferences.</p>
        </div>
      </div>

      <section className="card profile-top">
        <div className="avatar">
          {user.photo ? <img src={user.photo} alt="profile" /> : user.name.charAt(0).toUpperCase()}
        </div>
        <div>
          <h2>{user.name} <span className="tag">Student</span></h2>
          <p className="muted">✉ {user.email}</p>
          <p className="muted">Member since {user.memberSince || "—"}</p>
        </div>
        <button className="btn-outline" onClick={() => fileBox.current.click()}>📷 Change Photo</button>
        <input ref={fileBox} type="file" accept="image/*" hidden onChange={pickPhoto} />
      </section>

      <form className="card" onSubmit={saveProfile}>
        <h3>Personal Information & Preferences</h3>
        <div className="grid-2">
          <div><label>Full Name</label><input name="name" value={form.name} onChange={change} /></div>
          <div><label>Phone</label><input name="phone" value={form.phone} onChange={change} placeholder="Phone number" /></div>
          <div><label>College / University</label><input name="college" value={form.college} onChange={change} /></div>
          <div><label>Course</label><input name="course" value={form.course} onChange={change} /></div>
          <div><label>Student ID</label><input name="studentId" value={form.studentId} onChange={change} /></div>
          <div>
            <label>Currency</label>
            <select name="currency" value={form.currency} onChange={change}>
              {Object.entries(CURRENCIES).map(([code, label]) => <option key={code} value={code}>{label}</option>)}
            </select>
          </div>
          <div>
            <label>Theme</label>
            <select value={theme} onChange={(e) => setTheme(e.target.value)}>
              <option value="dark">🌙 Dark</option>
              <option value="light">☀ Light</option>
            </select>
          </div>
        </div>
        <button className="btn-yellow">Save Changes</button>
      </form>

      <form className="card" onSubmit={changePassword}>
        <h3>Change Password</h3>
        <div className="grid-3">
          <div><label>Current</label><input type="password" value={pass.current} onChange={(e) => setPass({ ...pass, current: e.target.value })} /></div>
          <div><label>New</label><input type="password" value={pass.next} onChange={(e) => setPass({ ...pass, next: e.target.value })} /></div>
          <div><label>Confirm</label><input type="password" value={pass.confirm} onChange={(e) => setPass({ ...pass, confirm: e.target.value })} /></div>
        </div>
        <p className="muted small">Minimum 8 characters, with uppercase, lowercase and a number.</p>
        <button className="btn-yellow">Update Password</button>
      </form>

      <section className="card">
        <h3>Data Management</h3>
        <div className="btn-row">
          <button className="btn-outline" onClick={exportProfile}>Export Profile CSV</button>
          <button className="btn-danger" onClick={resetData}>Reset Financial Data</button>
          <button className="btn-danger" onClick={deleteAccount}>Delete Account</button>
        </div>
      </section>
    </>
  );
}
