import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";
import Layout from "./components/Layout.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import DonorPage from "./pages/DonorPage.jsx";
import NgoPage from "./pages/NgoPage.jsx";
import VolunteerPage from "./pages/VolunteerPage.jsx";
import AdminPage from "./pages/AdminPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";

export default function App() {
  const { user, checking } = useAuth();

  // wait until the saved token has been checked
  if (checking) return <p className="empty-state">Loading…</p>;

  const home = user ? "/" + user.role : "/login";

  return (
    <Routes>
      <Route path="/login" element={user ? <Navigate to={home} replace /> : <LoginPage />} />

      <Route element={<Layout />}>
        <Route path="/donor" element={<ProtectedRoute role="donor"><DonorPage /></ProtectedRoute>} />
        <Route path="/ngo" element={<ProtectedRoute role="ngo"><NgoPage /></ProtectedRoute>} />
        <Route path="/volunteer" element={<ProtectedRoute role="volunteer"><VolunteerPage /></ProtectedRoute>} />
        <Route path="/admin" element={<ProtectedRoute role="admin"><AdminPage /></ProtectedRoute>} />
        <Route path="/dashboard" element={<ProtectedRoute role="dashboard"><DashboardPage /></ProtectedRoute>} />
      </Route>

      <Route path="*" element={<Navigate to={home} replace />} />
    </Routes>
  );
}
