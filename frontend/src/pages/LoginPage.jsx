import { useState } from "react";
import { loginUser } from "../services/auth.service.js";
import { useNavigate } from "react-router-dom";

function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    async function handleLogin() {
        try {
            const data = await loginUser(email, password);

            if (data.success) {
              navigate("/dashboard");
            }
            
            console.log("Login success:", data);

            setMessage("Login successful");
        } catch (error) {
            console.log("Login failed:", error.message);

            setMessage(error.message || "Login failed");
        }
    }

    return (
        <div>
            <h2>Login</h2>

            <input
                type="email"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <br /><br />

            <input
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <br /><br />

            <button onClick={handleLogin}>Login</button>
            <p>{ message }</p>
        </div>
    );
}

export default LoginPage;