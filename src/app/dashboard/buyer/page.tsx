/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
    ArrowRight,
    CheckCircle2,
    Clock3,
    CreditCard,
    Package,
    ShoppingBag,
    UserRound,
    Wallet,
} from 'lucide-react';
import { toast } from 'sonner';

import { formatBDT } from '@/lib/money';
import { orderService, type Order } from '@/services/orders.service';

export default function BuyerDashboardPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = useCallback(async () => {
        try {
            const result = await orderService.getMyOrders();
            setOrders(result);
        } catch {
            toast.error('Failed to load dashboard data.');
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void fetchOrders();
    }, [fetchOrders]);

    const paidOrders = orders.filter(
        (order) => order.paymentStatus?.toLowerCase() === 'paid',
    );

    const pendingOrders = orders.filter(
        (order) => order.paymentStatus?.toLowerCase() === 'pending',
    );

    const totalSpent = paidOrders.reduce(
        (total, order) => total + order.totalAmount,
        0,
    );

    const stats = [
        {
            label: 'Total Orders',
            value: orders.length,
            icon: ShoppingBag,
            description: 'All your orders',
        },
        {
            label: 'Completed Payments',
            value: paidOrders.length,
            icon: CheckCircle2,
            description: 'Successfully paid orders',
        },
        {
            label: 'Total Spent',
            value: formatBDT(totalSpent),
            icon: Wallet,
            description: 'Across paid orders',
        },
        {
            label: 'Pending Payments',
            value: pendingOrders.length,
            icon: Clock3,
            description: 'Awaiting payment',
        },
    ];

    return (
        <div className="space-y-8">
            {/* Welcome */}
            <section className="relative overflow-hidden rounded-2xl border border-primary/20 bg-card p-6 sm:p-8">
                <div className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />

                <div className="relative z-10 max-w-2xl">
                    <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                        <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                        BUYER DASHBOARD
                    </span>

                    <h1 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">
                        Welcome to your dashboard
                    </h1>

                    <p className="mt-2 text-sm leading-6 text-muted-foreground sm:text-base">
                        Manage your purchases, track payments and access
                        everything you have bought from PixelMart.
                    </p>

                    <Link
                        href="/products"
                        className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition hover:-translate-y-0.5 hover:opacity-90"
                    >
                        Explore Products
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>
            </section>

            {/* Statistics */}
            <section>
                <div className="mb-4">
                    <h2 className="text-lg font-bold">Your Overview</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        A quick look at your shopping activity.
                    </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {stats.map((stat) => {
                        const Icon = stat.icon;

                        return (
                            <div
                                key={stat.label}
                                className="group rounded-2xl border bg-card p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/30"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="text-sm font-medium text-muted-foreground">
                                        {stat.label}
                                    </span>

                                    <div className="rounded-xl bg-primary/10 p-2.5 text-primary transition group-hover:bg-primary group-hover:text-primary-foreground">
                                        <Icon className="h-5 w-5" />
                                    </div>
                                </div>

                                <p className="mt-5 break-words text-2xl font-bold tracking-tight">
                                    {loading ? (
                                        <span className="inline-block h-7 w-20 animate-pulse rounded-md bg-muted" />
                                    ) : (
                                        stat.value
                                    )}
                                </p>

                                <p className="mt-1 text-xs text-muted-foreground">
                                    {stat.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* Recent Purchases */}
            <section className="overflow-hidden rounded-2xl border bg-card">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b p-5 sm:p-6">
                    <div>
                        <h2 className="text-lg font-bold">Recent Purchases</h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Your latest orders and payment status.
                        </p>
                    </div>

                    <Link
                        href="/dashboard/buyer/purchases"
                        className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3"
                    >
                        View All
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </div>

                <div className="p-5 sm:p-6">
                    {loading ? (
                        <div className="space-y-4">
                            {[1, 2, 3].map((item) => (
                                <div
                                    key={item}
                                    className="h-20 animate-pulse rounded-xl bg-muted"
                                />
                            ))}
                        </div>
                    ) : orders.length === 0 ? (
                        <div className="py-12 text-center">
                            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                                <Package className="h-7 w-7" />
                            </div>

                            <h3 className="mt-4 font-bold">No purchases yet</h3>

                            <p className="mt-1 text-sm text-muted-foreground">
                                Your purchased products will appear here.
                            </p>

                            <Link
                                href="/products"
                                className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                            >
                                Start Shopping
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {orders.slice(0, 5).map((order) => {
                                const isPaid =
                                    order.paymentStatus?.toLowerCase() ===
                                    'paid';

                                const isFailed = [
                                    'failed',
                                    'cancelled',
                                ].includes(
                                    order.paymentStatus?.toLowerCase() ?? '',
                                );

                                return (
                                    <div
                                        key={order._id}
                                        className="flex flex-col justify-between gap-4 rounded-xl border border-border/70 p-4 transition hover:border-primary/30 sm:flex-row sm:items-center"
                                    >
                                        <div className="flex min-w-0 items-center gap-3">
                                            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                                <ShoppingBag className="h-5 w-5" />
                                            </div>

                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-bold">
                                                    Order #{order._id.slice(-8)}
                                                </p>

                                                <p className="mt-1 text-xs text-muted-foreground">
                                                    {order.items.length}{' '}
                                                    {order.items.length === 1
                                                        ? 'product'
                                                        : 'products'}
                                                    {' · '}
                                                    {new Date(
                                                        order.createdAt,
                                                    ).toLocaleDateString(
                                                        'en-BD',
                                                        {
                                                            day: 'numeric',
                                                            month: 'short',
                                                            year: 'numeric',
                                                        },
                                                    )}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                                            <div className="text-left sm:text-right">
                                                <p className="text-sm font-bold">
                                                    {formatBDT(
                                                        order.totalAmount,
                                                    )}
                                                </p>

                                                <span
                                                    className={`mt-1 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${
                                                        isPaid
                                                            ? 'bg-green-500/10 text-green-600'
                                                            : isFailed
                                                              ? 'bg-red-500/10 text-red-500'
                                                              : 'bg-yellow-500/10 text-yellow-600'
                                                    }`}
                                                >
                                                    {isPaid
                                                        ? 'Paid'
                                                        : isFailed
                                                          ? 'Failed'
                                                          : 'Pending'}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </section>

            {/* Quick Links */}
            <section>
                <h2 className="mb-4 text-lg font-bold">Quick Access</h2>

                <div className="grid gap-4 sm:grid-cols-2">
                    <Link
                        href="/dashboard/buyer/purchases"
                        className="group flex items-center justify-between rounded-2xl border bg-card p-5 transition hover:-translate-y-1 hover:border-primary/40"
                    >
                        <div className="flex items-center gap-4">
                            <div className="rounded-xl bg-primary/10 p-3 text-primary">
                                <CreditCard className="h-6 w-6" />
                            </div>

                            <div>
                                <h3 className="font-bold">My Purchases</h3>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Orders and payment history
                                </p>
                            </div>
                        </div>

                        <ArrowRight className="h-5 w-5 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary" />
                    </Link>

                    <Link
                        href="/dashboard/buyer/profile"
                        className="group flex items-center justify-between rounded-2xl border bg-card p-5 transition hover:-translate-y-1 hover:border-primary/40"
                    >
                        <div className="flex items-center gap-4">
                            <div className="rounded-xl bg-primary/10 p-3 text-primary">
                                <UserRound className="h-6 w-6" />
                            </div>

                            <div>
                                <h3 className="font-bold">My Profile</h3>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    Manage your account information
                                </p>
                            </div>
                        </div>

                        <ArrowRight className="h-5 w-5 text-muted-foreground transition group-hover:translate-x-1 group-hover:text-primary" />
                    </Link>
                </div>
            </section>
        </div>
    );
}
