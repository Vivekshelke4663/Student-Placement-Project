import AdminManagement from "./AdminManagement";

function ManageUsers() {
    return (
        <AdminManagement
            title="Manage Users"
            description="View and manage registered students."
            columns={["User ID", "Name", "Email", "Status"]}
            rows={[]}
            emptyMessage="No registered users found."
        />
    );
}

export default ManageUsers;