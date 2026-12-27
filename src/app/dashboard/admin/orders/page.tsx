'use client';

import { useCallback, useEffect, useState } from 'react';
import {
    Search,
    RefreshCw,
    ShoppingBag,
    ChevronLeft,
    ChevronRight,
    Eye,
    X,
    Package,
    CreditCard,
    CalendarDays,
    UserRound,
    Hash,
} from 'lucide-react';
import { toast } from 'sonner';

import { orderService, type AdminOrder } from '@/services/orders.service';

const formatBDT = (amount: number) =>
    new Intl.NumberFormat('en-BD', {
        style: 'currency',
        currency: 'BDT',
        maximumFractionDigits: 2,
    }).format(amount);

const formatDate = (value?: string) => {
    if (!value) return 'N/A';

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return 'N/A';

    return date.toLocaleString('en-BD', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: 'numeric',
        minute: '2-digit',
    });
};

const statusStyles: Record<string, string> = {
    pending: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    processing: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    completed: 'bg-lime-500/10 text-lime-400 border-lime-500/20',
    cancelled: 'bg-red-500/10 text-red-400 border-red-500/20',
    shipped: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    delivered: 'bg-lime-500/10 text-lime-400 border-lime-500/20',
    paid: 'bg-lime-500/10 text-lime-400 border-lime-500/20',
    failed: 'bg-red-500/10 text-red-400 border-red-500/20',
    refunded: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
};

function StatusBadge({ value }: { value: string }) {
    const normalized = value?.toLowerCase() || 'unknown';

    return (
        <span
            className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium capitalize ${
                statusStyles[normalized] ||
                'border-border bg-muted text-muted-foreground'
            }`}
        >
            {normalized.replaceAll('_', ' ')}
        </span>
    );
}

function InfoItem({
    icon: Icon,
    label,
    value,
}: {
    icon: typeof Hash;
    label: string;
    value: string;
}) {
    return (
        <div className="flex items-start gap-3">
            <div className="mt-0.5 text-muted-foreground">
                <Icon size={17} />
            </div>

            <div className="min-w-0">
                <p className="text-xs text-muted-foreground">{label}</p>
                <p className="mt-1 break-all text-sm font-medium">{value}</p>
            </div>
        </div>
    );
}

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState<AdminOrder[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('');
    const [paymentStatus, setPaymentStatus] = useState('');

    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);

    const loadOrders = useCallback(async () => {
        try {
            const response = await orderService.getAllOrders({
                page,
                limit: 10,
                search: search.trim(),
                status,
                paymentStatus,
            });

            setOrders(response.orders);
            setTotal(response.pagination.total);
            setTotalPages(response.pagination.totalPages);
        } catch {
            toast.error('Failed to load orders');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [page, search, status, paymentStatus]);

    useEffect(() => {
        const timeout = setTimeout(() => {
            void loadOrders();
        }, 300);

        return () => clearTimeout(timeout);
    }, [loadOrders]);

    const handleRefresh = async () => {
        setRefreshing(true);
        await loadOrders();
    };

    const handleSearch = (value: string) => {
        setSearch(value);
        setPage(1);
    };

    const handleStatusChange = (value: string) => {
        setStatus(value);
        setPage(1);
    };

    const handlePaymentChange = (value: string) => {
        setPaymentStatus(value);
        setPage(1);
    };

    return (
        <div className="space-y-6">
            <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="flex items-center gap-2 text-sm font-medium text-lime-400">
                        <ShoppingBag size={17} />
                        Order Management
                    </div>

                    <h1 className="mt-2 text-2xl font-bold tracking-tight">
                        All Orders
                    </h1>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Monitor customer orders and payment information.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={handleRefresh}
                    disabled={refreshing || loading}
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <RefreshCw
                        size={16}
                        className={refreshing ? 'animate-spin' : ''}
                    />
                    Refresh
                </button>
            </section>

            <section className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-border bg-card p-5">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-lime-500/10 p-3 text-lime-400">
                            <ShoppingBag size={21} />
                        </div>

                        <div>
                            <p className="text-sm text-muted-foreground">
                                Total Orders
                            </p>
                            <p className="mt-1 text-2xl font-bold tabular-nums">
                                {loading ? '—' : total.toLocaleString()}
                            </p>
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border border-border bg-card p-5">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-blue-500/10 p-3 text-blue-400">
                            <Package size={21} />
                        </div>

                        <div>
                            <p className="text-sm text-muted-foreground">
                                Orders on This Page
                            </p>
                            <p className="mt-1 text-2xl font-bold tabular-nums">
                                {loading ? '—' : orders.length}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5">
                <div className="grid gap-3 md:grid-cols-3">
                    <div className="relative">
                        <Search
                            size={17}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                        />

                        <input
                            value={search}
                            onChange={(event) =>
                                handleSearch(event.target.value)
                            }
                            placeholder="Search order, buyer or product..."
                            className="h-11 w-full rounded-lg border border-border bg-background pl-10 pr-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-lime-400"
                        />
                    </div>

                    <select
                        value={status}
                        onChange={(event) =>
                            handleStatusChange(event.target.value)
                        }
                        className="h-11 rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-lime-400"
                    >
                        <option value="">All Order Status</option>
                        <option value="pending">Pending</option>
                        <option value="completed">Completed</option>
                        <option value="cancelled">Cancelled</option>
                    </select>

                    <select
                        value={paymentStatus}
                        onChange={(event) =>
                            handlePaymentChange(event.target.value)
                        }
                        className="h-11 rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-lime-400"
                    >
                        <option value="">All Payment Status</option>
                        <option value="pending">Pending</option>
                        <option value="paid">Paid</option>
                        <option value="failed">Failed</option>
                        <option value="refunded">Refunded</option>
                    </select>
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{total.toLocaleString()} orders found</span>

                    {(search || status || paymentStatus) && (
                        <button
                            type="button"
                            onClick={() => {
                                setSearch('');
                                setStatus('');
                                setPaymentStatus('');
                                setPage(1);
                            }}
                            className="font-medium text-lime-400 hover:underline"
                        >
                            Clear filters
                        </button>
                    )}
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full min-w-[850px] text-left text-sm">
                        <thead>
                            <tr className="border-b border-border text-xs uppercase tracking-wider text-muted-foreground">
                                <th className="px-3 py-4 font-medium">
                                    Order ID
                                </th>
                                <th className="px-3 py-4 font-medium">Buyer</th>
                                <th className="px-3 py-4 font-medium">Items</th>
                                <th className="px-3 py-4 font-medium">
                                    Amount
                                </th>
                                <th className="px-3 py-4 font-medium">
                                    Order Status
                                </th>
                                <th className="px-3 py-4 font-medium">
                                    Payment
                                </th>
                                <th className="px-3 py-4 text-right font-medium">
                                    Action
                                </th>
                            </tr>
                        </thead>

                        <tbody className="divide-y divide-border">
                            {loading ? (
                                <tr>
                                    <td
                                        colSpan={7}
                                        className="px-3 py-14 text-center text-muted-foreground"
                                    >
                                        Loading orders...
                                    </td>
                                </tr>
                            ) : orders.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={7}
                                        className="px-3 py-14 text-center"
                                    >
                                        <ShoppingBag
                                            size={30}
                                            className="mx-auto mb-3 text-muted-foreground"
                                        />
                                        <p className="font-medium">
                                            No orders found
                                        </p>
                                        <p className="mt-1 text-xs text-muted-foreground">
                                            Try changing your search or filters.
                                        </p>
                                    </td>
                                </tr>
                            ) : (
                                orders.map((order) => (
                                    <tr
                                        key={order._id}
                                        className="transition-colors hover:bg-muted/30"
                                    >
                                        <td className="px-3 py-4">
                                            <span className="font-mono text-xs">
                                                #{order._id.slice(-8)}
                                            </span>
                                        </td>

                                        <td className="px-3 py-4">
                                            <span className="block max-w-40 truncate font-medium">
                                                {order.buyerId}
                                            </span>
                                        </td>

                                        <td className="px-3 py-4">
                                            <span className="font-medium">
                                                {order.items?.length || 0}
                                            </span>
                                            <span className="ml-1 text-xs text-muted-foreground">
                                                products
                                            </span>
                                        </td>

                                        <td className="px-3 py-4 font-semibold tabular-nums">
                                            {formatBDT(order.totalAmount)}
                                        </td>

                                        <td className="px-3 py-4">
                                            <StatusBadge value={order.status} />
                                        </td>

                                        <td className="px-3 py-4">
                                            <StatusBadge
                                                value={order.paymentStatus}
                                            />
                                        </td>

                                        <td className="px-3 py-4 text-right">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setSelectedOrder(order)
                                                }
                                                className="inline-flex items-center gap-2 rounded-lg border border-border px-3 py-2 text-xs font-medium transition-colors hover:border-lime-400/40 hover:text-lime-400"
                                            >
                                                <Eye size={15} />
                                                Details
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                <div className="flex flex-col gap-3 border-t border-border pt-4 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-muted-foreground">
                        Page {page} of {Math.max(1, totalPages)}
                    </p>

                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() =>
                                setPage((current) => Math.max(1, current - 1))
                            }
                            disabled={page <= 1 || loading}
                            className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-2 text-xs font-medium transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            <ChevronLeft size={15} />
                            Previous
                        </button>

                        <button
                            type="button"
                            onClick={() =>
                                setPage((current) =>
                                    Math.min(totalPages, current + 1),
                                )
                            }
                            disabled={
                                page >= totalPages ||
                                loading ||
                                totalPages === 0
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-2 text-xs font-medium transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Next
                            <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            </section>

            {selectedOrder && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
                    onClick={() => setSelectedOrder(null)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="order-dialog-title"
                        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-card shadow-2xl"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="sticky top-0 flex items-center justify-between border-b border-border bg-card p-5">
                            <div>
                                <h2
                                    id="order-dialog-title"
                                    className="text-lg font-bold"
                                >
                                    Order Details
                                </h2>
                                <p className="mt-1 font-mono text-xs text-muted-foreground">
                                    #{selectedOrder._id}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setSelectedOrder(null)}
                                aria-label="Close order details"
                                className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-6 p-5">
                            <div className="grid gap-5 sm:grid-cols-2">
                                <InfoItem
                                    icon={UserRound}
                                    label="Buyer ID"
                                    value={selectedOrder.buyerId}
                                />

                                <InfoItem
                                    icon={CalendarDays}
                                    label="Order Date"
                                    value={formatDate(selectedOrder.createdAt)}
                                />

                                <InfoItem
                                    icon={Hash}
                                    label="Order ID"
                                    value={selectedOrder._id}
                                />

                                <InfoItem
                                    icon={CreditCard}
                                    label="Payment Intent"
                                    value={
                                        selectedOrder.stripePaymentIntentId ||
                                        'Not available'
                                    }
                                />
                            </div>

                            <div className="grid gap-4 rounded-xl border border-border p-4 sm:grid-cols-2">
                                <div>
                                    <p className="mb-2 text-xs text-muted-foreground">
                                        Order Status
                                    </p>
                                    <StatusBadge value={selectedOrder.status} />
                                </div>

                                <div>
                                    <p className="mb-2 text-xs text-muted-foreground">
                                        Payment Status
                                    </p>
                                    <StatusBadge
                                        value={selectedOrder.paymentStatus}
                                    />
                                </div>

                                <div>
                                    <p className="mb-1 text-xs text-muted-foreground">
                                        Paid At
                                    </p>
                                    <p className="text-sm font-medium">
                                        {formatDate(selectedOrder.paidAt)}
                                    </p>
                                </div>

                                <div>
                                    <p className="mb-1 text-xs text-muted-foreground">
                                        Total Amount
                                    </p>
                                    <p className="text-lg font-bold text-lime-400">
                                        {formatBDT(selectedOrder.totalAmount)}
                                    </p>
                                </div>
                            </div>

                            <div>
                                <h3 className="mb-3 font-semibold">
                                    Purchased Products
                                </h3>

                                <div className="space-y-3">
                                    {selectedOrder.items?.map((item, index) => (
                                        <div
                                            key={`${item.productId}-${index}`}
                                            className="flex items-center justify-between gap-4 rounded-xl border border-border p-3"
                                        >
                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-medium">
                                                    {item.title}
                                                </p>
                                                <p className="mt-1 text-xs text-muted-foreground">
                                                    Qty: {item.quantity} ×{' '}
                                                    {formatBDT(item.unitPrice)}
                                                </p>
                                            </div>

                                            <p className="shrink-0 text-sm font-semibold">
                                                {formatBDT(item.subtotal)}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="flex items-center justify-between border-t border-border pt-4">
                                <span className="text-sm text-muted-foreground">
                                    Order Total
                                </span>
                                <span className="text-xl font-bold text-lime-400">
                                    {formatBDT(selectedOrder.totalAmount)}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
