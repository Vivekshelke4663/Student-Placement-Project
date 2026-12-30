import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/login";
import Registration from "./pages/Registration";
import Dashboard from "./pages/Dashboard";
import MyProfile from "./pages/MyProfile";
import JobOpenings from "./pages/JobOpenings";
import MyApplications from "./pages/MyApplications";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

import ManageUsers from "./pages/ManageUsers";
import ManageJobs from "./pages/ManageJobs";
import AdminApplications from "./pages/AdminApplications";
import ManageCompanies from "./pages/ManageCompanies";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/" element={<Navigate to="/login" />} />

                {/* User Routes */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Registration />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/profile" element={<MyProfile />} />
                <Route path="/jobs" element={<JobOpenings />} />
                <Route path="/applications" element={<MyApplications />} />

                {/* Admin Routes */}
                <Route path="/admin-login" element={<AdminLogin />} />
                <Route path="/admin-dashboard" element={<AdminDashboard />} />

                <Route path="/admin/users" element={<ManageUsers />} />
                <Route path="/admin/jobs" element={<ManageJobs />} />
                <Route path="/admin/applications" element={<AdminApplications />} />
                <Route path="/admin/companies" element={<ManageCompanies />} />

            </Routes>
        </BrowserRouter>
    );
}

export default App;