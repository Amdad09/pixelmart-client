'use client';

import Link from 'next/link';
import { LayoutDashboard, LogOut } from 'lucide-react';

type MobileMenuProps = {
    isAuthenticated: boolean;
    isPending: boolean;
    onClose: () => void;
    onLogout: () => void;
};

const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Explore', href: '/explore' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
];

export default function MobileMenu({
    isAuthenticated,
    isPending,
    onClose,
    onLogout,
}: MobileMenuProps) {
    return (
        <div className="border-t bg-background px-5 py-5 md:hidden">
            <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        onClick={onClose}
                        className="rounded-lg px-3 py-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
                    >
                        {link.label}
                    </Link>
                ))}
            </div>

            {!isPending && (
                <div className="mt-4 flex flex-col gap-2 border-t pt-4">
                    {isAuthenticated ? (
                        <>
                            <Link
                                href="/dashboard"
                                onClick={onClose}
                                className="flex items-center gap-2 rounded-lg border px-3 py-3 text-sm font-medium"
                            >
                                <LayoutDashboard size={17} />
                                Dashboard
                            </Link>

                            <button
                                type="button"
                                onClick={onLogout}
                                className="flex items-center gap-2 rounded-lg bg-primary px-3 py-3 text-sm font-semibold text-primary-foreground"
                            >
                                <LogOut size={17} />
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                href="/login"
                                onClick={onClose}
                                className="rounded-lg px-3 py-3 text-sm font-medium hover:bg-accent"
                            >
                                Login
                            </Link>

                            <Link
                                href="/register"
                                onClick={onClose}
                                className="rounded-lg bg-primary px-3 py-3 text-center text-sm font-semibold text-primary-foreground"
                            >
                                Get Started
                            </Link>
                        </>
                    )}
                </div>
            )}
        </div>
    );
}
