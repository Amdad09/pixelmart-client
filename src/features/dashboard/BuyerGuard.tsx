'use client';

import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

import { authClient } from '@/lib/auth-client';

export default function BuyerGuard({ children }: { children: ReactNode }) {
    const router = useRouter();
    const { data: session, isPending } = authClient.useSession();

    const user = session?.user;
    const role = (user as { role?: string } | undefined)?.role;

    useEffect(() => {
        if (isPending) return;

        if (!user) {
            router.replace('/login');
        } else if (role !== 'buyer') {
            router.replace('/unauthorized');
        }
    }, [isPending, user, role, router]);

    if (isPending || !user || role !== 'buyer') {
        return (
            <div className="flex min-h-[50vh] items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            </div>
        );
    }

    return <>{children}</>;
}
