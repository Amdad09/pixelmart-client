import ProfileForm from '@/features/auth/ProfileForm';
export const instant = false;
export default function AdminProfilePage() {
    return (
        <div className="mx-auto max-w-3xl space-y-6 p-4 sm:p-6">
            <div>
                <h1 className="text-2xl font-bold">My Profile</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    Manage your administrator account information.
                </p>
            </div>

            <ProfileForm role="admin" />
        </div>
    );
}
