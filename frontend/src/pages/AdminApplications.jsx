import AdminManagement from "./AdminManagement";

function AdminApplications() {
    return (
        <AdminManagement
            title="Applications"
            description="View student job applications."
            columns={["Application ID", "Student", "Job Title", "Status"]}
            rows={[]}
            emptyMessage="No applications found."
        />
    );
}

export default AdminApplications;