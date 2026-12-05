import { createContext, useContext, useState } from "react";

const NotificationContext = createContext(null);

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]); // activity log
  const [toasts, setToasts] = useState([]);               // small popups

  function addNotification(message) {
    const item = { id: Date.now() + Math.random(), message, time: new Date().toLocaleTimeString() };
    setNotifications((old) => [item, ...old]);
  }

  function clearNotifications() {
    setNotifications([]);
  }

  function showToast(message) {
    const id = Date.now() + Math.random();
    setToasts((old) => [...old, { id, message }]);
    setTimeout(() => {
      setToasts((old) => old.filter((t) => t.id !== id));
    }, 2600);
  }

  return (
    <NotificationContext.Provider value={{ notifications, addNotification, clearNotifications, showToast }}>
      {children}
      <div className="toast-host">
        {toasts.map((t) => (
          <div key={t.id} className="toast">{t.message}</div>
        ))}
      </div>
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  return useContext(NotificationContext);
}
