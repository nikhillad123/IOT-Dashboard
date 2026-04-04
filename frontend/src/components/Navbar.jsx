import "./Navbar.css";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { isAuthenticated, user } = useAuth();

  return (
    <div className="navbar">
      <h2 className="logo">
        IoT <span>Dashboard</span>
      </h2>

      <div className="nav-links">
        
        {/* Dashboard (only if logged in) */}
        {isAuthenticated && (
          <Link to="/dashboard">
            <button className="nav-btn">Dashboard</button>
          </Link>
        )}

        {/* ✅ ADMIN BUTTON (PUT HERE) */}
        {user?.role === "admin" && (
          <Link to="/admin">
            <button className="nav-btn">Admin</button>
          </Link>
        )}

        {/* Login (only if NOT logged in) */}
        {!isAuthenticated && (
          <Link to="/login">
            <button className="nav-btn">Login</button>
          </Link>
        )}

      </div>
    </div>
  );
}

export default Navbar;