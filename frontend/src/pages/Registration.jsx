
import { useState } from "react";
import "../App.css";

function Registration() {
    const [form, setForm] = useState({
        registrationNumber: "",
        firstName: "",
        lastName: "",
        dob: "",
        location: "",

        email: "",
        contact: "",
        password: "",
        confirmPassword: "",

        tenthBoard: "",
        tenthYear: "",
        tenthPercentage: "",

        twelfthBoard: "",
        twelfthYear: "",
        twelfthPercentage: "",

        collegeName: "",
        universityName: "",
        degree: "",
        branch: "",
        cgpa: "",
        graduationYear: "",

        pgCollege: "",
        pgDegree: "",
        specialization: "",
        pgCgpa: "",

        qualificationName: "",
        instituteName: "",
        additionalDetails: "",

        experienceType: "Fresher",
        industryType: "",
        companyName: "",
        experienceYears: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (form.password !== form.confirmPassword) {
            alert("Password and Confirm Password do not match!");
            return;
        }

        console.log("Registration Data:", form);
        alert("Registration Submitted Successfully!");
    };

    return (
        <div className="registration-container">
            <div className="registration-card">

                <div className="form-header">
                    <h1>Student Registration</h1>
                    <p>Student Placement Portal</p>
                    <span>Create your account and start your career journey</span>
                </div>
                <form onSubmit={handleSubmit}>

                    {/* 01 PERSONAL DETAILS */}
                    <section className="form-section">
                        <h2>01. Personal Details</h2>

                        <div className="form-grid">
                            <input name="registrationNumber" placeholder="Registration Number" onChange={handleChange} required />

                            <input name="firstName" placeholder="First Name" onChange={handleChange} required />

                            <input name="lastName" placeholder="Last Name" onChange={handleChange} required />

                            <div className="form-field">
                                <label>Date of Birth</label>
                                <input type="date" name="dob" onChange={handleChange} required />
                            </div>

                            <input name="location" placeholder="Current Location" onChange={handleChange} required />
                        </div>
                    </section>

                    {/* 02 CONTACT & LOGIN */}
                    <section className="form-section">
                        <h2>02. Contact & Login Details</h2>

                        <div className="form-grid">
                            <input type="email" name="email" placeholder="Email Address" onChange={handleChange} required />

                            <input type="tel" name="contact" placeholder="Contact Number" onChange={handleChange} required />

                            <input type="password" name="password" placeholder="Create Password" onChange={handleChange} required />

                            <input type="password" name="confirmPassword" placeholder="Confirm Password" onChange={handleChange} required />
                        </div>
                    </section>

                    {/* 03 EDUCATION DETAILS */}
                    <section className="form-section">
                        <h2>03. Education Details</h2>

                        <h3>10th Standard</h3>
                        <div className="form-grid">
                            <input name="tenthBoard" placeholder="Board Name" onChange={handleChange} required />

                            <input type="number" name="tenthYear" placeholder="Passing Year" onChange={handleChange} required />

                            <input type="number" step="0.01" name="tenthPercentage" placeholder="Percentage (%)" onChange={handleChange} required />
                        </div>

                        <h3>12th Standard</h3>
                        <div className="form-grid">
                            <input name="twelfthBoard" placeholder="Board Name" onChange={handleChange} />

                            <input type="number" name="twelfthYear" placeholder="Passing Year" onChange={handleChange} />

                            <input type="number" step="0.01" name="twelfthPercentage" placeholder="Percentage (%)" onChange={handleChange} />
                        </div>

                        <h3>Graduation Details</h3>
                        <div className="form-grid">
                            <input name="collegeName" placeholder="College Name" onChange={handleChange} required />

                            <input name="universityName" placeholder="University Name" onChange={handleChange} required />

                            <select name="degree" onChange={handleChange} required>
                                <option value="">Select Degree</option>
                                <option value="BSc">BSc</option>
                                <option value="BCA">BCA</option>
                                <option value="BTech">BTech</option>
                                <option value="BE">BE</option>
                                <option value="BCom">BCom</option>
                                <option value="BA">BA</option>
                                <option value="Other">Other</option>
                            </select>

                            <input name="branch" placeholder="Branch (Computer, IT etc.)" onChange={handleChange} required />

                            <input type="number" step="0.01" name="cgpa" placeholder="CGPA" onChange={handleChange} required />

                            <input type="number" name="graduationYear" placeholder="Passing Year" onChange={handleChange} required />
                        </div>

                        <h3>Post Graduation Details (Optional)</h3>
                        <div className="form-grid">
                            <input name="pgCollege" placeholder="College Name" onChange={handleChange} />

                            <input name="pgDegree" placeholder="Degree (MCA, MBA etc.)" onChange={handleChange} />

                            <input name="specialization" placeholder="Specialization" onChange={handleChange} />

                            <input type="number" step="0.01" name="pgCgpa" placeholder="CGPA" onChange={handleChange} />
                        </div>

                        <h3>Other Qualifications (Optional)</h3>
                        <div className="form-grid">
                            <input name="qualificationName" placeholder="Qualification Name" onChange={handleChange} />

                            <input name="instituteName" placeholder="Institute Name" onChange={handleChange} />

                            <input name="additionalDetails" placeholder="Additional Details" onChange={handleChange} />
                        </div>
                    </section>

                    {/* 04 EXPERIENCE DETAILS */}
                    <section className="form-section">
                        <h2>04. Experience Details</h2>

                        <div className="form-grid">
                            <select
                                name="experienceType"
                                value={form.experienceType}
                                onChange={handleChange}
                            >
                                <option value="Fresher">Fresher</option>
                                <option value="Experienced">Experienced</option>
                            </select>

                            <input name="industryType" placeholder="Industry Type" onChange={handleChange} />

                            {form.experienceType === "Experienced" && (
                                <>
                                    <input name="companyName" placeholder="Previous Company Name" onChange={handleChange} />

                                    <input name="experienceYears" placeholder="Experience (Years)" onChange={handleChange} />
                                </>
                            )}
                        </div>
                    </section>

                    <button type="submit" className="register-btn">
                        Submit Registration
                    </button>

                    <p className="login-text">
                        Already have an account? <a href="/login">Login Here</a>
                    </p>

                </form>
            </div>
        </div>
    );
}

export default Registration;
