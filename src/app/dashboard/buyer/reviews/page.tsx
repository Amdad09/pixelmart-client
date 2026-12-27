'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useState } from 'react';
import { ArrowUpRight, MessageSquare, RefreshCw, Star } from 'lucide-react';
import { toast } from 'sonner';

import { reviewsService, type Review } from '@/services/reviews.service';

export default function BuyerReviewsPage() {
    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchReviews = useCallback(async () => {
        try {
            setLoading(true);
            setError('');

            const data = await reviewsService.getMyReviews();
            setReviews(data);
        } catch (err) {
            const message =
                err instanceof Error
                    ? err.message
                    : 'Failed to load your reviews.';

            setError(message);
            toast.error(message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        fetchReviews();
    }, [fetchReviews]);

    const averageRating =
        reviews.length > 0
            ? reviews.reduce((total, review) => total + review.rating, 0) /
              reviews.length
            : 0;

    return (
        <div className="mx-auto max-w-6xl space-y-8 p-4 sm:p-6 lg:p-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                    <div className="mb-3 flex items-center gap-2 text-sm font-medium text-primary">
                        <MessageSquare size={16} />
                        Buyer Dashboard
                    </div>

                    <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                        My Reviews
                    </h1>

                    <p className="mt-2 text-sm text-muted-foreground">
                        Your feedback helps other buyers make better decisions.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={fetchReviews}
                    disabled={loading}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-border px-4 text-sm font-semibold transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <RefreshCw
                        size={15}
                        className={loading ? 'animate-spin' : ''}
                    />
                    Refresh
                </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-border bg-card p-5">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <MessageSquare size={16} />
                        Total Reviews
                    </div>
                    <p className="mt-3 text-3xl font-bold tabular-nums">
                        {loading ? '—' : reviews.length}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                        Reviews submitted by you
                    </p>
                </div>

                <div className="rounded-2xl border border-border bg-card p-5">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Star size={16} className="text-primary" />
                        Average Rating Given
                    </div>
                    <p className="mt-3 text-3xl font-bold tabular-nums">
                        {loading ? '—' : averageRating.toFixed(1)}
                        {!loading && (
                            <span className="ml-2 text-sm font-medium text-muted-foreground">
                                / 5
                            </span>
                        )}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                        Your average product rating
                    </p>
                </div>
            </div>

            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-bold">Review History</h2>
                    {!loading && (
                        <span className="text-xs text-muted-foreground">
                            {reviews.length}{' '}
                            {reviews.length === 1 ? 'review' : 'reviews'}
                        </span>
                    )}
                </div>

                {loading ? (
                    <div className="grid gap-4">
                        {Array.from({ length: 3 }).map((_, index) => (
                            <div
                                key={index}
                                className="animate-pulse rounded-2xl border border-border bg-card p-5"
                            >
                                <div className="flex gap-4">
                                    <div className="h-20 w-20 shrink-0 rounded-xl bg-muted" />
                                    <div className="flex-1 space-y-3">
                                        <div className="h-4 w-2/3 rounded bg-muted" />
                                        <div className="h-3 w-1/3 rounded bg-muted" />
                                        <div className="h-3 w-full rounded bg-muted" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : error ? (
                    <div className="rounded-2xl border border-destructive/30 bg-destructive/5 p-8 text-center">
                        <p className="font-semibold">
                            Could not load your reviews
                        </p>
                        <p className="mt-2 text-sm text-muted-foreground">
                            {error}
                        </p>
                        <button
                            type="button"
                            onClick={fetchReviews}
                            className="mt-5 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                        >
                            Try Again
                        </button>
                    </div>
                ) : reviews.length === 0 ? (
                    <div className="rounded-2xl border border-dashed border-border bg-card/50 px-6 py-16 text-center">
                        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                            <MessageSquare size={25} />
                        </div>

                        <h3 className="mt-5 text-lg font-bold">
                            No reviews yet
                        </h3>

                        <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
                            Once you purchase a product, you can share your
                            experience and help other buyers.
                        </p>

                        <Link
                            href="/products"
                            className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
                        >
                            Explore Products
                            <ArrowUpRight size={16} />
                        </Link>
                    </div>
                ) : (
                    <div className="grid gap-4">
                        {reviews.map((review) => (
                            <article
                                key={review._id}
                                className="rounded-2xl border border-border bg-card p-4 transition hover:border-primary/30 sm:p-5"
                            >
                                <div className="flex flex-col gap-4 sm:flex-row">
                                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-border bg-muted">
                                        {review.productImageUrl ? (
                                            <Image
                                                src={review.productImageUrl}
                                                alt={review.productTitle}
                                                fill
                                                sizes="80px"
                                                className="object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center text-muted-foreground">
                                                <MessageSquare size={24} />
                                            </div>
                                        )}
                                    </div>

                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                                            <div className="min-w-0">
                                                <Link
                                                    href={`/products/${review.productSlug}`}
                                                    className="inline-flex max-w-full items-center gap-2 font-semibold transition hover:text-primary"
                                                >
                                                    <span className="truncate">
                                                        {review.productTitle}
                                                    </span>
                                                    <ArrowUpRight
                                                        size={15}
                                                        className="shrink-0"
                                                    />
                                                </Link>

                                                <div className="mt-2 flex items-center gap-1">
                                                    {Array.from({
                                                        length: 5,
                                                    }).map((_, index) => (
                                                        <Star
                                                            key={index}
                                                            size={15}
                                                            className={
                                                                index <
                                                                review.rating
                                                                    ? 'fill-primary text-primary'
                                                                    : 'text-muted-foreground/30'
                                                            }
                                                        />
                                                    ))}

                                                    <span className="ml-1 text-xs font-semibold text-muted-foreground">
                                                        {review.rating}/5
                                                    </span>
                                                </div>
                                            </div>

                                            <span className="shrink-0 text-xs text-muted-foreground">
                                                {new Date(
                                                    review.createdAt,
                                                ).toLocaleDateString('en-GB', {
                                                    day: 'numeric',
                                                    month: 'short',
                                                    year: 'numeric',
                                                })}
                                            </span>
                                        </div>

                                        <p className="mt-4 text-sm leading-7 text-muted-foreground">
                                            {review.comment}
                                        </p>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
