
import { useState } from "react";
import "./JobOpenings.css";

const jobsData = [
    { id: 1, company: "TCS", role: "React Developer", location: "Pune", salary: "3-5 LPA", category: "Development", experience: "Fresher", skills: ["React", "JavaScript", "HTML", "CSS"] },
    { id: 2, company: "Infosys", role: "Java Developer", location: "Bangalore", salary: "3.5-6 LPA", category: "Development", experience: "Fresher", skills: ["Java", "SQL", "Spring Boot"] },
    { id: 3, company: "Wipro", role: "Web Developer", location: "Mumbai", salary: "3-4.5 LPA", category: "Development", experience: "Fresher", skills: ["HTML", "CSS", "JavaScript"] },
    { id: 4, company: "Capgemini", role: "Software Tester", location: "Pune", salary: "3-5 LPA", category: "Testing", experience: "Fresher", skills: ["Manual Testing", "SQL", "Selenium"] },
    { id: 5, company: "Accenture", role: "Python Developer", location: "Hyderabad", salary: "4-6 LPA", category: "Development", experience: "Fresher", skills: ["Python", "Django", "SQL"] },
    { id: 6, company: "Tech Mahindra", role: "UI/UX Designer", location: "Pune", salary: "3-4 LPA", category: "Design", experience: "Fresher", skills: ["Figma", "UI Design", "Wireframing"] },
    { id: 7, company: "HCLTech", role: "Frontend Developer", location: "Noida", salary: "3.5-5 LPA", category: "Development", experience: "Fresher", skills: ["React", "JavaScript", "CSS"] },
    { id: 8, company: "Cognizant", role: "Programmer Analyst", location: "Pune", salary: "4-5.5 LPA", category: "Development", experience: "Fresher", skills: ["Java", "SQL", "JavaScript"] },
    { id: 9, company: "IBM", role: "Application Developer", location: "Bangalore", salary: "4-6 LPA", category: "Development", experience: "Fresher", skills: ["Java", "React", "Cloud"] },
    { id: 10, company: "Deloitte", role: "Data Analyst", location: "Mumbai", salary: "4-6 LPA", category: "Analytics", experience: "Fresher", skills: ["Python", "Excel", "SQL"] },
    { id: 11, company: "LTIMindtree", role: "Java Developer", location: "Pune", salary: "3.5-5 LPA", category: "Development", experience: "Fresher", skills: ["Java", "Spring Boot", "SQL"] },
    { id: 12, company: "Persistent Systems", role: "Software Engineer", location: "Pune", salary: "4-6 LPA", category: "Development", experience: "Fresher", skills: ["C++", "Java", "DSA"] },
    { id: 13, company: "Google", role: "Software Engineer", location: "Bangalore", salary: "8-12 LPA", category: "Development", experience: "Fresher", skills: ["Python", "Java", "DSA"] },
    { id: 14, company: "Microsoft", role: "Frontend Engineer", location: "Hyderabad", salary: "8-12 LPA", category: "Development", experience: "Fresher", skills: ["React", "TypeScript", "JavaScript"] },
    { id: 15, company: "Amazon", role: "Cloud Support Associate", location: "Bangalore", salary: "5-7 LPA", category: "Cloud", experience: "Fresher", skills: ["AWS", "Linux", "Networking"] },
    { id: 16, company: "Zoho", role: "Web Developer", location: "Chennai", salary: "3-5 LPA", category: "Development", experience: "Fresher", skills: ["HTML", "CSS", "JavaScript"] },
    { id: 17, company: "Adobe", role: "UI Developer", location: "Noida", salary: "5-8 LPA", category: "Development", experience: "Fresher", skills: ["React", "CSS", "JavaScript"] },
    { id: 18, company: "Freshworks", role: "Software Developer", location: "Chennai", salary: "4-6 LPA", category: "Development", experience: "Fresher", skills: ["JavaScript", "React", "Node.js"] }
];

function JobOpenings() {
    const [search, setSearch] = useState("");
    const [location, setLocation] = useState("All Locations");
    const [category, setCategory] = useState("All Categories");
    const [appliedJobs, setAppliedJobs] = useState([]);

    const handleApply = (id) => {
        if (appliedJobs.includes(id)) return;

        setAppliedJobs(prev => [...prev, id]);
        alert("Application submitted successfully!");
    };

    const filteredJobs = jobsData.filter(job => {
        const value = search.toLowerCase();

        const matchSearch =
            job.role.toLowerCase().includes(value) ||
            job.company.toLowerCase().includes(value) ||
            job.skills.some(skill => skill.toLowerCase().includes(value));

        const matchLocation =
            location === "All Locations" || job.location === location;

        const matchCategory =
            category === "All Categories" || job.category === category;

        return matchSearch && matchLocation && matchCategory;
    });

    return (
        <div className="job-portal">

            <div className="jp-topbar">
                <div>
                    <span className="jp-eyebrow">PLACEMENT CELL / CAREERS</span>
                    <h1>Explore Job Opportunities</h1>
                    <p>Find the right opportunity to build your professional future.</p>
                </div>
                <div className="jp-top-icon">💼</div>
            </div>

            <div className="jp-summary">
                <div className="jp-summary-card">
                    <span className="jp-summary-icon">▤</span>
                    <div>
                        <p>Total Opportunities</p>
                        <h2>{jobsData.length}</h2>
                    </div>
                </div>

                <div className="jp-summary-card">
                    <span className="jp-summary-icon green">✓</span>
                    <div>
                        <p>Applications Sent</p>
                        <h2>{appliedJobs.length}</h2>
                    </div>
                </div>

                <div className="jp-summary-card">
                    <span className="jp-summary-icon orange">◷</span>
                    <div>
                        <p>Remaining Jobs</p>
                        <h2>{jobsData.length - appliedJobs.length}</h2>
                    </div>
                </div>
            </div>

            <section className="jp-search-panel">
                <div className="jp-section-heading">
                    <div>
                        <h2>Search Opportunities</h2>
                        <p>Use the filters below to find suitable positions.</p>
                    </div>
                </div>

                <div className="jp-search-controls">
                    <div className="jp-search-input">
                        <span>⌕</span>
                        <input
                            type="text"
                            placeholder="Search by job title, company or skills"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>

                    <select
                        value={location}
                        onChange={e => setLocation(e.target.value)}
                    >
                        <option>All Locations</option>
                        <option>Pune</option>
                        <option>Mumbai</option>
                        <option>Bangalore</option>
                        <option>Hyderabad</option>
                        <option>Noida</option>
                        <option>Chennai</option>
                    </select>

                    <select
                        value={category}
                        onChange={e => setCategory(e.target.value)}
                    >
                        <option>All Categories</option>
                        <option>Development</option>
                        <option>Testing</option>
                        <option>Design</option>
                        <option>Analytics</option>
                        <option>Cloud</option>
                    </select>
                </div>
            </section>

            <div className="jp-results-heading">
                <div>
                    <h2>Available Positions</h2>
                    <p>Explore opportunities from leading companies.</p>
                </div>
                <span>{filteredJobs.length} RESULTS</span>
            </div>

            <div className="jp-job-grid">
                {filteredJobs.length > 0 ? (
                    filteredJobs.map(job => {
                        const applied = appliedJobs.includes(job.id);

                        return (
                            <article className="jp-job-card" key={job.id}>
                                <div className="jp-card-heading">
                                    <div className="jp-company-logo">
                                        {job.company.charAt(0)}
                                    </div>

                                    <div className="jp-company-info">
                                        <h3>{job.role}</h3>
                                        <p>{job.company}</p>
                                    </div>

                                    <span className="jp-category">
                                        {job.category}
                                    </span>
                                </div>

                                <div className="jp-job-meta">
                                    <div>
                                        <span>LOCATION</span>
                                        <strong>⌖ {job.location}</strong>
                                    </div>
                                    <div>
                                        <span>ANNUAL PACKAGE</span>
                                        <strong>₹ {job.salary}</strong>
                                    </div>
                                    <div>
                                        <span>EXPERIENCE</span>
                                        <strong>{job.experience}</strong>
                                    </div>
                                </div>

                                <div className="jp-skills-heading">
                                    Required Skills
                                </div>

                                <div className="jp-skills">
                                    {job.skills.map((skill, index) => (
                                        <span key={index}>{skill}</span>
                                    ))}
                                </div>

                                <div className="jp-card-footer">
                                    <span className="jp-fulltime">
                                        ● Full Time
                                    </span>

                                    <button
                                        className={applied ? "jp-applied" : "jp-apply"}
                                        onClick={() => handleApply(job.id)}
                                        disabled={applied}
                                    >
                                        {applied ? "✓ Applied" : "Apply Now →"}
                                    </button>
                                </div>
                            </article>
                        );
                    })
                ) : (
                    <div className="jp-empty">
                        <div>⌕</div>
                        <h3>No opportunities found</h3>
                        <p>Try a different search term or update your filters.</p>
                        <button onClick={() => {
                            setSearch("");
                            setLocation("All Locations");
                            setCategory("All Categories");
                        }}>
                            Reset Filters
                        </button>
                    </div>
                )}
            </div>

        </div>
    );
}

export default JobOpenings;
