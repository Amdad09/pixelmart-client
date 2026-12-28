'use client';

import Link from 'next/link';
import { ArrowUpRight, LayoutDashboard, LogOut } from 'lucide-react';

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
        <div className="border-t border-border/70 bg-background px-4 py-5 shadow-xl md:hidden">
            <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                    <Link
                        key={link.href}
                        href={link.href}
                        onClick={onClose}
                        className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold text-muted-foreground transition-all hover:bg-primary/10 hover:text-foreground"
                    >
                        {link.label}
                        <ArrowUpRight className="size-4 opacity-50" />
                    </Link>
                ))}
            </div>

            {!isPending && (
                <div className="mt-4 flex flex-col gap-2 border-t border-border pt-4">
                    {isAuthenticated ? (
                        <>
                            <Link
                                href="/dashboard"
                                onClick={onClose}
                                className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary hover:bg-primary/10"
                            >
                                <LayoutDashboard className="size-4" />
                                Dashboard
                            </Link>

                            <button
                                type="button"
                                onClick={onLogout}
                                className="flex items-center gap-3 rounded-xl bg-primary px-4 py-3 text-left text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90"
                            >
                                <LogOut className="size-4" />
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link
                                href="/login"
                                onClick={onClose}
                                className="rounded-xl px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                            >
                                Login
                            </Link>

                            <Link
                                href="/register"
                                onClick={onClose}
                                className="flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90"
                            >
                                Get Started
                                <ArrowUpRight className="size-4" />
                            </Link>
                        </>
                    )}
                </div>
            )}
        </div>
    );
}
