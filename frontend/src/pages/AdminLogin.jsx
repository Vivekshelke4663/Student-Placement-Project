
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";

function AdminLogin() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();

        if (email.trim() && password.trim()) {
            navigate("/admin-dashboard");
        }
    };

    return (
        <div className="admin-container">

            <div className="admin-box">

                {/* Left Section */}
                <div className="admin-brand">

                    <div className="brand-logo">JP</div>

                    <h1>JOB PORTAL</h1>

                    <div className="brand-line"></div>

                    <h2>Admin Panel</h2>

                    <p>
                        Manage your job portal platform,
                        monitor applications and manage
                        job opportunities efficiently.
                    </p>

                    <div className="brand-footer">
                        JOB PORTAL MANAGEMENT SYSTEM
                    </div>

                </div>

                {/* Right Section */}
                <div className="admin-form-section">

                    <div className="admin-form-content">

                        <span className="admin-tag">
                            ADMINISTRATOR
                        </span>

                        <h2>Welcome Back!</h2>

                        <p className="admin-subtitle">
                            Please login to your admin account.
                        </p>

                        <form onSubmit={handleLogin}>

                            <label>Admin Email</label>

                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                                required
                            />

                            <label>Password</label>

                            <input
                                type="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                                required
                            />

                            <button type="submit">
                                Sign In
                            </button>

                        </form>

                        <div className="admin-bottom">
                            Secure Admin Access
                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default AdminLogin;
