import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Landing from "../pages/landing/Landing";

export default function Protectedroute() {
  const { isAuthenticated } = useAuth();
  const { pathname } = useLocation();

  if (!isAuthenticated) {
    // Visitors who open the site root see the public landing page.
    // Any other protected address sends them to the login page.
    return pathname === "/" ? <Landing /> : <Navigate to="/login" replace />;
  }

  return <Outlet />;
}