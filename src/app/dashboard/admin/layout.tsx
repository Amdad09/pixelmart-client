'use client';

import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { authClient } from '@/lib/auth-client';

export default function AdminLayout({ children }: { children: ReactNode }) {
    const router = useRouter();
    const { data: session, isPending } = authClient.useSession();

    const user = session?.user;
    const role =
        (user as (typeof user & { role?: string }) | undefined)?.role ??
        'buyer';

    useEffect(() => {
        if (isPending) return;

        if (!user) {
            router.replace('/login');
        } else if (role !== 'admin') {
            router.replace('/unauthorized');
        }
    }, [isPending, user, role, router]);

    if (isPending || !user || role !== 'admin') {
        return (
            <div className="flex min-h-[50vh] items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            </div>
        );
    }

    return <>{children}</>;
}
