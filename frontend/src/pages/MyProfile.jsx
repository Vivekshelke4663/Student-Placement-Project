
import { useState } from "react";
import "./MyProfile.css";

const getSavedProfile = () => {
    try {
        return JSON.parse(localStorage.getItem("studentProfile")) || {};
    } catch {
        return {};
    }
};

const defaultStudent = {
    name: "Student Name",
    email: "student@gmail.com",
    mobile: "",
    sscSchool: "",
    sscBoard: "",
    sscYear: "",
    sscPercentage: "",
    hscCollege: "",
    hscBoard: "",
    hscYear: "",
    hscPercentage: "",
    graduationCourse: "",
    graduationCollege: "",
    graduationUniversity: "",
    graduationYear: "",
    graduationPercentage: "",
    pgCourse: "",
    pgCollege: "",
    pgUniversity: "",
    pgYear: "",
    pgPercentage: "",
    skills: ""
};

function MyProfile() {
    const [savedProfile, setSavedProfile] = useState(getSavedProfile);

    const [student, setStudent] = useState({
        ...defaultStudent,
        ...savedProfile
    });

    const [edit, setEdit] = useState(false);
    const [photo, setPhoto] = useState(savedProfile.photo || "");
    const [resumeName, setResumeName] = useState(savedProfile.resumeName || "");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setStudent((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const handlePhoto = (e) => {
        const file = e.target.files[0];

        if (file) {
            const reader = new FileReader();

            reader.onload = () => {
                setPhoto(reader.result);
            };

            reader.readAsDataURL(file);
        }
    };

    const handleResume = (e) => {
        const file = e.target.files[0];

        if (file && file.type === "application/pdf") {
            setResumeName(file.name);
        } else if (file) {
            alert("Please upload PDF file only.");
            e.target.value = "";
        }
    };

    const handleSave = (e) => {
        e.preventDefault();

        const profileData = {
            ...student,
            photo,
            resumeName
        };

        try {
            localStorage.setItem(
                "studentProfile",
                JSON.stringify(profileData)
            );

            setSavedProfile(profileData);
            setEdit(false);
            alert("Profile saved successfully!");
        } catch {
            alert("Unable to save profile. Please try a smaller photo.");
        }
    };

    const handleCancel = () => {
        setStudent({
            ...defaultStudent,
            ...savedProfile
        });

        setPhoto(savedProfile.photo || "");
        setResumeName(savedProfile.resumeName || "");
        setEdit(false);
    };

    return (
        <div className="profile-container">

            {/* Page Heading */}

            <div className="profile-heading">
                <div>
                    <span className="profile-eyebrow">STUDENT PORTAL</span>
                    <h1>My Profile</h1>
                    <p>Manage your personal information and academic details.</p>
                </div>

                {!edit && (
                    <button
                        type="button"
                        className="profile-edit-btn"
                        onClick={() => setEdit(true)}
                    >
                        ✎ Edit Profile
                    </button>
                )}
            </div>

            <form onSubmit={handleSave}>

                {/* Profile Header */}

                <div className="profile-hero">

                    <div className="hero-profile">

                        <div className="hero-photo">
                            {photo ? (
                                <img src={photo} alt="Student" />
                            ) : (
                                <span>👤</span>
                            )}
                        </div>

                        <div className="hero-details">
                            <span className="hero-label">STUDENT ACCOUNT</span>

                            <h2>{student.name || "Student Name"}</h2>

                            <p>{student.graduationCourse || "Student Profile"}</p>

                            <span className="active-status">
                                <span className="status-dot"></span>
                                Active Student
                            </span>
                        </div>

                    </div>

                    {edit && (
                        <label className="hero-photo-btn">
                            Change Photo
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handlePhoto}
                                hidden
                            />
                        </label>
                    )}

                </div>

                <div className="profile-content">

                    {/* Personal Information */}

                    <section className="profile-card full-width-card">

                        <div className="card-heading">
                            <div className="heading-icon">01</div>
                            <div>
                                <h3>Personal Information</h3>
                                <p>Your personal contact details</p>
                            </div>
                        </div>

                        <div className="profile-fields">

                            <div className="profile-field">
                                <label>Full Name</label>
                                <input
                                    name="name"
                                    value={student.name}
                                    onChange={handleChange}
                                    disabled={!edit}
                                    placeholder="Enter full name"
                                />
                            </div>

                            <div className="profile-field">
                                <label>Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={student.email}
                                    onChange={handleChange}
                                    disabled={!edit}
                                    placeholder="Enter email address"
                                />
                            </div>

                            <div className="profile-field">
                                <label>Mobile Number</label>
                                <input
                                    type="tel"
                                    name="mobile"
                                    value={student.mobile}
                                    onChange={handleChange}
                                    disabled={!edit}
                                    placeholder="Enter mobile number"
                                />
                            </div>

                        </div>
                    </section>

                    {/* Academic Information */}

                    <section className="profile-card full-width-card">

                        <div className="card-heading">
                            <div className="heading-icon">02</div>
                            <div>
                                <h3>Academic Information</h3>
                                <p>Your complete educational qualifications</p>
                            </div>
                        </div>

                        {/* 10th */}

                        <div className="education-block">
                            <h4>10th Standard (SSC)</h4>

                            <div className="profile-fields">

                                <div className="profile-field">
                                    <label>School Name</label>
                                    <input
                                        name="sscSchool"
                                        value={student.sscSchool}
                                        onChange={handleChange}
                                        disabled={!edit}
                                        placeholder="Enter school name"
                                    />
                                </div>

                                <div className="profile-field">
                                    <label>Board</label>
                                    <input
                                        name="sscBoard"
                                        value={student.sscBoard}
                                        onChange={handleChange}
                                        disabled={!edit}
                                        placeholder="Maharashtra Board"
                                    />
                                </div>

                                <div className="profile-field">
                                    <label>Passing Year</label>
                                    <input
                                        type="number"
                                        name="sscYear"
                                        value={student.sscYear}
                                        onChange={handleChange}
                                        disabled={!edit}
                                        placeholder="Enter passing year"
                                    />
                                </div>

                                <div className="profile-field">
                                    <label>Percentage / CGPA</label>
                                    <input
                                        name="sscPercentage"
                                        value={student.sscPercentage}
                                        onChange={handleChange}
                                        disabled={!edit}
                                        placeholder="Enter percentage or CGPA"
                                    />
                                </div>

                            </div>
                        </div>

                        {/* 12th */}

                        <div className="education-block">
                            <h4>12th Standard (HSC)</h4>

                            <div className="profile-fields">

                                <div className="profile-field">
                                    <label>College Name</label>
                                    <input
                                        name="hscCollege"
                                        value={student.hscCollege}
                                        onChange={handleChange}
                                        disabled={!edit}
                                        placeholder="Enter college name"
                                    />
                                </div>

                                <div className="profile-field">
                                    <label>Board</label>
                                    <input
                                        name="hscBoard"
                                        value={student.hscBoard}
                                        onChange={handleChange}
                                        disabled={!edit}
                                        placeholder="Maharashtra Board"
                                    />
                                </div>

                                <div className="profile-field">
                                    <label>Passing Year</label>
                                    <input
                                        type="number"
                                        name="hscYear"
                                        value={student.hscYear}
                                        onChange={handleChange}
                                        disabled={!edit}
                                        placeholder="Enter passing year"
                                    />
                                </div>

                                <div className="profile-field">
                                    <label>Percentage / CGPA</label>
                                    <input
                                        name="hscPercentage"
                                        value={student.hscPercentage}
                                        onChange={handleChange}
                                        disabled={!edit}
                                        placeholder="Enter percentage or CGPA"
                                    />
                                </div>

                            </div>
                        </div>

                        {/* Graduation */}

                        <div className="education-block">
                            <h4>Graduation</h4>

                            <div className="profile-fields">

                                <div className="profile-field">
                                    <label>Degree / Course</label>
                                    <input
                                        name="graduationCourse"
                                        value={student.graduationCourse}
                                        onChange={handleChange}
                                        disabled={!edit}
                                        placeholder="BCA, BSc, BE, BTech"
                                    />
                                </div>

                                <div className="profile-field">
                                    <label>College Name</label>
                                    <input
                                        name="graduationCollege"
                                        value={student.graduationCollege}
                                        onChange={handleChange}
                                        disabled={!edit}
                                        placeholder="Enter college name"
                                    />
                                </div>

                                <div className="profile-field">
                                    <label>University</label>
                                    <input
                                        name="graduationUniversity"
                                        value={student.graduationUniversity}
                                        onChange={handleChange}
                                        disabled={!edit}
                                        placeholder="Enter university"
                                    />
                                </div>

                                <div className="profile-field">
                                    <label>Passing Year</label>
                                    <input
                                        type="number"
                                        name="graduationYear"
                                        value={student.graduationYear}
                                        onChange={handleChange}
                                        disabled={!edit}
                                        placeholder="Enter passing year"
                                    />
                                </div>

                                <div className="profile-field">
                                    <label>Percentage / CGPA</label>
                                    <input
                                        name="graduationPercentage"
                                        value={student.graduationPercentage}
                                        onChange={handleChange}
                                        disabled={!edit}
                                        placeholder="Enter percentage or CGPA"
                                    />
                                </div>

                            </div>
                        </div>

                        {/* Post Graduation */}

                        <div className="education-block">
                            <h4>
                                Post Graduation
                                <span className="optional-label">Optional</span>
                            </h4>

                            <div className="profile-fields">

                                <div className="profile-field">
                                    <label>Degree / Course</label>
                                    <input
                                        name="pgCourse"
                                        value={student.pgCourse}
                                        onChange={handleChange}
                                        disabled={!edit}
                                        placeholder="MCA, MSc, MTech"
                                    />
                                </div>

                                <div className="profile-field">
                                    <label>College Name</label>
                                    <input
                                        name="pgCollege"
                                        value={student.pgCollege}
                                        onChange={handleChange}
                                        disabled={!edit}
                                        placeholder="Enter college name"
                                    />
                                </div>

                                <div className="profile-field">
                                    <label>University</label>
                                    <input
                                        name="pgUniversity"
                                        value={student.pgUniversity}
                                        onChange={handleChange}
                                        disabled={!edit}
                                        placeholder="Enter university"
                                    />
                                </div>

                                <div className="profile-field">
                                    <label>Passing Year</label>
                                    <input
                                        type="number"
                                        name="pgYear"
                                        value={student.pgYear}
                                        onChange={handleChange}
                                        disabled={!edit}
                                        placeholder="Enter passing year"
                                    />
                                </div>

                                <div className="profile-field">
                                    <label>Percentage / CGPA</label>
                                    <input
                                        name="pgPercentage"
                                        value={student.pgPercentage}
                                        onChange={handleChange}
                                        disabled={!edit}
                                        placeholder="Enter percentage or CGPA"
                                    />
                                </div>

                            </div>
                        </div>

                    </section>

                    {/* Skills */}

                    <section className="profile-card full-width-card">

                        <div className="card-heading">
                            <div className="heading-icon">03</div>
                            <div>
                                <h3>Skills & Expertise</h3>
                                <p>Your technical and professional skills</p>
                            </div>
                        </div>

                        <div className="profile-field">
                            <label>Your Skills</label>
                            <textarea
                                name="skills"
                                value={student.skills}
                                onChange={handleChange}
                                disabled={!edit}
                                placeholder="Example: Java, C, React, HTML, CSS"
                                rows="4"
                            />
                        </div>

                    </section>

                    {/* Resume */}

                    <section className="profile-card full-width-card">

                        <div className="card-heading">
                            <div className="heading-icon">04</div>
                            <div>
                                <h3>Resume</h3>
                                <p>Upload your latest resume in PDF format</p>
                            </div>
                        </div>

                        <div className="resume-box">

                            <div className="resume-file-icon">PDF</div>

                            <div className="resume-details">
                                <strong>
                                    {resumeName || "No resume uploaded"}
                                </strong>
                                <p>PDF document only</p>
                            </div>

                            {edit && (
                                <label className="resume-button">
                                    Upload Resume
                                    <input
                                        type="file"
                                        accept=".pdf,application/pdf"
                                        onChange={handleResume}
                                        hidden
                                    />
                                </label>
                            )}

                        </div>

                    </section>

                </div>

                {/* Save and Cancel */}

                <div className="profile-save-area">

                    {edit ? (
                        <>
                            <button
                                type="button"
                                className="cancel-button"
                                onClick={handleCancel}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="profile-save-btn"
                            >
                                ✓ Save Profile
                            </button>
                        </>
                    ) : (
                        <button
                            type="button"
                            className="profile-save-btn"
                            disabled
                        >
                            ✓ Profile Saved
                        </button>
                    )}

                </div>

            </form>
        </div>
    );
}

export default MyProfile;
