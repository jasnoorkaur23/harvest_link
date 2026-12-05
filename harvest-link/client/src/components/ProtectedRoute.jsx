import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import { allowedPages } from "./roles.js";

export default function ProtectedRoute({ role, children }) {
  const { user } = useAuth();

  if (!user) return <Navigate to="/login" replace />;
  if (!allowedPages(user.role).includes(role)) return <Navigate to={"/" + user.role} replace />;

  return children;
}
