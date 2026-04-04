import "./Navbar.css";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {

    const { isAuthenticated } = useAuth();

    return (
        <div className="navbar">
            <h2 className="logo">
                IoT <span>Dashboard</span>
            </h2>

            <div className="nav-links">
                {isAuthenticated ? (
                    <Link to="/dashboard">
                        <button className="nav-btn">Dashboard</button>
                    </Link>
                ) : (
                    <Link to="/login">
                        <button className="nav-btn">Login</button>
                    </Link>
                )}
            </div>
        </div>
    );
}

export default Navbar;