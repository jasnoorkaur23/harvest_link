import { useState } from "react";
import { useNotifications } from "../context/NotificationContext.jsx";

export default function NotificationBell() {
  const { notifications, clearNotifications } = useNotifications();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button className="bell-btn" aria-haspopup="true" aria-expanded={open} onClick={() => setOpen(!open)}>
        🔔 <span className="bell-count">{notifications.length}</span>
      </button>

      {open && (
        <div className="notif-panel">
          <div className="notif-head">
            <span>Activity log</span>
            <button className="link-btn" onClick={clearNotifications}>Clear</button>
          </div>
          <ul className="notif-list">
            {notifications.length === 0 && <li className="empty-state">No activity yet.</li>}
            {notifications.map((n) => (
              <li key={n.id}>
                {n.message}
                <span className="n-time">{n.time}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
