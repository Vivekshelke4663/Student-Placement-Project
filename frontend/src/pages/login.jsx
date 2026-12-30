
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import "./login.css";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        if (email.trim() && password.trim()) {
            navigate("/dashboard");
        }
    };

    return (
        <div className="login-container">

            <div className="login-card">

                <div className="login-icon">🎓</div>

                <h1>Student Login</h1>

                <p>Welcome back! Login to your account</p>

                <form onSubmit={handleLogin}>

                    <label>Email Address</label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <div className="login-options">

                        <label>
                            <input type="checkbox" />
                            Remember me
                        </label>

                        <a href="#forgot">Forgot Password?</a>

                    </div>

                    <button type="submit">
                        Login
                    </button>

                </form>

                <div className="register-link">
                    Don't have an account?
                    <Link to="/register"> Register</Link>
                </div>

            </div>

        </div>
    );
}

export default Login;
