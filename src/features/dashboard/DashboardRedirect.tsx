'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { authClient } from '@/lib/auth-client';

type Role = 'buyer' | 'seller' | 'admin';

export default function DashboardRedirect() {
    const router = useRouter();
    const { data: session, isPending } = authClient.useSession();

    const user = session?.user;
    const role = (user as { role?: Role } | undefined)?.role;

    useEffect(() => {
        if (isPending) return;

        if (!user) {
            router.replace('/login');
        } else if (role === 'buyer' || role === 'seller' || role === 'admin') {
            router.replace(`/dashboard/${role}`);
        } else {
            router.replace('/unauthorized');
        }
    }, [isPending, user, role, router]);

    return (
        <div className="flex min-h-[60vh] items-center justify-center">
            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        </div>
    );
}
