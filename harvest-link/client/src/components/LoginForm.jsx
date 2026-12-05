import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import api from "../api/api.js";

// used for both the normal login and the admin login
export default function LoginForm({ admin = false }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      const res = await api.post("/auth/login", { email: email.trim(), password, admin });
      login(res.data); // App.jsx then redirects to this user's page
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <label>{admin ? "Admin email *" : "Email *"}
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)}
          placeholder={admin ? "admin@harvestlink.com" : "you@example.com"} />
      </label>
      <label>{admin ? "Admin password *" : "Password *"}
        <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••" />
      </label>
      {error && <p className="form-error">{error}</p>}
      <button type="submit" className="btn primary login-submit">{admin ? "Log in as Admin" : "Log in"}</button>
      <p className="hint login-hint">
        {admin
          ? "Default admin comes from your .env file (admin@harvestlink.com / admin123)."
          : <>Demo (after <code>npm run seed</code>): donor@demo.com / ngo@demo.com / volunteer@demo.com — password demo123</>}
      </p>
    </form>
  );
}
