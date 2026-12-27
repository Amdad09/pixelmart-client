'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import {
    Users,
    Package,
    Clock3,
    Store,
    FolderOpen,
    ArrowUpRight,
    ShieldCheck,
    CreditCard,
    ShoppingBag,
    LayoutDashboard,
} from 'lucide-react';

import { usersService } from '@/services/users.service';
import { sellerApplicationService } from '@/services/seller-applications.service';
import { categoryService } from '@/services/categories.service';
import { adminProductService } from '@/services/admin-product.service';

interface DashboardStats {
    totalUsers: number;
    totalProducts: number;
    pendingProducts: number;
    pendingApplications: number;
    totalCategories: number;
}

const initialStats: DashboardStats = {
    totalUsers: 0,
    totalProducts: 0,
    pendingProducts: 0,
    pendingApplications: 0,
    totalCategories: 0,
};

const shortcuts = [
    {
        title: 'Manage Users',
        description: 'View users and manage account access.',
        href: '/dashboard/admin/users',
        icon: Users,
    },
    {
        title: 'Seller Applications',
        description: 'Review and approve seller applications.',
        href: '/dashboard/admin/sellers',
        icon: Store,
    },
    {
        title: 'Product Approval',
        description: 'Review pending marketplace products.',
        href: '/dashboard/admin/products',
        icon: Package,
    },
    {
        title: 'Manage Categories',
        description: 'Create and organize product categories.',
        href: '/dashboard/admin/categories',
        icon: FolderOpen,
    },
    {
        title: 'Orders',
        description: 'Open the orders management section.',
        href: '/dashboard/admin/orders',
        icon: ShoppingBag,
    },
    {
        title: 'Payments',
        description: 'Open the payment management section.',
        href: '/dashboard/admin/payments',
        icon: CreditCard,
    },
];

export default function AdminDashboardPage() {
    const [stats, setStats] = useState<DashboardStats>(initialStats);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadDashboard = async () => {
            const results = await Promise.allSettled([
                usersService.getUsers({ page: 1, limit: 1 }),
                sellerApplicationService.getAll(),
                categoryService.getAll(),
                adminProductService.getProducts({
                    page: 1,
                    limit: 1,
                }),
                adminProductService.getProducts({
                    status: 'pending',
                    page: 1,
                    limit: 1,
                }),
            ]);

            setStats((current) => {
                const next = { ...current };

                const usersResult = results[0];
                if (usersResult.status === 'fulfilled') {
                    next.totalUsers = usersResult.value.pagination.total;
                }

                const applicationsResult = results[1];
                if (applicationsResult.status === 'fulfilled') {
                    next.pendingApplications = applicationsResult.value.filter(
                        (application) => application.status === 'pending',
                    ).length;
                }

                const categoriesResult = results[2];
                if (categoriesResult.status === 'fulfilled') {
                    next.totalCategories = categoriesResult.value.length;
                }

                const productsResult = results[3];
                if (productsResult.status === 'fulfilled') {
                    next.totalProducts = productsResult.value.pagination.total;
                }

                const pendingProductsResult = results[4];
                if (pendingProductsResult.status === 'fulfilled') {
                    next.pendingProducts =
                        pendingProductsResult.value.pagination.total;
                }

                return next;
            });

            setLoading(false);
        };

        void loadDashboard();
    }, []);

    const statCards = [
        {
            title: 'Total Users',
            value: stats.totalUsers,
            description: 'Registered platform users',
            icon: Users,
            href: '/dashboard/admin/users',
            iconClass: 'text-blue-400 bg-blue-500/10',
        },
        {
            title: 'Total Products',
            value: stats.totalProducts,
            description: 'Marketplace products',
            icon: Package,
            href: '/dashboard/admin/products',
            iconClass: 'text-lime-400 bg-lime-500/10',
        },
        {
            title: 'Pending Products',
            value: stats.pendingProducts,
            description: 'Waiting for approval',
            icon: Clock3,
            href: '/dashboard/admin/products',
            iconClass: 'text-amber-400 bg-amber-500/10',
        },
        {
            title: 'Seller Applications',
            value: stats.pendingApplications,
            description: 'Pending applications',
            icon: Store,
            href: '/dashboard/admin/sellers',
            iconClass: 'text-purple-400 bg-purple-500/10',
        },
        {
            title: 'Categories',
            value: stats.totalCategories,
            description: 'Total marketplace categories',
            icon: FolderOpen,
            href: '/dashboard/admin/categories',
            iconClass: 'text-cyan-400 bg-cyan-500/10',
        },
    ];

    return (
        <div className="space-y-8">
            <section className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 sm:p-8">
                <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-lime-400/10 blur-3xl" />

                <div className="relative flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <div className="mb-3 flex items-center gap-2 text-sm font-medium text-lime-400">
                            <ShieldCheck size={17} />
                            Admin Control Center
                        </div>

                        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                            Dashboard Overview
                        </h1>

                        <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
                            Monitor your marketplace, manage users, review
                            products and keep everything running smoothly.
                        </p>
                    </div>

                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-lime-400/20 bg-lime-400/10 text-lime-400">
                        <LayoutDashboard size={28} />
                    </div>
                </div>
            </section>

            <section>
                <div className="mb-4 flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-semibold">
                            Platform Statistics
                        </h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Overview of your marketplace activity.
                        </p>
                    </div>

                    {loading && (
                        <span className="text-xs text-muted-foreground">
                            Loading...
                        </span>
                    )}
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {statCards.map((card) => {
                        const Icon = card.icon;

                        return (
                            <Link
                                key={card.title}
                                href={card.href}
                                className="group rounded-xl border border-border bg-card p-5 transition-all duration-200 hover:-translate-y-1 hover:border-lime-400/40 hover:shadow-lg hover:shadow-black/10"
                            >
                                <div className="flex items-start justify-between">
                                    <div
                                        className={`flex h-11 w-11 items-center justify-center rounded-xl ${card.iconClass}`}
                                    >
                                        <Icon size={21} />
                                    </div>

                                    <ArrowUpRight
                                        size={18}
                                        className="text-muted-foreground transition-colors group-hover:text-lime-400"
                                    />
                                </div>

                                <div className="mt-5">
                                    <p className="text-sm text-muted-foreground">
                                        {card.title}
                                    </p>

                                    <p className="mt-1 text-3xl font-bold tabular-nums">
                                        {loading
                                            ? '—'
                                            : card.value.toLocaleString()}
                                    </p>

                                    <p className="mt-2 text-xs text-muted-foreground">
                                        {card.description}
                                    </p>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </section>

            <section>
                <div className="mb-4">
                    <h2 className="text-lg font-semibold">Quick Management</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Quickly access important admin sections.
                    </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {shortcuts.map((item) => {
                        const Icon = item.icon;

                        return (
                            <Link
                                key={item.title}
                                href={item.href}
                                className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:border-lime-400/40 hover:bg-muted/30"
                            >
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground transition-colors group-hover:bg-lime-400/10 group-hover:text-lime-400">
                                    <Icon size={20} />
                                </div>

                                <div className="min-w-0 flex-1">
                                    <h3 className="text-sm font-semibold">
                                        {item.title}
                                    </h3>

                                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                                        {item.description}
                                    </p>
                                </div>

                                <ArrowUpRight
                                    size={17}
                                    className="shrink-0 text-muted-foreground transition-colors group-hover:text-lime-400"
                                />
                            </Link>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}
