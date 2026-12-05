import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { allowedPages } from "./roles.js";
import Brand from "./Brand.jsx";
import NotificationBell from "./NotificationBell.jsx";

const LABELS = { donor: "Donor", ngo: "NGO", volunteer: "Volunteer", admin: "Admin", dashboard: "Dashboard" };

export default function Header() {
  const { user, logout } = useAuth();
  const allowed = allowedPages(user.role);

  return (
    <header className="site-header">
      <Brand />

      <nav className="role-nav" aria-label="Choose your role">
        {Object.keys(LABELS)
          .filter((page) => allowed.includes(page))
          .map((page) => (
            <NavLink key={page} to={"/" + page} className="role-btn">{LABELS[page]}</NavLink>
          ))}
      </nav>

      <div className="header-right">
        <span className="logged-in-as">{user.name} ({user.role})</span>
        <NotificationBell />
        <button className="btn ghost small" onClick={logout}>Log out</button>
      </div>
    </header>
  );
}
