'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Menu, X, LayoutDashboard, LogOut } from 'lucide-react';
import { toast } from 'sonner';

import { authClient } from '@/lib/auth-client';
import ThemeToggle from '../shared/ThemeToggle';
import MobileMenu from './MobileMenu';

const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Explore', href: '/explore' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
    const router = useRouter();
    const [menuOpen, setMenuOpen] = useState(false);

    const { data: session, isPending } = authClient.useSession();
    const isAuthenticated = !!session?.user;

    const handleLogout = async () => {
        try {
            await authClient.signOut();

            setMenuOpen(false);
            toast.success('Logged out successfully');
            router.push('/login');
            router.refresh();
        } catch {
            toast.error('Failed to log out. Please try again.');
        }
    };

    return (
        <header className="sticky top-0 z-50 border-b bg-background/90 backdrop-blur-md">
            <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
                {/* Logo */}
                <Link href="/" className="text-2xl font-bold tracking-tight">
                    Pixel<span className="text-primary">Mart</span>
                </Link>

                {/* Desktop navigation */}
                <div className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>

                {/* Desktop actions */}
                <div className="hidden items-center gap-3 md:flex">
                    <ThemeToggle />

                    {!isPending &&
                        (isAuthenticated ? (
                            <>
                                <Link
                                    href="/dashboard"
                                    className="inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
                                >
                                    <LayoutDashboard size={16} />
                                    Dashboard
                                </Link>

                                <button
                                    onClick={handleLogout}
                                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                                >
                                    <LogOut size={16} />
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="rounded-lg px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
                                >
                                    Login
                                </Link>

                                <Link
                                    href="/register"
                                    className="rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                                >
                                    Get Started
                                </Link>
                            </>
                        ))}
                </div>

                {/* Mobile actions */}
                <div className="flex items-center gap-2 md:hidden">
                    <ThemeToggle />

                    <button
                        type="button"
                        onClick={() => setMenuOpen((prev) => !prev)}
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={menuOpen}
                        className="rounded-lg p-2 transition-colors hover:bg-accent"
                    >
                        {menuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </nav>

            {/* Mobile menu */}
            {menuOpen && (
                <MobileMenu
                    isAuthenticated={isAuthenticated}
                    isPending={isPending}
                    onClose={() => setMenuOpen(false)}
                    onLogout={handleLogout}
                />
            )}
        </header>
    );
}
