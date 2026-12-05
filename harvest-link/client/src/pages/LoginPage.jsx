import { useState } from "react";
import Brand from "../components/Brand.jsx";
import LoginForm from "../components/LoginForm.jsx";
import RegisterForm from "../components/RegisterForm.jsx";

const TABS = [
  { key: "user", label: "Log in" },
  { key: "register", label: "Register" },
  { key: "admin", label: "Admin" }
];

export default function LoginPage() {
  const [tab, setTab] = useState("user");

  return (
    <div className="login-screen">
      <div className="login-box">
        <Brand className="login-brand" />

        <div className="login-tabs">
          {TABS.map((t) => (
            <button
              key={t.key}
              type="button"
              className={tab === t.key ? "login-tab active" : "login-tab"}
              onClick={() => setTab(t.key)}
            >
              {t.label}
            </button>
          ))}
        </div>

        {tab === "user" && <LoginForm key="user" />}
        {tab === "register" && <RegisterForm />}
        {tab === "admin" && <LoginForm key="admin" admin />}
      </div>
    </div>
  );
}
