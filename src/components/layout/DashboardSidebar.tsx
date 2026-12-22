'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
    LayoutDashboard,
    ShoppingBag,
    Package,
    Users,
    Store,
    CreditCard,
    Star,
    Wallet,
    UserRound,
    FolderOpen,
    ChartNoAxesCombined,
} from 'lucide-react';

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
            label: 'Sales',
            href: '/dashboard/seller/sales',
            icon: ChartNoAxesCombined,
        },
        { label: 'Earnings', href: '/dashboard/seller/earnings', icon: Wallet },
        { label: 'Reviews', href: '/dashboard/seller/reviews', icon: Star },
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
                    ? 'overflow-x-auto border-b bg-background px-4 py-3 lg:hidden'
                    : 'hidden w-64 shrink-0 border-r bg-background lg:block'
            }
        >
            <nav
                className={
                    mobile
                        ? 'flex min-w-max gap-2'
                        : 'sticky top-20 space-y-1 p-4'
                }
            >
                {!mobile && (
                    <p className="mb-4 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Workspace
                    </p>
                )}

                {links.map(({ label, href, icon: Icon }) => {
                    const active =
                        pathname === href ||
                        (href !== `/dashboard/${role}` &&
                            pathname.startsWith(`${href}/`));

                    return (
                        <Link
                            key={href}
                            href={href}
                            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                                active
                                    ? 'bg-primary/10 text-primary'
                                    : 'text-muted-foreground hover:bg-accent hover:text-foreground'
                            } ${mobile ? 'whitespace-nowrap' : ''}`}
                        >
                            <Icon size={18} />
                            {label}
                        </Link>
                    );
                })}
            </nav>
        </aside>
    );
}
