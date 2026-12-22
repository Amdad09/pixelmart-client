import type { ReactNode } from 'react';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

type PublicLayoutProps = {
    children: ReactNode;
};

export default function PublicLayout({ children }: PublicLayoutProps) {
    return (
        <>
            <Navbar />

            <main className="min-h-[calc(100vh-4rem)]">{children}</main>

            <Footer />
        </>
    );
}
