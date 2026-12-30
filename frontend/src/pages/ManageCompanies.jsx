import AdminManagement from "./AdminManagement";

function ManageCompanies() {
    return (
        <AdminManagement
            title="Manage Companies"
            description="View and manage company details."
            columns={["Company ID", "Company Name", "Email", "Location"]}
            rows={[]}
            emptyMessage="No companies found."
        />
    );
}

export default ManageCompanies;