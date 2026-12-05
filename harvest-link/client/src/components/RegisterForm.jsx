import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/api.js";

export default function RegisterForm() {
  const { login } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "" });
  const [error, setError] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const res = await api.post("/auth/register", form);
      login(res.data);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <label>Your name (or NGO name) *
        <input type="text" name="name" required value={form.name} onChange={handleChange} placeholder="e.g. Priya Sharma" />
      </label>
      <label>Email *
        <input type="email" name="email" required value={form.email} onChange={handleChange} placeholder="you@example.com" />
      </label>
      <label>Password * (min 6 characters)
        <input type="password" name="password" required minLength={6} value={form.password} onChange={handleChange} placeholder="••••••••" />
      </label>
      <label>I am a *
        <select name="role" required value={form.role} onChange={handleChange}>
          <option value="">Select role…</option>
          <option value="donor">Donor</option>
          <option value="ngo">NGO</option>
          <option value="volunteer">Volunteer</option>
        </select>
      </label>
      {error && <p className="form-error">{error}</p>}
      <button type="submit" className="btn primary login-submit">Create account</button>
      <p className="hint login-hint">NGO accounts must be verified by the admin before they can claim food.</p>
    </form>
  );
}
