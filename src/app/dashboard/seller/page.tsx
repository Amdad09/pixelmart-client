'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import {
    AlertCircle,
    ArrowRight,
    CheckCircle2,
    Clock3,
    Package,
    Plus,
    ShoppingBag,
} from 'lucide-react';
import { toast } from 'sonner';

import { productService } from '@/services/products.service';
import type { Product } from '@/types/product';
import StatusBadge from '@/components/shared/StatusBadge';

const formatDate = (date: string) =>
    new Intl.DateTimeFormat('en-BD', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    }).format(new Date(date));

const statsConfig = [
    {
        label: 'Total Products',
        key: 'total',
        icon: Package,
        description: 'All your submitted products',
    },
    {
        label: 'Approved',
        key: 'approved',
        icon: CheckCircle2,
        description: 'Live in the marketplace',
    },
    {
        label: 'Pending Review',
        key: 'pending',
        icon: Clock3,
        description: 'Waiting for admin approval',
    },
    {
        label: 'Rejected',
        key: 'rejected',
        icon: AlertCircle,
        description: 'Needs your attention',
    },
] as const;

export default function SellerDashboardPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadProducts = async () => {
            try {
                const data = await productService.getMyProducts();
                setProducts(data);
            } catch (error) {
                toast.error(
                    error instanceof Error
                        ? error.message
                        : 'Failed to load dashboard',
                );
            } finally {
                setLoading(false);
            }
        };

        void loadProducts();
    }, []);

    const stats = useMemo(
        () => ({
            total: products.length,
            approved: products.filter(
                (product) => product.status === 'approved',
            ).length,
            pending: products.filter((product) => product.status === 'pending')
                .length,
            rejected: products.filter(
                (product) => product.status === 'rejected',
            ).length,
        }),
        [products],
    );

    const recentProducts = useMemo(
        () =>
            [...products]
                .sort(
                    (a, b) =>
                        new Date(b.createdAt).getTime() -
                        new Date(a.createdAt).getTime(),
                )
                .slice(0, 5),
        [products],
    );

    if (loading) {
        return (
            <div className="flex min-h-[50vh] items-center justify-center">
                <p className="text-sm text-muted-foreground">
                    Loading your dashboard...
                </p>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            <section className="flex flex-col justify-between gap-5 rounded-2xl border border-border bg-card p-6 sm:flex-row sm:items-center sm:p-8">
                <div>
                    <p className="text-sm font-medium text-primary">
                        SELLER WORKSPACE
                    </p>

                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                        Welcome to your dashboard
                    </h2>

                    <p className="mt-2 max-w-xl text-sm leading-6 text-muted-foreground">
                        Manage your products and keep track of their approval
                        status from one place.
                    </p>
                </div>

                <Link
                    href="/dashboard/seller/products/add"
                    className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                    <Plus className="size-4" />
                    Add New Product
                </Link>
            </section>

            <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {statsConfig.map((item) => {
                    const Icon = item.icon;

                    return (
                        <div
                            key={item.key}
                            className="rounded-xl border border-border bg-card p-5"
                        >
                            <div className="flex items-center justify-between">
                                <p className="text-sm font-medium text-muted-foreground">
                                    {item.label}
                                </p>

                                <div className="rounded-lg bg-primary/10 p-2 text-primary">
                                    <Icon className="size-5" />
                                </div>
                            </div>

                            <p className="mt-4 text-3xl font-bold tabular-nums text-foreground">
                                {stats[item.key]}
                            </p>

                            <p className="mt-1 text-xs text-muted-foreground">
                                {item.description}
                            </p>
                        </div>
                    );
                })}
            </section>

            <section className="rounded-xl border border-border bg-card">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border p-5">
                    <div>
                        <h3 className="font-semibold text-foreground">
                            Recent Products
                        </h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Your latest product submissions
                        </p>
                    </div>

                    <Link
                        href="/dashboard/seller/products"
                        className="inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline"
                    >
                        View all
                        <ArrowRight className="size-4" />
                    </Link>
                </div>

                {recentProducts.length === 0 ? (
                    <div className="flex flex-col items-center px-5 py-14 text-center">
                        <div className="rounded-full bg-primary/10 p-4 text-primary">
                            <ShoppingBag className="size-7" />
                        </div>

                        <h4 className="mt-4 font-semibold text-foreground">
                            No products yet
                        </h4>

                        <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                            Start selling by adding your first digital product
                            to PixelMart.
                        </p>

                        <Link
                            href="/dashboard/seller/products/add"
                            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90"
                        >
                            <Plus className="size-4" />
                            Create Product
                        </Link>
                    </div>
                ) : (
                    <div className="divide-y divide-border">
                        {recentProducts.map((product) => (
                            <div
                                key={product._id}
                                className="flex flex-wrap items-center justify-between gap-4 p-5"
                            >
                                <div className="min-w-0 flex-1">
                                    <Link
                                        href={`/dashboard/seller/products/${product._id}/edit`}
                                        className="font-medium text-foreground transition-colors hover:text-primary"
                                    >
                                        {product.title}
                                    </Link>

                                    <p className="mt-1 text-xs text-muted-foreground">
                                        Added {formatDate(product.createdAt)}
                                    </p>
                                </div>

                                <div className="flex items-center gap-4">
                                    <span className="text-sm font-semibold text-foreground">
                                        ৳{product.price.toLocaleString('en-BD')}
                                    </span>

                                    <StatusBadge status={product.status} />
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </section>
        </div>
    );
}
