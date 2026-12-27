/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import {
    ArrowRight,
    CalendarDays,
    CheckCircle2,
    Clock3,
    CreditCard,
    Loader2,
    MessageSquare,
    Package,
    RefreshCw,
    ShoppingBag,
    Star,
    X,
    XCircle,
} from 'lucide-react';
import { toast } from 'sonner';

import { formatBDT } from '@/lib/money';
import { orderService, type Order } from '@/services/orders.service';
import { reviewsService, type Review } from '@/services/reviews.service';

interface SelectedProduct {
    productId: string;
    title: string;
}

export default function PurchasesPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);
    const [retryingId, setRetryingId] = useState<string | null>(null);
    const [expandedId, setExpandedId] = useState<string | null>(null);

    const [selectedProduct, setSelectedProduct] =
        useState<SelectedProduct | null>(null);
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [submittingReview, setSubmittingReview] = useState(false);

    const fetchData = useCallback(async () => {
        try {
            setLoading(true);

            const [orderResult, reviewResult] = await Promise.all([
                orderService.getMyOrders(),
                reviewsService.getMyReviews(),
            ]);

            setOrders(orderResult);
            setReviews(reviewResult);
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : 'Failed to load purchases.',
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void fetchData();
    }, [fetchData]);

    const handleRetryPayment = async (orderId: string) => {
        try {
            setRetryingId(orderId);

            const result = await orderService.retryPayment(orderId);

            if (!result.checkoutUrl) {
                throw new Error('Checkout URL was not returned.');
            }

            window.location.assign(result.checkoutUrl);
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : 'Unable to start payment. Please try again.',
            );
            setRetryingId(null);
        }
    };

    const openReviewDialog = (product: SelectedProduct) => {
        setSelectedProduct(product);
        setRating(5);
        setComment('');
    };

    const closeReviewDialog = () => {
        if (submittingReview) return;

        setSelectedProduct(null);
        setRating(5);
        setComment('');
    };

    const handleSubmitReview = async () => {
        if (!selectedProduct) return;

        const trimmedComment = comment.trim();

        if (trimmedComment.length < 10) {
            toast.error('Your review must contain at least 10 characters.');
            return;
        }

        if (trimmedComment.length > 1000) {
            toast.error('Your review cannot exceed 1000 characters.');
            return;
        }

        try {
            setSubmittingReview(true);

            const newReview = await reviewsService.createReview({
                productId: selectedProduct.productId,
                rating,
                comment: trimmedComment,
            });

            setReviews((previous) => [newReview, ...previous]);

            toast.success('Your review was submitted successfully.');

            setSelectedProduct(null);
            setRating(5);
            setComment('');
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : 'Unable to submit your review.',
            );
        } finally {
            setSubmittingReview(false);
        }
    };

    const isProductReviewed = (productId: string) =>
        reviews.some((review) => review.productId === productId);

    const paidCount = orders.filter(
        (order) => order.paymentStatus?.toLowerCase() === 'paid',
    ).length;

    const totalSpent = orders
        .filter((order) => order.paymentStatus?.toLowerCase() === 'paid')
        .reduce((total, order) => total + order.totalAmount, 0);

    const getPaymentStatus = (order: Order) => {
        const payment = order.paymentStatus?.toLowerCase();
        const status = order.status?.toLowerCase();

        if (payment === 'paid') {
            return {
                label: 'Paid',
                icon: CheckCircle2,
                className: 'bg-green-500/10 text-green-600',
            };
        }

        if (
            payment === 'failed' ||
            payment === 'cancelled' ||
            status === 'cancelled'
        ) {
            return {
                label: 'Failed',
                icon: XCircle,
                className: 'bg-red-500/10 text-red-500',
            };
        }

        return {
            label: 'Pending',
            icon: Clock3,
            className: 'bg-yellow-500/10 text-yellow-600',
        };
    };

    if (loading) {
        return (
            <div className="flex min-h-80 items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Header */}
            <section className="flex flex-wrap items-end justify-between gap-4">
                <div>
                    <span className="text-xs font-bold tracking-[0.2em] text-primary">
                        BUYER ACCOUNT
                    </span>

                    <h1 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                        My Purchases
                    </h1>

                    <p className="mt-2 text-sm text-muted-foreground">
                        Track your orders, payments and purchased products.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => void fetchData()}
                    disabled={loading}
                    className="inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition hover:border-primary/40 hover:text-primary disabled:opacity-50"
                >
                    <RefreshCw className="h-4 w-4" />
                    Refresh
                </button>
            </section>

            {/* Summary */}
            <section className="grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl border bg-card p-5">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                            Total Orders
                        </span>
                        <ShoppingBag className="h-5 w-5 text-primary" />
                    </div>
                    <p className="mt-4 text-2xl font-bold">{orders.length}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                        All your orders
                    </p>
                </div>

                <div className="rounded-2xl border bg-card p-5">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                            Successful Payments
                        </span>
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                    </div>
                    <p className="mt-4 text-2xl font-bold">{paidCount}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                        Completed transactions
                    </p>
                </div>

                <div className="rounded-2xl border bg-card p-5">
                    <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">
                            Total Spent
                        </span>
                        <CreditCard className="h-5 w-5 text-primary" />
                    </div>
                    <p className="mt-4 break-words text-2xl font-bold">
                        {formatBDT(totalSpent)}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                        From successful payments
                    </p>
                </div>
            </section>

            {/* Orders */}
            <section>
                <div className="mb-4 flex items-center justify-between">
                    <div>
                        <h2 className="text-lg font-bold">Order History</h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            {orders.length}{' '}
                            {orders.length === 1 ? 'order' : 'orders'} found
                        </p>
                    </div>
                </div>

                {orders.length === 0 ? (
                    <div className="rounded-2xl border border-dashed bg-card px-5 py-16 text-center">
                        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                            <Package className="h-8 w-8" />
                        </div>

                        <h2 className="mt-5 text-lg font-bold">
                            No purchases yet
                        </h2>

                        <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
                            You have not placed any orders yet. Explore
                            PixelMart and find something you love.
                        </p>

                        <Link
                            href="/products"
                            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition hover:opacity-90"
                        >
                            Explore Products
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-4">
                        {orders.map((order) => {
                            const payment = getPaymentStatus(order);
                            const StatusIcon = payment.icon;

                            const isPaid =
                                order.paymentStatus?.toLowerCase() === 'paid';

                            const isCancelled =
                                order.status?.toLowerCase() === 'cancelled';

                            const canRetry =
                                !isPaid &&
                                (order.paymentStatus?.toLowerCase() ===
                                    'pending' ||
                                    order.paymentStatus?.toLowerCase() ===
                                        'failed' ||
                                    isCancelled);

                            const expanded = expandedId === order._id;

                            return (
                                <article
                                    key={order._id}
                                    className="overflow-hidden rounded-2xl border bg-card transition hover:border-primary/30"
                                >
                                    {/* Order Header */}
                                    <div className="flex flex-wrap items-center justify-between gap-4 p-5 sm:p-6">
                                        <div className="flex min-w-0 items-center gap-3">
                                            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                                                <ShoppingBag className="h-6 w-6" />
                                            </div>

                                            <div className="min-w-0">
                                                <p className="truncate text-sm font-bold">
                                                    Order #{order._id.slice(-8)}
                                                </p>

                                                <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                                                    <CalendarDays className="h-3.5 w-3.5" />
                                                    {new Date(
                                                        order.createdAt,
                                                    ).toLocaleDateString(
                                                        'en-BD',
                                                        {
                                                            day: 'numeric',
                                                            month: 'long',
                                                            year: 'numeric',
                                                        },
                                                    )}
                                                </p>
                                            </div>
                                        </div>

                                        <span
                                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${payment.className}`}
                                        >
                                            <StatusIcon className="h-3.5 w-3.5" />
                                            {payment.label}
                                        </span>
                                    </div>

                                    {/* Order Summary */}
                                    <div className="border-t border-border/70 px-5 py-4 sm:px-6">
                                        <div className="flex flex-wrap items-center justify-between gap-4">
                                            <div>
                                                <p className="text-xs text-muted-foreground">
                                                    Products
                                                </p>
                                                <p className="mt-1 text-sm font-semibold">
                                                    {order.items.length}{' '}
                                                    {order.items.length === 1
                                                        ? 'item'
                                                        : 'items'}
                                                </p>
                                            </div>

                                            <div>
                                                <p className="text-xs text-muted-foreground">
                                                    Order Total
                                                </p>
                                                <p className="mt-1 text-lg font-bold">
                                                    {formatBDT(
                                                        order.totalAmount,
                                                    )}
                                                </p>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setExpandedId(
                                                        expanded
                                                            ? null
                                                            : order._id,
                                                    )
                                                }
                                                className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition hover:border-primary/40 hover:text-primary"
                                            >
                                                {expanded
                                                    ? 'Hide Details'
                                                    : 'View Details'}
                                                <ArrowRight
                                                    className={`h-3.5 w-3.5 transition-transform ${expanded ? 'rotate-90' : ''}`}
                                                />
                                            </button>
                                        </div>
                                    </div>

                                    {/* Expanded Items */}
                                    {expanded && (
                                        <div className="space-y-3 border-t border-border/70 bg-muted/20 px-5 py-4 sm:px-6">
                                            <h3 className="text-sm font-bold">
                                                Purchased Items
                                            </h3>

                                            {order.items.map((item, index) => {
                                                const productId = String(
                                                    item.productId,
                                                );

                                                const reviewed =
                                                    isProductReviewed(
                                                        productId,
                                                    );

                                                return (
                                                    <div
                                                        key={`${productId}-${index}`}
                                                        className="flex flex-col gap-3 rounded-xl border bg-card p-3 sm:flex-row sm:items-center sm:justify-between"
                                                    >
                                                        <div className="min-w-0">
                                                            {item.slug ? (
                                                                <Link
                                                                    href={`/products/${item.slug}`}
                                                                    className="truncate text-sm font-semibold transition hover:text-primary hover:underline"
                                                                >
                                                                    {item.title}
                                                                </Link>
                                                            ) : (
                                                                <p className="truncate text-sm font-semibold">
                                                                    {item.title}
                                                                </p>
                                                            )}

                                                            <p className="mt-1 text-xs text-muted-foreground">
                                                                {formatBDT(
                                                                    item.unitPrice,
                                                                )}{' '}
                                                                ×{' '}
                                                                {item.quantity}
                                                            </p>
                                                        </div>

                                                        <div className="flex flex-wrap items-center justify-between gap-3 sm:justify-end">
                                                            <p className="text-sm font-bold">
                                                                {formatBDT(
                                                                    item.subtotal,
                                                                )}
                                                            </p>

                                                            {isPaid &&
                                                                (reviewed ? (
                                                                    <span className="inline-flex items-center gap-1.5 rounded-lg bg-green-500/10 px-3 py-2 text-xs font-semibold text-green-600">
                                                                        <CheckCircle2
                                                                            size={
                                                                                14
                                                                            }
                                                                        />
                                                                        Reviewed
                                                                    </span>
                                                                ) : (
                                                                    <button
                                                                        type="button"
                                                                        onClick={() =>
                                                                            openReviewDialog(
                                                                                {
                                                                                    productId,
                                                                                    title: item.title,
                                                                                },
                                                                            )
                                                                        }
                                                                        className="inline-flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-2 text-xs font-bold text-primary transition hover:bg-primary hover:text-primary-foreground"
                                                                    >
                                                                        <Star
                                                                            size={
                                                                                14
                                                                            }
                                                                        />
                                                                        Write a
                                                                        Review
                                                                    </button>
                                                                ))}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    )}

                                    {/* Footer Actions */}
                                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/70 bg-muted/10 px-5 py-4 sm:px-6">
                                        <p className="text-xs text-muted-foreground">
                                            Payment:{' '}
                                            <span className="font-semibold capitalize text-foreground">
                                                {order.paymentStatus}
                                            </span>
                                        </p>

                                        {canRetry ? (
                                            <button
                                                type="button"
                                                disabled={
                                                    retryingId === order._id
                                                }
                                                onClick={() =>
                                                    void handleRetryPayment(
                                                        order._id,
                                                    )
                                                }
                                                className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                                            >
                                                {retryingId === order._id ? (
                                                    <Loader2 className="h-4 w-4 animate-spin" />
                                                ) : (
                                                    <RefreshCw className="h-4 w-4" />
                                                )}
                                                {order.paymentStatus?.toLowerCase() ===
                                                    'failed' || isCancelled
                                                    ? 'Retry Payment'
                                                    : 'Pay Now'}
                                            </button>
                                        ) : isPaid ? (
                                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-green-600">
                                                <CheckCircle2 className="h-4 w-4" />
                                                Payment completed
                                            </span>
                                        ) : null}
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                )}
            </section>

            {/* Review Dialog */}
            {selectedProduct && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
                    onClick={closeReviewDialog}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="review-dialog-title"
                        className="w-full max-w-lg rounded-2xl border border-border bg-card p-5 shadow-2xl sm:p-7"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <span className="text-xs font-bold tracking-widest text-primary">
                                    SHARE YOUR EXPERIENCE
                                </span>
                                <h2
                                    id="review-dialog-title"
                                    className="mt-2 text-xl font-bold"
                                >
                                    Write a Review
                                </h2>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    {selectedProduct.title}
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={closeReviewDialog}
                                disabled={submittingReview}
                                aria-label="Close review dialog"
                                className="rounded-lg p-2 text-muted-foreground transition hover:bg-muted hover:text-foreground disabled:opacity-50"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="mt-7">
                            <p className="text-sm font-semibold">Your Rating</p>

                            <div className="mt-3 flex items-center gap-2">
                                {Array.from({ length: 5 }).map((_, index) => {
                                    const value = index + 1;

                                    return (
                                        <button
                                            key={value}
                                            type="button"
                                            disabled={submittingReview}
                                            onClick={() => setRating(value)}
                                            aria-label={`Rate ${value} out of 5`}
                                            className="rounded-lg p-1 transition hover:scale-110 disabled:cursor-not-allowed"
                                        >
                                            <Star
                                                size={30}
                                                className={
                                                    value <= rating
                                                        ? 'fill-primary text-primary'
                                                        : 'text-muted-foreground/30'
                                                }
                                            />
                                        </button>
                                    );
                                })}

                                <span className="ml-2 text-sm font-bold text-primary">
                                    {rating}/5
                                </span>
                            </div>
                        </div>

                        <div className="mt-6">
                            <div className="flex items-center justify-between gap-3">
                                <label
                                    htmlFor="review-comment"
                                    className="text-sm font-semibold"
                                >
                                    Your Review
                                </label>
                                <span className="text-xs text-muted-foreground">
                                    {comment.length}/1000
                                </span>
                            </div>

                            <textarea
                                id="review-comment"
                                value={comment}
                                onChange={(event) =>
                                    setComment(event.target.value)
                                }
                                disabled={submittingReview}
                                rows={5}
                                maxLength={1000}
                                placeholder="Share what you liked about this product..."
                                className="mt-3 w-full resize-none rounded-xl border border-border bg-background px-4 py-3 text-sm leading-6 outline-none transition placeholder:text-muted-foreground/60 focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:opacity-60"
                            />

                            <p className="mt-2 text-xs text-muted-foreground">
                                Minimum 10 characters. Be honest and helpful.
                            </p>
                        </div>

                        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                            <button
                                type="button"
                                onClick={closeReviewDialog}
                                disabled={submittingReview}
                                className="rounded-xl border border-border px-5 py-3 text-sm font-semibold transition hover:bg-muted disabled:opacity-50"
                            >
                                Cancel
                            </button>

                            <button
                                type="button"
                                onClick={() => void handleSubmitReview()}
                                disabled={
                                    submittingReview ||
                                    comment.trim().length < 10
                                }
                                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-bold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {submittingReview ? (
                                    <Loader2
                                        size={17}
                                        className="animate-spin"
                                    />
                                ) : (
                                    <MessageSquare size={17} />
                                )}
                                Submit Review
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
