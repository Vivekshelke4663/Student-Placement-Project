
import "./Dashboard.css";

const jobs = [
    {
        company: "ABC Technologies",
        role: "Java Developer",
        location: "Pune",
        type: "Full Time",
        logo: "A",
        color: "blue"
    },
    {
        company: "XYZ Solutions",
        role: "Frontend Developer",
        location: "Mumbai",
        type: "Full Time",
        logo: "X",
        color: "purple"
    },
    {
        company: "Tech Innovations",
        role: "React Developer",
        location: "Bangalore",
        type: "Internship",
        logo: "T",
        color: "orange"
    }
];

function Dashboard() {
    return (
        <div className="dashboard">

            <aside className="sidebar">
                <div className="brand">
                    <div className="brand-icon">🎓</div>
                    <h2>Place<span>Mate</span></h2>
                </div>

                <p className="menu-label">MENU</p>

                <nav className="sidebar-menu">
                    <a href="/dashboard" className="active">▦ Dashboard</a>
                    <a href="/profile">♙ My Profile</a>
                    <a href="/jobs">▣ Job Openings</a>
                    <a href="/applications">▤ My Applications</a>
                </nav>

                <div className="sidebar-bottom">
                    <div className="help-box">
                        <h4>Need Help?</h4>
                        <p>Contact your placement team.</p>
                    </div>
                    <a href="/login" className="logout">↪ Logout</a>
                </div>
            </aside>

            <main className="dashboard-content">

                <header className="topbar">
                    <div>
                        <h1>Dashboard</h1>
                        <p>Here's what's happening with your placement journey.</p>
                    </div>

                    <div className="user-profile">
                        <div className="avatar">S</div>
                        <div>
                            <h4>Student Name</h4>
                            <span>Student Account</span>
                        </div>
                    </div>
                </header>

                <section className="welcome-banner">
                    <div>
                        <span className="welcome-label">YOUR FUTURE STARTS HERE</span>
                        <h2>Hello, Student! 👋</h2>
                        <p>
                            Discover opportunities, apply for jobs and
                            take the next step in your career.
                        </p>
                        <a href="/jobs" className="primary-btn">
                            Explore Opportunities →
                        </a>
                    </div>
                    <div className="welcome-art">🚀</div>
                </section>

                <section className="stats-grid">

                    <div className="stat-card">
                        <div className="stat-heading">
                            <span>Profile Completion</span>
                            <div className="stat-icon purple-icon">♙</div>
                        </div>
                        <h2>60%</h2>
                        <div className="progress-track">
                            <div className="progress-value"></div>
                        </div>
                        <small>Complete your profile</small>
                    </div>

                    <div className="stat-card">
                        <div className="stat-heading">
                            <span>Available Jobs</span>
                            <div className="stat-icon blue-icon">▣</div>
                        </div>
                        <h2>12</h2>
                        <small>Opportunities available</small>
                    </div>

                    <div className="stat-card">
                        <div className="stat-heading">
                            <span>Applied Jobs</span>
                            <div className="stat-icon orange-icon">➤</div>
                        </div>
                        <h2>05</h2>
                        <small>Applications submitted</small>
                    </div>

                    <div className="stat-card">
                        <div className="stat-heading">
                            <span>Selected Jobs</span>
                            <div className="stat-icon green-icon">✓</div>
                        </div>
                        <h2>02</h2>
                        <small>Selection progress</small>
                    </div>

                </section>

                <section className="jobs-section">
                    <div className="section-header">
                        <div>
                            <h2>Latest Job Opportunities</h2>
                            <p>Find your next career opportunity</p>
                        </div>
                        <a href="/jobs">View All →</a>
                    </div>

                    <div className="jobs-list">
                        {jobs.map((job, index) => (
                            <div className="job-card" key={index}>
                                <div className={`company-logo ${job.color}`}>
                                    {job.logo}
                                </div>

                                <div className="job-info">
                                    <h3>{job.role}</h3>
                                    <p>{job.company}</p>
                                    <div className="job-tags">
                                        <span>📍 {job.location}</span>
                                        <span>💼 {job.type}</span>
                                    </div>
                                </div>

                                <a href="/jobs" className="view-btn">
                                    View Details
                                </a>
                            </div>
                        ))}
                    </div>
                </section>

                <footer>
                    © 2026 PlaceMate Student Placement Portal
                    <span>Build Your Future With Us.</span>
                </footer>

            </main>
        </div>
    );
}

export default Dashboard;
