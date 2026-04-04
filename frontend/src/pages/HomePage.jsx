import Navbar from "../components/Navbar";
import { Link } from "react-router-dom";
import "./HomePage.css";

function Home() {
  const isLoggedIn = false;

  return (
    <div>
      <Navbar />

      <div className="home-container">

        {/* HERO */}
        <div className="hero">
          <div className="hero-badge">Full-Stack Project</div>
          <h1>IoT <span>Dashboard</span></h1>
          <p>
            A full-stack IoT device management system that lets users monitor,
            control, and manage devices in real-time — with secure authentication
            and role-based access control.
          </p>
          <div className="hero-actions">
            <Link to="/register">
              <button className="hero-btn">Get Started →</button>
            </Link>
          </div>
        </div>

        {/* FEATURES */}
        <div className="section">
          <div className="section-header">
            <div className="section-icon">⚡</div>
            <h2>Features</h2>
          </div>
          <ul className="feature-list">
            <li>Add, update, and delete IoT devices with a clean and intuitive interface, making device management simple and efficient.</li>
            <li>Instantly toggle device status (ON/OFF) to simulate real-time control over connected systems.</li>
            <li>Role-based access control (Admin, Operator, Viewer) to ensure secure and restricted actions based on user roles.</li>
            <li>Secure authentication using JWT stored in httpOnly cookies, protecting user sessions from common vulnerabilities.</li>
            <li>Optimized frontend state updates for a smooth experience without unnecessary API refetching.</li>
          </ul>
        </div>

        {/* TECH STACK */}
        <div className="section">
          <div className="section-header">
            <div className="section-icon">🛠</div>
            <h2>Tech Stack</h2>
          </div>
          <div className="tech-grid">
            <div className="tech-item">
              <strong>Node.js & Express.js</strong>
              <p>RESTful API with scalable architecture using controllers, routes, middleware, and utilities.</p>
            </div>
            <div className="tech-item">
              <strong>MongoDB & Mongoose</strong>
              <p>Flexible data models for users and devices with efficient CRUD and schema validation.</p>
            </div>
            <div className="tech-item">
              <strong>JWT Authentication</strong>
              <p>Secure auth using JSON Web Tokens stored in httpOnly cookies with proper session handling.</p>
            </div>
            <div className="tech-item">
              <strong>RBAC</strong>
              <p>Authorization logic for admin, operator, and viewer roles restricting access to sensitive actions.</p>
            </div>
            <div className="tech-item">
              <strong>React</strong>
              <p>Dynamic UI with component-based architecture, protected routes, and optimized state management.</p>
            </div>
            <div className="tech-item">
              <strong>API Integration</strong>
              <p>Frontend-backend connection using fetch with credentials for secure and reliable data flow.</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Home;