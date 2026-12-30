import { NavLink, useNavigate } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {
    const navigate = useNavigate();

    const menu = [
        { name: "Dashboard", path: "/admin-dashboard", icon: "▦" },
        { name: "Manage Users", path: "/admin/users", icon: "♙" },
        { name: "Manage Jobs", path: "/admin/jobs", icon: "▣" },
        { name: "Applications", path: "/admin/applications", icon: "▤" },
        { name: "Companies", path: "/admin/companies", icon: "▥" }
    ];

    const stats = [
        {
            title: "Total Users",
            count: 120,
            description: "Registered candidates",
            icon: "♙",
            color: "blue"
        },
        {
            title: "Total Jobs",
            count: 45,
            description: "Available job openings",
            icon: "▣",
            color: "purple"
        },
        {
            title: "Applications",
            count: 86,
            description: "Applications received",
            icon: "▤",
            color: "orange"
        },
        {
            title: "Companies",
            count: 18,
            description: "Registered companies",
            icon: "▥",
            color: "green"
        }
    ];

    const activities = [
        {
            title: "New User Registered",
            description: "A new candidate joined",
            date: "11 Dec 2026",
            status: "Completed",
            icon: "♙",
            color: "blue"
        },
        {
            title: "New Job Added",
            description: "A new job opening was created",
            date: "10 Dec 2026",
            status: "Completed",
            icon: "▣",
            color: "purple"
        },
        {
            title: "New Application Received",
            description: "Application is waiting for review",
            date: "09 Dec 2026",
            status: "Pending",
            icon: "▤",
            color: "orange"
        }
    ];

    return (
        <div className="admin-layout">

            {/* Sidebar */}
            <aside className="admin-sidebar">
                <div className="sidebar-brand">
                    <div className="sidebar-logo">JP</div>
                    <div>
                        <h2>JOB PORTAL</h2>
                        <span>ADMIN PANEL</span>
                    </div>
                </div>

                <div className="sidebar-menu">
                    <p className="menu-heading">MAIN MENU</p>

                    <nav>
                        <ul>
                            {menu.map((item) => (
                                <li key={item.path}>
                                    <NavLink
                                        to={item.path}
                                        end
                                        className={({ isActive }) =>
                                            isActive
                                                ? "admin-nav-link active"
                                                : "admin-nav-link"
                                        }
                                    >
                                        <span className="menu-icon">
                                            {item.icon}
                                        </span>
                                        {item.name}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                <div className="sidebar-bottom">
                    <div className="admin-mini-profile">
                        <div className="mini-avatar">A</div>
                        <div>
                            <h4>Administrator</h4>
                            <p>Super Admin</p>
                        </div>
                    </div>

                    <button
                        type="button"
                        className="logout-btn"
                        onClick={() => navigate("/admin-login")}
                    >
                        ↪ Logout
                    </button>
                </div>
            </aside>

            {/* Main Area */}
            <main className="admin-main">

                <header className="admin-navbar">
                    <div>
                        <h2>Admin Workspace</h2>
                        <p>Job Portal Management System</p>
                    </div>

                    <div className="navbar-admin">
                        <div className="admin-avatar">A</div>
                        <div>
                            <h4>Admin</h4>
                            <span>Administrator</span>
                        </div>
                    </div>
                </header>

                <div className="admin-content">

                    <div className="page-heading">
                        <div>
                            <h1>Dashboard Overview</h1>
                            <p>
                                Monitor users, jobs and applications
                                across your portal.
                            </p>
                        </div>

                        <span className="date-label">
                            {new Date().toLocaleDateString("en-GB", {
                                day: "numeric",
                                month: "long",
                                year: "numeric"
                            })}
                        </span>
                    </div>

                    {/* Statistics */}
                    <div className="admin-cards">
                        {stats.map((item) => (
                            <div className="admin-card" key={item.title}>
                                <div className="card-top">
                                    <span>{item.title}</span>
                                    <div className={`card-icon ${item.color}`}>
                                        {item.icon}
                                    </div>
                                </div>

                                <h2>{item.count}</h2>
                                <p>{item.description}</p>
                            </div>
                        ))}
                    </div>

                    {/* Quick Navigation */}
                    <section className="quick-section">
                        <h2>Quick Access</h2>

                        <div className="quick-links">
                            {menu.slice(1).map((item) => (
                                <NavLink
                                    key={item.path}
                                    to={item.path}
                                    className="quick-link"
                                >
                                    <span>{item.icon}</span>
                                    {item.name}
                                    <span className="quick-arrow">→</span>
                                </NavLink>
                            ))}
                        </div>
                    </section>

                    {/* Recent Activity */}
                    <section className="recent-section">
                        <div className="section-header">
                            <div>
                                <h2>Recent Activity</h2>
                                <p>Latest updates from your portal</p>
                            </div>

                            <button
                                type="button"
                                className="view-btn"
                                onClick={() => navigate("/admin/applications")}
                            >
                                View Applications →
                            </button>
                        </div>

                        <div className="table-wrapper">
                            <table>
                                <thead>
                                    <tr>
                                        <th>ACTIVITY</th>
                                        <th>DATE</th>
                                        <th>STATUS</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {activities.map((item) => (
                                        <tr key={item.title}>
                                            <td>
                                                <div className="activity-name">
                                                    <span
                                                        className={`activity-icon ${item.color}`}
                                                    >
                                                        {item.icon}
                                                    </span>

                                                    <div>
                                                        <strong>{item.title}</strong>
                                                        <p>{item.description}</p>
                                                    </div>
                                                </div>
                                            </td>

                                            <td>{item.date}</td>

                                            <td>
                                                <span
                                                    className={`status ${item.status.toLowerCase()}`}
                                                >
                                                    {item.status}
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <footer className="admin-footer">
                        © {new Date().getFullYear()} Job Portal Admin Panel.
                        All rights reserved.
                    </footer>

                </div>
            </main>
        </div>
    );
}

export default AdminDashboard;