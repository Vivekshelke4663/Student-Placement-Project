
import React, { useState } from "react";
import "./MyApplications.css";

function MyApplications() {
    const [applications, setApplications] = useState([
        {
            id: 1,
            company: "TCS",
            role: "Software Developer",
            date: "10 Dec 2026",
            status: "Applied",
            location: "Pune",
            type: "Full Time",
        },
        {
            id: 2,
            company: "Infosys",
            role: "Web Developer",
            date: "08 Dec 2026",
            status: "Under Review",
            location: "Bangalore",
            type: "Full Time",
        },
        {
            id: 3,
            company: "Wipro",
            role: "Frontend Developer",
            date: "05 Dec 2026",
            status: "Selected",
            location: "Mumbai",
            type: "Full Time",
        },
        {
            id: 4,
            company: "Accenture",
            role: "Java Developer",
            date: "02 Dec 2026",
            status: "Rejected",
            location: "Pune",
            type: "Full Time",
        },
    ]);

    const [activeFilter, setActiveFilter] = useState("All");
    const [search, setSearch] = useState("");
    const [selectedApp, setSelectedApp] = useState(null);

    const filters = ["All", "Applied", "Under Review", "Selected", "Rejected"];

    const filteredApplications = applications.filter((app) => {
        const matchesFilter =
            activeFilter === "All" || app.status === activeFilter;

        const matchesSearch =
            app.company.toLowerCase().includes(search.toLowerCase()) ||
            app.role.toLowerCase().includes(search.toLowerCase());

        return matchesFilter && matchesSearch;
    });

    const getStatusClass = (status) => {
        switch (status) {
            case "Applied":
                return "applied";
            case "Under Review":
                return "review";
            case "Selected":
                return "selected";
            case "Rejected":
                return "rejected";
            default:
                return "";
        }
    };

    const stats = [
        {
            title: "Total Applications",
            value: applications.length,
            icon: "📄",
            color: "",
        },
        {
            title: "Under Review",
            value: applications.filter((app) => app.status === "Under Review").length,
            icon: "⏳",
            color: "orange",
        },
        {
            title: "Selected",
            value: applications.filter((app) => app.status === "Selected").length,
            icon: "✓",
            color: "green",
        },
        {
            title: "Rejected",
            value: applications.filter((app) => app.status === "Rejected").length,
            icon: "✕",
            color: "red",
        },
    ];

    return (
        <div className="my-applications">
            <div className="ma-header">
                <div>
                    <p className="ma-eyebrow">PLACEMENT PORTAL</p>
                    <h1>My Applications</h1>
                    <p>Track and manage all your job applications in one place.</p>
                </div>

                <div className="ma-header-icon">📋</div>
            </div>

            <div className="ma-stats">
                {stats.map((stat, index) => (
                    <div className="ma-stat-card" key={index}>
                        <div className={`ma-stat-icon ${stat.color}`}>
                            {stat.icon}
                        </div>
                        <div>
                            <p>{stat.title}</p>
                            <h2>{stat.value}</h2>
                        </div>
                    </div>
                ))}
            </div>

            <div className="ma-panel">
                <div className="ma-panel-header">
                    <div>
                        <h2>Application History</h2>
                        <p>View your application status and details.</p>
                    </div>

                    <input
                        className="ma-search"
                        type="text"
                        placeholder="Search company or role..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="ma-filters">
                    {filters.map((filter) => (
                        <button
                            key={filter}
                            className={`ma-filter-btn ${activeFilter === filter ? "active" : ""
                                }`}
                            onClick={() => setActiveFilter(filter)}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                <div className="ma-table-wrapper">
                    <table className="ma-table">
                        <thead>
                            <tr>
                                <th>Company</th>
                                <th>Job Role</th>
                                <th>Applied Date</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredApplications.length > 0 ? (
                                filteredApplications.map((app) => (
                                    <tr key={app.id}>
                                        <td>
                                            <div className="ma-company">
                                                <strong>{app.company}</strong>
                                            </div>
                                        </td>

                                        <td>
                                            <span className="ma-role">{app.role}</span>
                                        </td>

                                        <td>{app.date}</td>

                                        <td>
                                            <span className={`ma-status ${getStatusClass(app.status)}`}>
                                                {app.status}
                                            </span>
                                        </td>

                                        <td>
                                            <button
                                                className="ma-view-btn"
                                                onClick={() => setSelectedApp(app)}
                                            >
                                                View Details
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="5">
                                        <div className="ma-empty">
                                            <h3>No applications found</h3>
                                            <p>Try changing your search or filter.</p>
                                        </div>
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="ma-footer">
                    Showing {filteredApplications.length} of {applications.length} applications
                </div>
            </div>

            {selectedApp && (
                <div
                    className="ma-modal-overlay"
                    onClick={() => setSelectedApp(null)}
                >
                    <div
                        className="ma-modal"
                        onClick={(e) => e.stopPropagation()}
                    >
                        <button
                            className="ma-close-btn"
                            onClick={() => setSelectedApp(null)}
                        >
                            ×
                        </button>

                        <h2>Application Details</h2>
                        <p><strong>Company:</strong> {selectedApp.company}</p>
                        <p><strong>Job Role:</strong> {selectedApp.role}</p>
                        <p><strong>Applied Date:</strong> {selectedApp.date}</p>
                        <p><strong>Location:</strong> {selectedApp.location}</p>
                        <p><strong>Job Type:</strong> {selectedApp.type}</p>
                        <p>
                            <strong>Status:</strong>{" "}
                            <span className={`ma-status ${getStatusClass(selectedApp.status)}`}>
                                {selectedApp.status}
                            </span>
                        </p>

                        <button
                            className="ma-view-btn"
                            onClick={() => setSelectedApp(null)}
                        >
                            Close
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default MyApplications;
