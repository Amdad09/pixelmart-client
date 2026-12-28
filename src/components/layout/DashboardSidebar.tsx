'use client';

import {
    ChartNoAxesCombined,
    CreditCard,
    FolderOpen,
    LayoutDashboard,
    Package,
    ShoppingBag,
    Star,
    Store,
    UserRound,
    Users,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

type Role = 'buyer' | 'seller' | 'admin';

const navigation = {
    buyer: [
        { label: 'Overview', href: '/dashboard/buyer', icon: LayoutDashboard },
        {
            label: 'My Purchases',
            href: '/dashboard/buyer/purchases',
            icon: ShoppingBag,
        },
        { label: 'My Reviews', href: '/dashboard/buyer/reviews', icon: Star },
        { label: 'Profile', href: '/dashboard/buyer/profile', icon: UserRound },
    ],
    seller: [
        { label: 'Overview', href: '/dashboard/seller', icon: LayoutDashboard },
        {
            label: 'My Products',
            href: '/dashboard/seller/products',
            icon: Package,
        },
        {
            label: 'Sales & Earnings',
            href: '/dashboard/seller/orders',
            icon: ChartNoAxesCombined,
        },
        {
            label: 'Profile',
            href: '/dashboard/seller/profile',
            icon: UserRound,
        },
    ],
    admin: [
        { label: 'Overview', href: '/dashboard/admin', icon: LayoutDashboard },
        { label: 'Users', href: '/dashboard/admin/users', icon: Users },
        { label: 'Sellers', href: '/dashboard/admin/sellers', icon: Store },
        { label: 'Products', href: '/dashboard/admin/products', icon: Package },
        { label: 'Orders', href: '/dashboard/admin/orders', icon: ShoppingBag },
        {
            label: 'Payments',
            href: '/dashboard/admin/payments',
            icon: CreditCard,
        },
        { label: 'Reviews', href: '/dashboard/admin/reviews', icon: Star },
        {
            label: 'Categories',
            href: '/dashboard/admin/categories',
            icon: FolderOpen,
        },
    ],
};

type DashboardSidebarProps = {
    role: Role;
    mobile?: boolean;
};

export default function DashboardSidebar({
    role,
    mobile = false,
}: DashboardSidebarProps) {
    const pathname = usePathname();
    const links = navigation[role];

    return (
        <aside
            className={
                mobile
                    ? 'overflow-x-auto border-b border-border bg-background px-4 py-3 lg:hidden'
                    : 'hidden w-64 shrink-0 border-r border-border bg-background lg:block'
            }
        >
            {!mobile && (
                <div className="sticky top-[72px] p-4">
                    {/* Sidebar branding */}
                    <Link
                        href="/"
                        className="group mb-8 flex items-center gap-3 rounded-2xl border border-border bg-card p-4 transition-all hover:border-primary hover:shadow-sm"
                    >
                        <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-lg font-black text-primary-foreground shadow-sm transition-transform group-hover:rotate-[-5deg]">
                            P
                        </span>

                        <span className="min-w-0">
                            <span className="block text-lg font-black tracking-tight text-foreground">
                                Pixel<span className="text-primary">Mart</span>
                            </span>
                            <span className="block text-xs text-muted-foreground">
                                Back to marketplace
                            </span>
                        </span>
                    </Link>

                    <p className="mb-3 px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                        Workspace
                    </p>

                    <nav className="space-y-1">
                        {links.map(({ label, href, icon: Icon }) => {
                            const active =
                                pathname === href ||
                                (href !== `/dashboard/${role}` &&
                                    pathname.startsWith(`${href}/`));

                            return (
                                <Link
                                    key={href}
                                    href={href}
                                    className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold transition-all duration-200 ${
                                        active
                                            ? 'bg-primary/10 text-foreground shadow-sm'
                                            : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                                    }`}
                                >
                                    <Icon
                                        className={`size-[18px] transition-colors ${
                                            active
                                                ? 'text-primary'
                                                : 'text-muted-foreground group-hover:text-foreground'
                                        }`}
                                    />

                                    {label}

                                    {active && (
                                        <span className="ml-auto size-1.5 rounded-full bg-primary" />
                                    )}
                                </Link>
                            );
                        })}
                    </nav>
                </div>
            )}

            {/* Mobile role navigation */}
            {mobile && (
                <nav className="flex min-w-max gap-2">
                    {links.map(({ label, href, icon: Icon }) => {
                        const active =
                            pathname === href ||
                            (href !== `/dashboard/${role}` &&
                                pathname.startsWith(`${href}/`));

                        return (
                            <Link
                                key={href}
                                href={href}
                                className={`flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold transition-all ${
                                    active
                                        ? 'bg-primary/10 text-foreground'
                                        : 'text-muted-foreground hover:bg-muted hover:text-foreground'
                                }`}
                            >
                                <Icon
                                    className={`size-4 ${
                                        active ? 'text-primary' : ''
                                    }`}
                                />
                                {label}
                            </Link>
                        );
                    })}
                </nav>
            )}
        </aside>
    );
}
