'use client';

import { useEffect, useState } from 'react';
import { Banknote, Package, ShoppingBag, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';

import {
    orderService,
    type SellerSalesResponse,
} from '@/services/orders.service';

const formatBDT = (amount: number) =>
    `৳${amount.toLocaleString('en-BD', {
        maximumFractionDigits: 2,
    })}`;

const formatDate = (date: string) =>
    new Intl.DateTimeFormat('en-BD', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    }).format(new Date(date));

const getStatusClass = (status: string) => {
    switch (status.toLowerCase()) {
        case 'paid':
        case 'completed':
            return 'bg-green-500/10 text-green-600';

        case 'pending':
            return 'bg-yellow-500/10 text-yellow-600';

        case 'failed':
        case 'cancelled':
            return 'bg-red-500/10 text-red-600';

        default:
            return 'bg-muted text-muted-foreground';
    }
};

export default function SellerOrdersPage() {
    const [data, setData] = useState<SellerSalesResponse | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadSales = async () => {
            try {
                const result = await orderService.getSellerSales();
                setData(result);
            } catch (error) {
                toast.error(
                    error instanceof Error
                        ? error.message
                        : 'Failed to load seller orders',
                );
            } finally {
                setLoading(false);
            }
        };

        void loadSales();
    }, []);

    if (loading) {
        return (
            <div className="flex min-h-[50vh] items-center justify-center">
                <p className="text-sm text-muted-foreground">
                    Loading sales...
                </p>
            </div>
        );
    }

    const earnings = data?.earnings;
    const orders = data?.orders ?? [];

    const stats = [
        {
            label: 'Total Revenue',
            value: formatBDT(earnings?.totalRevenue ?? 0),
            description: 'From paid orders only',
            icon: Banknote,
        },
        {
            label: 'Paid Orders',
            value: earnings?.totalOrders ?? 0,
            description: 'Orders containing your products',
            icon: ShoppingBag,
        },
        {
            label: 'Items Sold',
            value: earnings?.totalItems ?? 0,
            description: 'Total paid product quantities',
            icon: Package,
        },
    ];

    return (
        <div className="space-y-8">
            <section>
                <p className="text-sm font-medium text-primary">
                    SELLER ANALYTICS
                </p>

                <h2 className="mt-2 text-2xl font-bold text-foreground sm:text-3xl">
                    Orders & Earnings
                </h2>

                <p className="mt-2 text-sm text-muted-foreground">
                    Track your sales and revenue from PixelMart.
                </p>
            </section>

            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                {stats.map((stat) => {
                    const Icon = stat.icon;

                    return (
                        <div
                            key={stat.label}
                            className="rounded-xl border border-border bg-card p-5"
                        >
                            <div className="flex items-center justify-between">
                                <p className="text-sm font-medium text-muted-foreground">
                                    {stat.label}
                                </p>

                                <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                    <Icon className="size-5" />
                                </div>
                            </div>

                            <p className="mt-4 text-2xl font-bold tabular-nums text-foreground">
                                {stat.value}
                            </p>

                            <p className="mt-1 text-xs text-muted-foreground">
                                {stat.description}
                            </p>
                        </div>
                    );
                })}
            </section>

            <section className="overflow-hidden rounded-xl border border-border bg-card">
                <div className="flex items-center justify-between border-b border-border p-5">
                    <div>
                        <h3 className="font-semibold text-foreground">
                            Recent Orders
                        </h3>

                        <p className="mt-1 text-sm text-muted-foreground">
                            Orders containing your products
                        </p>
                    </div>

                    <TrendingUp className="size-5 text-primary" />
                </div>

                {orders.length === 0 ? (
                    <div className="px-5 py-14 text-center">
                        <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-primary/10 text-primary">
                            <ShoppingBag className="size-6" />
                        </div>

                        <h4 className="mt-4 font-semibold text-foreground">
                            No sales yet
                        </h4>

                        <p className="mt-2 text-sm text-muted-foreground">
                            Your customer orders will appear here.
                        </p>
                    </div>
                ) : (
                    <div className="divide-y divide-border">
                        {orders.map((order) => {
                            const sellerSubtotal = order.items.reduce(
                                (total, item) => total + item.subtotal,
                                0,
                            );

                            return (
                                <article
                                    key={order._id}
                                    className="space-y-4 p-5"
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-3">
                                        <div>
                                            <p className="text-xs text-muted-foreground">
                                                Order ID
                                            </p>

                                            <p className="mt-1 font-mono text-sm font-medium text-foreground">
                                                #{order._id.slice(-8)}
                                            </p>
                                        </div>

                                        <div className="flex flex-wrap gap-2">
                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusClass(order.paymentStatus)}`}
                                            >
                                                {order.paymentStatus}
                                            </span>

                                            <span
                                                className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${getStatusClass(order.status)}`}
                                            >
                                                {order.status}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="space-y-3">
                                        {order.items.map((item, index) => (
                                            <div
                                                key={`${item.productId}-${index}`}
                                                className="flex items-center justify-between gap-4"
                                            >
                                                <div className="min-w-0">
                                                    <p className="truncate text-sm font-medium text-foreground">
                                                        {item.title}
                                                    </p>

                                                    <p className="mt-1 text-xs text-muted-foreground">
                                                        {formatBDT(
                                                            item.unitPrice,
                                                        )}{' '}
                                                        × {item.quantity}
                                                    </p>
                                                </div>

                                                <p className="shrink-0 text-sm font-semibold text-foreground">
                                                    {formatBDT(item.subtotal)}
                                                </p>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
                                        <p className="text-xs text-muted-foreground">
                                            {formatDate(order.createdAt)}
                                        </p>

                                        <p className="text-sm font-bold text-foreground">
                                            Your items:{' '}
                                            {formatBDT(sellerSubtotal)}
                                        </p>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </section>
        </div>
    );
}
