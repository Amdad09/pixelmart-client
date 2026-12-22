'use client';

import { useRouter } from 'next/navigation';
import { LogOut } from 'lucide-react';
import { toast } from 'sonner';

import { authClient } from '@/lib/auth-client';
import ThemeToggle from '../shared/ThemeToggle';

type DashboardTopbarProps = {
    name: string;
    email: string;
    role: string;
};

export default function DashboardTopbar({
    name,
    email,
    role,
}: DashboardTopbarProps) {
    const router = useRouter();

    const handleLogout = async () => {
        try {
            await authClient.signOut();
            toast.success('Logged out successfully');
            router.replace('/login');
            router.refresh();
        } catch {
            toast.error('Failed to log out. Please try again.');
        }
    };

    return (
        <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b bg-background/95 px-4 backdrop-blur sm:px-6">
            <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{name}</p>
                <p className="truncate text-xs capitalize text-muted-foreground">
                    {role} account
                </p>
            </div>

            <div className="flex items-center gap-3">
                <ThemeToggle />

                <div className="hidden text-right sm:block">
                    <p className="max-w-48 truncate text-sm font-medium">
                        {email}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={handleLogout}
                    aria-label="Logout"
                    className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors hover:bg-accent"
                >
                    <LogOut size={16} />
                    <span className="hidden sm:inline">Logout</span>
                </button>
            </div>
        </header>
    );
}
