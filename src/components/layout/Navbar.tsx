/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { Suspense, useCallback, useEffect, useState } from 'react';
import {
    ArrowUpRight,
    LayoutDashboard,
    LogOut,
    Menu,
    ShoppingCart,
    X,
} from 'lucide-react';
import { toast } from 'sonner';

import { authClient } from '@/lib/auth-client';
import { CART_UPDATED_EVENT, cartService } from '@/services/cart.service';
import ThemeToggle from '../shared/ThemeToggle';
import MobileMenu from './MobileMenu';

const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Explore', href: '/products' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
];

function NavbarContent() {
    const router = useRouter();
    const pathname = usePathname();

    const [menuOpen, setMenuOpen] = useState(false);
    const [cartCount, setCartCount] = useState(0);

    const { data: session, isPending } = authClient.useSession();

    const isAuthenticated = !!session?.user;
    const userRole = (session?.user as { role?: string } | undefined)?.role;
    const isBuyer = userRole === 'buyer';

    const loadCartCount = useCallback(async () => {
        try {
            const cart = await cartService.getCart();
            setCartCount(cart.totalItems);
        } catch {
            setCartCount(0);
        }
    }, []);

    useEffect(() => {
        if (isPending) return;

        if (!isAuthenticated || !isBuyer) {
            setCartCount(0);
            return;
        }

        void loadCartCount();

        window.addEventListener(CART_UPDATED_EVENT, loadCartCount);

        return () => {
            window.removeEventListener(CART_UPDATED_EVENT, loadCartCount);
        };
    }, [isPending, isAuthenticated, isBuyer, loadCartCount]);

    const handleLogout = async () => {
        try {
            await authClient.signOut();

            setMenuOpen(false);
            setCartCount(0);
            toast.success('Logged out successfully');
            router.push('/login');
            router.refresh();
        } catch {
            toast.error('Failed to log out. Please try again.');
        }
    };

    return (
        <header className="sticky top-0 z-50 border-b border-border/70 bg-background/85 shadow-sm backdrop-blur-xl">
            <nav className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
                <Link
                    href="/"
                    className="group flex shrink-0 items-center gap-2"
                >
                    <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-lg font-black text-primary-foreground shadow-sm transition-transform duration-200 group-hover:rotate-[-5deg]">
                        P
                    </span>

                    <span className="text-[23px] font-black tracking-tight text-foreground">
                        Pixel<span className="text-primary">Mart</span>
                    </span>
                </Link>

                <div className="hidden items-center gap-1 lg:flex">
                    {navLinks.map((link) => {
                        const active =
                            link.href === '/'
                                ? pathname === '/'
                                : pathname === link.href ||
                                  pathname.startsWith(`${link.href}/`);

                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                aria-current={active ? 'page' : undefined}
                                className={`relative rounded-xl px-4 py-2.5 text-sm font-semibold transition-all duration-200 ${
                                    active
                                        ? 'bg-primary/15 text-foreground shadow-sm'
                                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                                }`}
                            >
                                {link.label}

                                {active && (
                                    <span className="absolute bottom-0 left-1/2 h-0.5 w-5 -translate-x-1/2 rounded-full bg-primary" />
                                )}
                            </Link>
                        );
                    })}
                </div>

                <div className="hidden shrink-0 items-center gap-2 md:flex">
                    {isBuyer && (
                        <Link
                            href="/cart"
                            aria-label={`Shopping cart, ${cartCount} items`}
                            className="relative inline-flex size-10 items-center justify-center rounded-xl border border-border bg-card text-foreground transition-all hover:border-primary hover:bg-primary/10"
                        >
                            <ShoppingCart className="size-[19px]" />

                            {cartCount > 0 && (
                                <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-black text-primary-foreground ring-2 ring-background">
                                    {cartCount > 99 ? '99+' : cartCount}
                                </span>
                            )}
                        </Link>
                    )}

                    <ThemeToggle />

                    {!isPending &&
                        (isAuthenticated ? (
                            <>
                                <Link
                                    href="/dashboard"
                                    className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-card px-4 text-sm font-semibold text-foreground transition-all hover:border-primary hover:bg-primary/10"
                                >
                                    <LayoutDashboard className="size-4" />
                                    Dashboard
                                </Link>

                                <button
                                    type="button"
                                    onClick={handleLogout}
                                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-4 text-sm font-bold text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                                >
                                    <LogOut className="size-4" />
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="inline-flex h-10 items-center rounded-xl px-4 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
                                >
                                    Login
                                </Link>

                                <Link
                                    href="/register"
                                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md"
                                >
                                    Get Started
                                    <ArrowUpRight className="size-4" />
                                </Link>
                            </>
                        ))}
                </div>

                <div className="flex shrink-0 items-center gap-2 md:hidden">
                    {isBuyer && (
                        <Link
                            href="/cart"
                            aria-label={`Shopping cart, ${cartCount} items`}
                            className="relative inline-flex size-10 items-center justify-center rounded-xl border border-border bg-card text-foreground"
                        >
                            <ShoppingCart className="size-[19px]" />

                            {cartCount > 0 && (
                                <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[10px] font-black text-primary-foreground ring-2 ring-background">
                                    {cartCount > 99 ? '99+' : cartCount}
                                </span>
                            )}
                        </Link>
                    )}

                    <ThemeToggle />

                    <button
                        type="button"
                        onClick={() => setMenuOpen((prev) => !prev)}
                        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
                        aria-expanded={menuOpen}
                        className="inline-flex size-10 items-center justify-center rounded-xl border border-border bg-card text-foreground transition-colors hover:border-primary hover:bg-primary/10"
                    >
                        {menuOpen ? (
                            <X className="size-5" />
                        ) : (
                            <Menu className="size-5" />
                        )}
                    </button>
                </div>
            </nav>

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

export default function Navbar() {
    return (
        <Suspense
            fallback={
                <header className="sticky top-0 z-50 h-[76px] border-b border-border/70 bg-background/85 backdrop-blur-xl" />
            }
        >
            <NavbarContent />
        </Suspense>
    );
}