'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import {
    Star,
    Search,
    Trash2,
    MessageSquare,
    ChevronLeft,
    ChevronRight,
    Loader2,
    RefreshCw,
    Eye,
    X,
    UserRound,
    Package,
    CalendarDays,
} from 'lucide-react';
import { toast } from 'sonner';

import { reviewsService, type Review } from '@/services/reviews.service';

import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
} from '@/components/ui/alert-dialog';

const LIMIT = 10;

const formatDate = (date: string) =>
    new Intl.DateTimeFormat('en-BD', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    }).format(new Date(date));

const StarRating = ({ rating }: { rating: number }) => (
    <div className="flex items-center gap-1">
        {Array.from({ length: 5 }).map((_, index) => (
            <Star
                key={index}
                size={14}
                className={
                    index < rating
                        ? 'fill-lime-400 text-lime-400'
                        : 'text-muted-foreground/30'
                }
            />
        ))}
        <span className="ml-1 text-sm font-semibold">{rating}.0</span>
    </div>
);

export default function AdminReviewsPage() {
    const [reviews, setReviews] = useState<Review[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [rating, setRating] = useState('');
    const [page, setPage] = useState(1);
    const [total, setTotal] = useState(0);
    const [totalPages, setTotalPages] = useState(1);

    const [selectedReview, setSelectedReview] = useState<Review | null>(null);
    const [deleteTarget, setDeleteTarget] = useState<Review | null>(null);
    const [deleting, setDeleting] = useState(false);

    const fetchReviews = useCallback(async () => {
        try {
            setLoading(true);

            const result = await reviewsService.getAllReviews({
                page,
                limit: LIMIT,
                search,
                rating: rating ? Number(rating) : undefined,
            });

            setReviews(result.reviews);
            setTotal(result.pagination.total);
            setTotalPages(Math.max(1, result.pagination.totalPages));
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : 'Failed to load reviews',
            );
        } finally {
            setLoading(false);
        }
    }, [page, search, rating]);

    useEffect(() => {
        const timeout = setTimeout(() => {
            void fetchReviews();
        }, 300);

        return () => clearTimeout(timeout);
    }, [fetchReviews]);

    const handleSearch = (value: string) => {
        setSearch(value);
        setPage(1);
    };

    const handleRating = (value: string) => {
        setRating(value);
        setPage(1);
    };

    const handleDelete = async () => {
        if (!deleteTarget) return;

        try {
            setDeleting(true);

            await reviewsService.deleteReview(deleteTarget._id);

            toast.success('Review deleted successfully');
            setDeleteTarget(null);
            setSelectedReview(null);

            if (reviews.length === 1 && page > 1) {
                setPage((current) => current - 1);
            } else {
                await fetchReviews();
            }
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : 'Failed to delete review',
            );
        } finally {
            setDeleting(false);
        }
    };

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div>
                    <div className="flex items-center gap-2">
                        <div className="rounded-xl bg-lime-400/10 p-2.5 text-lime-400">
                            <MessageSquare size={22} />
                        </div>
                        <h1 className="text-2xl font-bold tracking-tight">
                            Reviews Management
                        </h1>
                    </div>

                    <p className="mt-2 text-sm text-muted-foreground">
                        Monitor customer feedback and manage product reviews.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => void fetchReviews()}
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-4 py-2.5 text-sm font-semibold transition hover:bg-muted disabled:opacity-50"
                >
                    <RefreshCw
                        size={16}
                        className={loading ? 'animate-spin' : ''}
                    />
                    Refresh
                </button>
            </div>

            {/* Summary */}
            <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-border bg-card p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-muted-foreground">
                            Total Reviews
                        </p>
                        <MessageSquare className="text-lime-400" size={20} />
                    </div>

                    <p className="mt-3 text-3xl font-bold tabular-nums">
                        {total.toLocaleString()}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                        Reviews matching current filters
                    </p>
                </div>

                <div className="rounded-2xl border border-border bg-card p-5">
                    <div className="flex items-center justify-between">
                        <p className="text-sm text-muted-foreground">
                            Reviews on This Page
                        </p>
                        <Star
                            className="fill-lime-400 text-lime-400"
                            size={20}
                        />
                    </div>

                    <p className="mt-3 text-3xl font-bold tabular-nums">
                        {reviews.length}
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                        Currently displayed
                    </p>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row">
                <div className="relative flex-1">
                    <Search
                        size={18}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                    <input
                        type="search"
                        value={search}
                        onChange={(event) => handleSearch(event.target.value)}
                        placeholder="Search product, buyer ID or comment..."
                        className="h-11 w-full rounded-xl border border-border bg-background pl-10 pr-4 text-sm outline-none transition focus:border-lime-400"
                    />
                </div>

                <select
                    value={rating}
                    onChange={(event) => handleRating(event.target.value)}
                    className="h-11 rounded-xl border border-border bg-background px-4 text-sm outline-none focus:border-lime-400"
                >
                    <option value="">All Ratings</option>
                    <option value="5">5 Stars</option>
                    <option value="4">4 Stars</option>
                    <option value="3">3 Stars</option>
                    <option value="2">2 Stars</option>
                    <option value="1">1 Star</option>
                </select>
            </div>

            {/* Reviews */}
            <div className="overflow-hidden rounded-2xl border border-border bg-card">
                <div className="flex items-center justify-between border-b border-border px-5 py-4">
                    <h2 className="font-semibold">Customer Reviews</h2>
                    <span className="text-xs text-muted-foreground">
                        {total.toLocaleString()} results
                    </span>
                </div>

                {loading ? (
                    <div className="flex min-h-64 items-center justify-center">
                        <Loader2
                            size={28}
                            className="animate-spin text-lime-400"
                        />
                    </div>
                ) : reviews.length === 0 ? (
                    <div className="flex min-h-64 flex-col items-center justify-center px-5 text-center">
                        <MessageSquare
                            size={36}
                            className="mb-3 text-muted-foreground/40"
                        />
                        <h3 className="font-semibold">No reviews found</h3>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Try changing your search or rating filter.
                        </p>
                    </div>
                ) : (
                    <>
                        <div className="divide-y divide-border">
                            {reviews.map((review) => (
                                <div
                                    key={review._id}
                                    className="flex flex-col gap-4 p-5 transition hover:bg-muted/20 sm:flex-row sm:items-start"
                                >
                                    {/* Product image */}
                                    <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-xl border border-border bg-muted">
                                        {review.productImageUrl ? (
                                            <Image
                                                src={review.productImageUrl}
                                                alt={review.productTitle}
                                                fill
                                                sizes="64px"
                                                className="object-cover"
                                            />
                                        ) : (
                                            <div className="flex h-full items-center justify-center">
                                                <Package
                                                    size={24}
                                                    className="text-muted-foreground"
                                                />
                                            </div>
                                        )}
                                    </div>

                                    {/* Review info */}
                                    <div className="min-w-0 flex-1">
                                        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                                            <div>
                                                <h3 className="font-semibold">
                                                    {review.productTitle}
                                                </h3>
                                                <div className="mt-1">
                                                    <StarRating
                                                        rating={review.rating}
                                                    />
                                                </div>
                                            </div>

                                            <span className="flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground">
                                                <CalendarDays size={13} />
                                                {formatDate(review.createdAt)}
                                            </span>
                                        </div>

                                        <p className="mt-3 line-clamp-2 text-sm leading-6 text-muted-foreground">
                                            {review.comment}
                                        </p>

                                        <div className="mt-3 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                                            <UserRound size={13} />
                                            <span className="max-w-48 truncate">
                                                {review.buyerId}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex shrink-0 gap-2 sm:flex-col">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setSelectedReview(review)
                                            }
                                            title="View review"
                                            className="flex h-9 items-center justify-center gap-2 rounded-lg border border-border px-3 text-xs font-semibold transition hover:bg-muted"
                                        >
                                            <Eye size={15} />
                                            View
                                        </button>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setDeleteTarget(review)
                                            }
                                            title="Delete review"
                                            className="flex h-9 items-center justify-center gap-2 rounded-lg border border-red-500/20 px-3 text-xs font-semibold text-red-500 transition hover:bg-red-500/10"
                                        >
                                            <Trash2 size={15} />
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Pagination */}
                        <div className="flex flex-col gap-3 border-t border-border px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                            <p className="text-xs text-muted-foreground">
                                Page {page} of {totalPages} · {total} reviews
                            </p>

                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    disabled={page <= 1 || loading}
                                    onClick={() =>
                                        setPage((current) => current - 1)
                                    }
                                    className="flex h-9 items-center gap-1 rounded-lg border border-border px-3 text-sm transition hover:bg-muted disabled:opacity-40"
                                >
                                    <ChevronLeft size={16} />
                                    Previous
                                </button>

                                <button
                                    type="button"
                                    disabled={page >= totalPages || loading}
                                    onClick={() =>
                                        setPage((current) => current + 1)
                                    }
                                    className="flex h-9 items-center gap-1 rounded-lg border border-border px-3 text-sm transition hover:bg-muted disabled:opacity-40"
                                >
                                    Next
                                    <ChevronRight size={16} />
                                </button>
                            </div>
                        </div>
                    </>
                )}
            </div>

            {/* Review Details Dialog */}
            {selectedReview && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget) {
                            setSelectedReview(null);
                        }
                    }}
                >
                    <div className="w-full max-w-xl overflow-hidden rounded-2xl border border-border bg-card shadow-2xl">
                        <div className="flex items-center justify-between border-b border-border p-5">
                            <h2 className="text-lg font-bold">
                                Review Details
                            </h2>
                            <button
                                type="button"
                                onClick={() => setSelectedReview(null)}
                                className="rounded-lg p-2 transition hover:bg-muted"
                            >
                                <X size={18} />
                            </button>
                        </div>

                        <div className="space-y-5 p-5">
                            <div>
                                <p className="text-xs text-muted-foreground">
                                    Product
                                </p>
                                <p className="mt-1 font-semibold">
                                    {selectedReview.productTitle}
                                </p>
                            </div>

                            <div>
                                <p className="text-xs text-muted-foreground">
                                    Rating
                                </p>
                                <div className="mt-2">
                                    <StarRating
                                        rating={selectedReview.rating}
                                    />
                                </div>
                            </div>

                            <div>
                                <p className="text-xs text-muted-foreground">
                                    Customer Comment
                                </p>
                                <p className="mt-2 whitespace-pre-wrap rounded-xl bg-muted/40 p-4 text-sm leading-7">
                                    {selectedReview.comment}
                                </p>
                            </div>

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Buyer ID
                                    </p>
                                    <p className="mt-1 break-all text-sm">
                                        {selectedReview.buyerId}
                                    </p>
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">
                                        Review Date
                                    </p>
                                    <p className="mt-1 text-sm">
                                        {formatDate(selectedReview.createdAt)}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end border-t border-border p-5">
                            <button
                                type="button"
                                onClick={() => setDeleteTarget(selectedReview)}
                                className="flex items-center gap-2 rounded-xl bg-red-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600"
                            >
                                <Trash2 size={16} />
                                Delete Review
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Delete Confirmation */}
            <AlertDialog
                open={!!deleteTarget}
                onOpenChange={(open) => {
                    if (!open && !deleting) setDeleteTarget(null);
                }}
            >
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle>Delete this review?</AlertDialogTitle>
                        <AlertDialogDescription>
                            This action cannot be undone. The review will be
                            permanently removed from the marketplace.
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    <AlertDialogFooter>
                        <AlertDialogCancel disabled={deleting}>
                            Cancel
                        </AlertDialogCancel>
                        <AlertDialogAction
                            disabled={deleting}
                            onClick={(event) => {
                                event.preventDefault();
                                void handleDelete();
                            }}
                            className="bg-red-500 text-white hover:bg-red-600"
                        >
                            {deleting ? (
                                <>
                                    <Loader2
                                        size={15}
                                        className="mr-2 animate-spin"
                                    />
                                    Deleting...
                                </>
                            ) : (
                                'Delete Review'
                            )}
                        </AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </div>
    );
}
