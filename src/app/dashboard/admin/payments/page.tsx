
'use client';

import { useCallback, useEffect, useState } from 'react';
import {
    CreditCard,
    Search,
    RefreshCw,
    ChevronLeft,
    ChevronRight,
    Eye,
    X,
    Hash,
    CalendarDays,
    Wallet,
    CheckCircle2,
    Clock3,
    XCircle,
    ExternalLink,
} from 'lucide-react';
import { toast } from 'sonner';

import {
    orderService,
    type AdminOrder,
} from '@/services/orders.service';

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

const paymentStyles: Record<string, string> = {
    paid: 'border-lime-500/20 bg-lime-500/10 text-lime-400',
    pending: 'border-amber-500/20 bg-amber-500/10 text-amber-400',
    failed: 'border-red-500/20 bg-red-500/10 text-red-400',
    refunded: 'border-purple-500/20 bg-purple-500/10 text-purple-400',
};

function PaymentBadge({ status }: { status: string }) {
    const value = status?.toLowerCase() || 'unknown';

    return (
        <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium capitalize ${
                paymentStyles[value] ||
                'border-border bg-muted text-muted-foreground'
            }`}
        >
            {value === 'paid' && <CheckCircle2 size={13} />}
            {value === 'pending' && <Clock3 size={13} />}
            {value === 'failed' && <XCircle size={13} />}
            {value.replaceAll('_', ' ')}
        </span>
    );
}

export default function AdminPaymentsPage() {
    const [orders, setOrders] = useState<AdminOrder[]>([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);

    const [search, setSearch] = useState('');
    const [paymentStatus, setPaymentStatus] = useState('');
    const [page, setPage] = useState(1);

    const [total, setTotal] = useState(0);
    const [totalPages, setTotalPages] = useState(0);

    const [selectedPayment, setSelectedPayment] =
        useState<AdminOrder | null>(null);

    const loadPayments = useCallback(async () => {
        try {
            const response = await orderService.getAllOrders({
                page,
                limit: 10,
                search: search.trim(),
                paymentStatus,
            });

            setOrders(response.orders);
            setTotal(response.pagination.total);
            setTotalPages(response.pagination.totalPages);
        } catch {
            toast.error('Failed to load payment records');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    }, [page, search, paymentStatus]);

    useEffect(() => {
        const timeout = setTimeout(() => {
            void loadPayments();
        }, 300);

        return () => clearTimeout(timeout);
    }, [loadPayments]);

    const handleRefresh = async () => {
        setRefreshing(true);
        await loadPayments();
    };

    const pagePaidAmount = orders
        .filter((order) => order.paymentStatus === 'paid')
        .reduce((sum, order) => sum + order.totalAmount, 0);

    const pagePendingCount = orders.filter(
        (order) => order.paymentStatus === 'pending',
    ).length;

    const pageFailedCount = orders.filter(
        (order) => order.paymentStatus === 'failed',
    ).length;

    return (
        <div className="space-y-6">
            <section className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <div className="flex items-center gap-2 text-sm font-medium text-lime-400">
                        <CreditCard size={17} />
                        Payment Management
                    </div>

                    <h1 className="mt-2 text-2xl font-bold tracking-tight">
                        Payments
                    </h1>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Monitor payment transactions and Stripe payment records.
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

            <section className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-border bg-card p-5">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-lime-500/10 p-3 text-lime-400">
                            <Wallet size={21} />
                        </div>

                        <div>
                            <p className="text-sm text-muted-foreground">
                                Paid Amount
                            </p>
                            <p className="mt-1 text-xl font-bold tabular-nums">
                                {loading ? '—' : formatBDT(pagePaidAmount)}
                            </p>
                        </div>
                    </div>
                    <p className="mt-3 text-xs text-muted-foreground">
                        Paid orders on this page
                    </p>
                </div>

                <div className="rounded-xl border border-border bg-card p-5">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-amber-500/10 p-3 text-amber-400">
                            <Clock3 size={21} />
                        </div>

                        <div>
                            <p className="text-sm text-muted-foreground">
                                Pending Payments
                            </p>
                            <p className="mt-1 text-2xl font-bold tabular-nums">
                                {loading ? '—' : pagePendingCount}
                            </p>
                        </div>
                    </div>
                    <p className="mt-3 text-xs text-muted-foreground">
                        Pending records on this page
                    </p>
                </div>

                <div className="rounded-xl border border-border bg-card p-5">
                    <div className="flex items-center gap-3">
                        <div className="rounded-xl bg-red-500/10 p-3 text-red-400">
                            <XCircle size={21} />
                        </div>

                        <div>
                            <p className="text-sm text-muted-foreground">
                                Failed Payments
                            </p>
                            <p className="mt-1 text-2xl font-bold tabular-nums">
                                {loading ? '—' : pageFailedCount}
                            </p>
                        </div>
                    </div>
                    <p className="mt-3 text-xs text-muted-foreground">
                        Failed records on this page
                    </p>
                </div>
            </section>

            <section className="space-y-4 rounded-xl border border-border bg-card p-4 sm:p-5">
                <div className="grid gap-3 md:grid-cols-2">
                    <div className="relative">
                        <Search
                            size={17}
                            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                        />

                        <input
                            value={search}
                            onChange={(event) => {
                                setSearch(event.target.value);
                                setPage(1);
                            }}
                            placeholder="Search order ID, buyer or product..."
                            className="h-11 w-full rounded-lg border border-border bg-background pl-10 pr-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-lime-400"
                        />
                    </div>

                    <select
                        value={paymentStatus}
                        onChange={(event) => {
                            setPaymentStatus(event.target.value);
                            setPage(1);
                        }}
                        className="h-11 rounded-lg border border-border bg-background px-3 text-sm outline-none focus:border-lime-400"
                    >
                        <option value="">All Payment Status</option>
                        <option value="paid">Paid</option>
                        <option value="pending">Pending</option>
                        <option value="failed">Failed</option>
                        <option value="refunded">Refunded</option>
                    </select>
                </div>

                <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>{total.toLocaleString()} payment records found</span>

                    {(search || paymentStatus) && (
                        <button
                            type="button"
                            onClick={() => {
                                setSearch('');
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
                                <th className="px-3 py-4 font-medium">
                                    Buyer ID
                                </th>
                                <th className="px-3 py-4 font-medium">
                                    Amount
                                </th>
                                <th className="px-3 py-4 font-medium">
                                    Payment Status
                                </th>
                                <th className="px-3 py-4 font-medium">
                                    Payment Intent
                                </th>
                                <th className="px-3 py-4 font-medium">
                                    Date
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
                                        Loading payment records...
                                    </td>
                                </tr>
                            ) : orders.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={7}
                                        className="px-3 py-14 text-center"
                                    >
                                        <CreditCard
                                            size={30}
                                            className="mx-auto mb-3 text-muted-foreground"
                                        />
                                        <p className="font-medium">
                                            No payment records found
                                        </p>
                                        <p className="mt-1 text-xs text-muted-foreground">
                                            Try changing your search or filter.
                                        </p>
                                    </td>
                                </tr>
                            ) : (
                                orders.map((order) => (
                                    <tr
                                        key={order._id}
                                        className="transition-colors hover:bg-muted/30"
                                    >
                                        <td className="px-3 py-4 font-mono text-xs">
                                            #{order._id.slice(-8)}
                                        </td>

                                        <td className="px-3 py-4">
                                            <span className="block max-w-36 truncate text-xs">
                                                {order.buyerId}
                                            </span>
                                        </td>

                                        <td className="px-3 py-4 font-semibold tabular-nums">
                                            {formatBDT(order.totalAmount)}
                                        </td>

                                        <td className="px-3 py-4">
                                            <PaymentBadge
                                                status={order.paymentStatus}
                                            />
                                        </td>

                                        <td className="px-3 py-4">
                                            <span className="block max-w-36 truncate font-mono text-xs text-muted-foreground">
                                                {order.stripePaymentIntentId ||
                                                    'N/A'}
                                            </span>
                                        </td>

                                        <td className="px-3 py-4 text-xs text-muted-foreground">
                                            {formatDate(
                                                order.paidAt || order.createdAt,
                                            )}
                                        </td>

                                        <td className="px-3 py-4 text-right">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setSelectedPayment(order)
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
                                page >= totalPages || loading || totalPages === 0
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-2 text-xs font-medium transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            Next
                            <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            </section>

            {selectedPayment && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
                    onClick={() => setSelectedPayment(null)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="payment-dialog-title"
                        className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-border bg-card shadow-2xl"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="sticky top-0 flex items-center justify-between border-b border-border bg-card p-5">
                            <div>
                                <h2
                                    id="payment-dialog-title"
                                    className="text-lg font-bold"
                                >
                                    Payment Details
                                </h2>
                                <p className="mt-1 font-mono text-xs text-muted-foreground">
                                    #{selectedPayment._id}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() => setSelectedPayment(null)}
                                aria-label="Close payment details"
                                className="rounded-lg p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="space-y-6 p-5">
                            <div className="rounded-xl border border-border bg-muted/20 p-5 text-center">
                                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-lime-500/10 text-lime-400">
                                    <CreditCard size={24} />
                                </div>

                                <p className="mt-3 text-xs text-muted-foreground">
                                    Order Amount
                                </p>

                                <p className="mt-1 text-3xl font-bold text-lime-400">
                                    {formatBDT(selectedPayment.totalAmount)}
                                </p>

                                <div className="mt-3">
                                    <PaymentBadge
                                        status={selectedPayment.paymentStatus}
                                    />
                                </div>
                            </div>

                            <div className="grid gap-5 sm:grid-cols-2">
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Order ID
                                    </p>
                                    <p className="mt-1 break-all font-mono text-xs font-medium">
                                        {selectedPayment._id}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Buyer ID
                                    </p>
                                    <p className="mt-1 break-all text-xs font-medium">
                                        {selectedPayment.buyerId}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Order Date
                                    </p>
                                    <p className="mt-1 text-sm font-medium">
                                        {formatDate(selectedPayment.createdAt)}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Paid Date
                                    </p>
                                    <p className="mt-1 text-sm font-medium">
                                        {formatDate(selectedPayment.paidAt)}
                                    </p>
                                </div>
                            </div>

                            <div className="space-y-4 rounded-xl border border-border p-4">
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Stripe Payment Intent
                                    </p>
                                    <p className="mt-1 break-all font-mono text-xs">
                                        {selectedPayment.stripePaymentIntentId ||
                                            'Not available'}
                                    </p>
                                </div>

                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Stripe Checkout Session
                                    </p>
                                    <p className="mt-1 break-all font-mono text-xs">
                                        {selectedPayment.stripeSessionId ||
                                            'Not available'}
                                    </p>
                                </div>
                            </div>

                            <div>
                                <h3 className="mb-3 font-semibold">
                                    Transaction Items
                                </h3>

                                <div className="space-y-3">
                                    {selectedPayment.items?.map(
                                        (item, index) => (
                                            <div
                                                key={`${item.productId}-${index}`}
                                                className="flex items-center justify-between gap-4 rounded-xl border border-border p-3"
                                            >
                                                <div className="min-w-0">
                                                    <p className="truncate text-sm font-medium">
                                                        {item.title}
                                                    </p>
                                                    <p className="mt-1 text-xs text-muted-foreground">
                                                        Quantity: {item.quantity}
                                                    </p>
                                                </div>

                                                <p className="shrink-0 text-sm font-semibold">
                                                    {formatBDT(item.subtotal)}
                                                </p>
                                            </div>
                                        ),
                                    )}
                                </div>
                            </div>

                            <div className="flex items-center justify-between border-t border-border pt-4">
                                <span className="text-sm text-muted-foreground">
                                    Total
                                </span>
                                <span className="text-lg font-bold">
                                    {formatBDT(selectedPayment.totalAmount)}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
