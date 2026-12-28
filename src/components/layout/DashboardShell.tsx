import type { ReactNode } from 'react';

import DashboardSidebar from './DashboardSidebar';
import DashboardTopbar from './DashboardTopbar';

type Role = 'buyer' | 'seller' | 'admin';

type DashboardShellProps = {
    children: ReactNode;
    role: Role;
    name: string;
    email: string;
};

export default function DashboardShell({
    children,
    role,
    name,
    email,
}: DashboardShellProps) {
    return (
        <div className="min-h-screen bg-muted/30">
            <DashboardTopbar name={name} email={email} role={role} />

            <div className="mx-auto flex min-h-[calc(100vh-72px)] max-w-[1600px]">
                <DashboardSidebar role={role} />

                <div className="min-w-0 flex-1">
                    <DashboardSidebar role={role} mobile />

                    <main className="p-4 sm:p-6 lg:p-8">{children}</main>
                </div>
            </div>
        </div>
    );
}
