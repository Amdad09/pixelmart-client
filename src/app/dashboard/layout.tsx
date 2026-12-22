'use client';

import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { authClient } from '@/lib/auth-client';
import DashboardShell from '@/components/layout/DashboardShell';

type Role = 'buyer' | 'seller' | 'admin';

export default function DashboardLayout({ children }: { children: ReactNode }) {
    const router = useRouter();
    const { data: session, isPending } = authClient.useSession();

    const user = session?.user;
    const role =
        (user as (typeof user & { role?: Role }) | undefined)?.role ?? 'buyer';

    useEffect(() => {
        if (!isPending && !user) {
            router.replace('/login');
        }
    }, [isPending, user, router]);

    if (isPending || !user) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            </div>
        );
    }

    return (
        <DashboardShell
            role={role}
            name={user.name || 'User'}
            email={user.email}
        >
            {children}
        </DashboardShell>
    );
}
