import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./AdminManagement.css";

const menu = [
    { name: "Dashboard", path: "/admin-dashboard" },
    { name: "Manage Users", path: "/admin/users" },
    { name: "Manage Jobs", path: "/admin/jobs" },
    { name: "Applications", path: "/admin/applications" },
    { name: "Companies", path: "/admin/companies" }
];

function AdminManagement({
    title,
    description,
    columns,
    rows = [],
    emptyMessage
}) {
    const [search, setSearch] = useState("");

    const filteredRows = rows.filter((row) =>
        row.some((value) =>
            String(value ?? "")
                .toLowerCase()
                .includes(search.toLowerCase())
        )
    );

    return (
        <div className="am-layout">
            <aside className="am-sidebar">
                <h2>Admin Panel</h2>

                <nav>
                    {menu.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            className={({ isActive }) =>
                                isActive ? "am-link active" : "am-link"
                            }
                        >
                            {item.name}
                        </NavLink>
                    ))}
                </nav>

                <NavLink to="/admin-login" className="am-back">
                    Admin Login
                </NavLink>
            </aside>

            <main className="am-main">
                <header className="am-header">
                    <h1>{title}</h1>
                    <p>{description}</p>
                </header>

                <section className="am-panel">
                    <div className="am-toolbar">
                        <h3>Records ({filteredRows.length})</h3>

                        <input
                            type="search"
                            placeholder="Search records..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="am-table-wrap">
                        <table>
                            <thead>
                                <tr>
                                    {columns.map((column) => (
                                        <th key={column}>{column}</th>
                                    ))}
                                </tr>
                            </thead>

                            <tbody>
                                {filteredRows.length === 0 ? (
                                    <tr>
                                        <td
                                            colSpan={columns.length}
                                            className="am-empty"
                                        >
                                            {search
                                                ? "No matching records."
                                                : emptyMessage}
                                        </td>
                                    </tr>
                                ) : (
                                    filteredRows.map((row, index) => (
                                        <tr key={index}>
                                            {columns.map((column, i) => (
                                                <td key={column}>
                                                    {row[i] ?? "-"}
                                                </td>
                                            ))}
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </section>
            </main>
        </div>
    );
}

export default AdminManagement;