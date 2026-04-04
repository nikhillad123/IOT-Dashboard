import "./LoginPage.css";
import { useState } from "react";
import { loginUser } from "../services/auth.service.js";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";


function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();
  const { setUser } = useAuth();

  async function handleLogin() {
    try {
      const data = await loginUser(email, password);

      if (data.success) {
        setUser(data.user);
        navigate("/dashboard");
      }

      setMessage("Login successful");
    } catch (error) {
      setMessage(error.message || "Login failed");
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <h2>Login</h2>

        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>

        {message && <p className="message">{message}</p>}

        <p className="switch-text">
          Not registered?{" "}
          <span onClick={() => navigate("/register")}>Register</span>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;