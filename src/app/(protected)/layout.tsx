'use client';

import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

import Navbar from '@/components/layout/Navbar';
import { authClient } from '@/lib/auth-client';

export default function ProtectedLayout({ children }: { children: ReactNode }) {
    const router = useRouter();
    const { data: session, isPending } = authClient.useSession();

    useEffect(() => {
        if (!isPending && !session?.user) {
            router.replace('/login');
        }
    }, [isPending, session, router]);

    if (isPending || !session?.user) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            </div>
        );
    }

    return (
        <>
            <Navbar />
            <main className="min-h-[calc(100vh-4rem)]">{children}</main>
        </>
    );
}
