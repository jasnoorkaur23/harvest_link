import { useState } from "react";
import { Outlet, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import Header from "./Header.jsx";
import Hero from "./Hero.jsx";

export default function Layout() {
  const { user } = useAuth();
  // pages call refreshStats() after changing data, so the numbers at the top update
  const [statsVersion, setStatsVersion] = useState(0);

  function refreshStats() {
    setStatsVersion((v) => v + 1);
  }

  if (!user) return <Navigate to="/login" replace />;

  return (
    <>
      <Header />
      <Hero version={statsVersion} />
      <main>
        <Outlet context={{ refreshStats }} />
      </main>
      <footer className="site-footer">
        <p>Harvest Link — React front end with a Node.js + Express + MongoDB backend, JWT login and Multer uploads.</p>
      </footer>
    </>
  );
}
