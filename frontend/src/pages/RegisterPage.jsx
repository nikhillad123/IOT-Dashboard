import "./RegisterPage.css";
import { useState } from "react";
import { registerUser } from "../services/auth.service.js";
import { useNavigate } from "react-router-dom";

function RegisterPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    async function handleRegister() {
        try {
            await registerUser(name, email, password);

            setMessage("Registration successful. Please login.");

            setTimeout(() => {
                navigate("/login");
            }, 1000);
        } catch (error) {
            setMessage(error.message || "Registration failed");
        }
    }

    return (
        <div className="login-page">
            <div className="login-card">
                <h2>Register</h2>

                <input
                    type="text"
                    placeholder="Enter name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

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

                <button onClick={handleRegister}>Register</button>

                {message && <p className="message">{message}</p>}

                <p className="switch-text">
                    Already have an account?{" "}
                    <span onClick={() => navigate("/login")}>Login</span>
                </p>
            </div>
        </div>
    );
}

export default RegisterPage;