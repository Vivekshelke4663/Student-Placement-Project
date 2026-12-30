import AdminManagement from "./AdminManagement";

function ManageJobs() {
    return (
        <AdminManagement
            title="Manage Jobs"
            description="View and manage job openings."
            columns={["Job ID", "Job Title", "Company", "Location"]}
            rows={[]}
            emptyMessage="No job openings found."
        />
    );
}

export default ManageJobs;
