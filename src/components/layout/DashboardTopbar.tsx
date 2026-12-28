'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LogOut, Store } from 'lucide-react';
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
        <header className="sticky top-0 z-40 flex h-[72px] items-center justify-between gap-3 border-b border-border/70 bg-background/90 px-4 shadow-sm backdrop-blur-xl sm:px-6">
            {/* User information */}
            <div className="min-w-0">
                <p className="truncate text-sm font-bold text-foreground sm:text-base">
                    {name}
                </p>

                <p className="truncate text-xs capitalize text-muted-foreground">
                    {role} account
                </p>
            </div>

            {/* Actions */}
            <div className="flex shrink-0 items-center gap-2">
                <Link
                    href="/"
                    className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-3 text-sm font-semibold text-foreground transition-all hover:border-primary hover:bg-primary/10 sm:px-4"
                >
                    <Store className="size-4" />
                    <span className="hidden sm:inline">Visit Store</span>
                    <span className="sm:hidden">Home</span>
                </Link>

                <ThemeToggle />

                <div className="hidden max-w-48 border-l border-border pl-3 text-right sm:block">
                    <p className="truncate text-sm font-medium text-foreground">
                        {email}
                    </p>
                </div>

                <button
                    type="button"
                    onClick={handleLogout}
                    aria-label="Logout"
                    title="Logout"
                    className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-card text-muted-foreground transition-all hover:border-destructive/40 hover:bg-destructive/10 hover:text-destructive"
                >
                    <LogOut className="size-[18px]" />
                </button>
            </div>
        </header>
    );
}
