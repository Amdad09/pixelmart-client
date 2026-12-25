import UsersTable from '@/features/admin/UsersTable';

export default function AdminUsersPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">Users</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    Manage platform users, roles and account status.
                </p>
            </div>

            <UsersTable />
        </div>
    );
}
