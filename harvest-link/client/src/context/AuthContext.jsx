import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/api.js";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(Boolean(sessionStorage.getItem("token")));

  function login(data) {
    sessionStorage.setItem("token", data.token);
    setUser(data.user);
  }

  function logout() {
    sessionStorage.removeItem("token");
    setUser(null);
  }

  useEffect(() => {
    window.addEventListener("session-expired", logout);

    // restore the session after a page refresh
    if (sessionStorage.getItem("token")) {
      api.get("/auth/me")
        .then((res) => setUser(res.data.user))
        .catch(() => logout())
        .finally(() => setChecking(false));
    }

    return () => window.removeEventListener("session-expired", logout);
  }, []);

  return (
    <AuthContext.Provider value={{ user, checking, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
