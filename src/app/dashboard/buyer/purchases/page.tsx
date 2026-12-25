'use client';

import Link from 'next/link';
import { useQuery } from '@tanstack/react-query';
import { ordersService } from '@/services/orders.service';
import { formatDate } from '@/lib/date';

export default function PurchasesPage() {
    const {
        data: orders = [],
        isLoading,
        isError,
    } = useQuery({
        queryKey: ['buyer-orders'],
        queryFn: ordersService.getMyOrders,
    });

    if (isLoading) {
        return <p className="p-6">Loading purchases...</p>;
    }

    if (isError) {
        return <p className="p-6 text-red-500">Failed to load purchases.</p>;
    }

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold">My Purchases</h1>
                <p className="text-sm text-muted-foreground">
                    Your order and payment history.
                </p>
            </div>

            {orders.length === 0 ? (
                <div className="rounded-xl border p-10 text-center">
                    <p className="font-medium">No purchases yet.</p>
                    <Link
                        href="/explore"
                        className="mt-3 inline-block text-primary underline"
                    >
                        Explore products
                    </Link>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders.map((order) => (
                        <div key={order._id} className="rounded-xl border p-5">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <p className="font-semibold">
                                        Order #{order._id.slice(-8)}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        {formatDate(
                                            order.createdAt,
                                        )}
                                    </p>
                                </div>

                                <div className="text-right">
                                    <p className="font-bold">
                                        {order.currency.toUpperCase()}{' '}
                                        {order.totalAmount.toLocaleString()}
                                    </p>
                                    <p className="text-xs capitalize text-muted-foreground">
                                        {order.paymentStatus}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-4 divide-y">
                                {order.items.map((item) => (
                                    <div
                                        key={item.productId}
                                        className="flex justify-between gap-3 py-3 text-sm"
                                    >
                                        <span>
                                            {item.title} × {item.quantity}
                                        </span>
                                        <span>
                                            {item.subtotal.toLocaleString()}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}
