/* eslint-disable react/jsx-no-undef */
'use client';
import { Check, Package, Search, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import {
    ProductPreviewDialog,
    RejectionReasonDialog,
} from './AdminProductDialogs';

import type { AdminProductPreview } from './AdminProductDialogs';
import {
    adminProductService,
    type AdminProduct,
} from '@/services/admin-product.service';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '@/components/ui/alert-dialog';
import { Button } from '@/components/ui/button';
import { formatDate } from '@/lib/date';

export default function AdminProductsTable() {
    const [products, setProducts] = useState<AdminProduct[]>([]);
    const [search, setSearch] = useState('');
    const [status, setStatus] = useState('pending');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState<string | null>(null);
    const [selectedProduct, setSelectedProduct] = useState<AdminProduct | null>(
        null,
    );
    const [previewProduct, setPreviewProduct] =
        useState<AdminProductPreview | null>(null);

    const [reasonProduct, setReasonProduct] =
        useState<AdminProductPreview | null>(null);
    const [reviewAction, setReviewAction] = useState<
        'approved' | 'rejected' | null
    >(null);
    const [rejectionReason, setRejectionReason] = useState('');
    const fetchProducts = async () => {
        setLoading(true);

        try {
            const response = await adminProductService.getProducts({
                search,
                status,
                page,
                limit: 10,
            });

            setProducts(response.data);
            setTotalPages(response.pagination.totalPages);
        } catch {
            toast.error('Failed to load products');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => void fetchProducts(), 300);
        return () => clearTimeout(timer);
    }, [search, status, page]);

    const openReviewDialog = (
        product: AdminProduct,
        action: 'approved' | 'rejected',
    ) => {
        setSelectedProduct(product);
        setReviewAction(action);
        setRejectionReason('');
    };

    const handleReview = async () => {
        if (!selectedProduct || !reviewAction) return;

        if (reviewAction === 'rejected' && rejectionReason.trim().length < 5) {
            toast.error('Rejection reason must be at least 5 characters');
            return;
        }

        const id = selectedProduct.id ?? selectedProduct._id;

        setUpdatingId(id);

        try {
            await adminProductService.reviewProduct(
                id,
                reviewAction === 'approved'
                    ? { status: 'approved' }
                    : {
                          status: 'rejected',
                          rejectionReason: rejectionReason.trim(),
                      },
            );

            setProducts((current) =>
                current.map((product) =>
                    (product.id ?? product._id) === id
                        ? {
                              ...product,
                              status: reviewAction,
                              rejectionReason:
                                  reviewAction === 'rejected'
                                      ? rejectionReason.trim()
                                      : null,
                          }
                        : product,
                ),
            );

            toast.success(`Product ${reviewAction} successfully`);

            setSelectedProduct(null);
            setReviewAction(null);
            setRejectionReason('');
        } catch {
            toast.error('Failed to review product');
        } finally {
            setUpdatingId(null);
        }
    };

    return (
        <div className="space-y-5">
            <div className="flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                    <input
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                            setPage(1);
                        }}
                        placeholder="Search products..."
                        className="h-10 w-full rounded-lg border bg-background pl-9 pr-3 text-sm outline-none focus:ring-2 focus:ring-primary"
                    />
                </div>

                <select
                    value={status}
                    onChange={(e) => {
                        setStatus(e.target.value);
                        setPage(1);
                    }}
                    className="h-10 rounded-lg border bg-background px-3 text-sm"
                >
                    <option value="">All products</option>
                    <option value="pending">Pending</option>
                    <option value="approved">Approved</option>
                    <option value="rejected">Rejected</option>
                </select>
            </div>

            <div className="overflow-x-auto rounded-xl border">
                <table className="w-full min-w-[850px] text-sm">
                    <thead className="bg-muted/50 text-left">
                        <tr>
                            <th className="px-4 py-3">Product</th>
                            <th className="px-4 py-3">Price</th>
                            <th className="px-4 py-3">Status</th>
                            <th className="px-4 py-3">Submitted</th>
                            <th className="px-4 py-3 text-right">Actions</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y">
                        {loading ? (
                            <tr>
                                <td
                                    colSpan={5}
                                    className="py-10 text-center text-muted-foreground"
                                >
                                    Loading products...
                                </td>
                            </tr>
                        ) : products.length === 0 ? (
                            <tr>
                                <td
                                    colSpan={5}
                                    className="py-10 text-center text-muted-foreground"
                                >
                                    <Package className="mx-auto mb-2 h-8 w-8 opacity-40" />
                                    No products found.
                                </td>
                            </tr>
                        ) : (
                            products.map((product) => {
                                const id = product.id ?? product._id;
                                const isUpdating = updatingId === id;

                                return (
                                    <tr key={id}>
                                        <td className="px-4 py-3">
                                            <p className="font-medium">
                                                {product.title}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                {product.sellerName ??
                                                    product.sellerId ??
                                                    'Seller'}
                                            </p>
                                        </td>
                                        <td className="px-4 py-3">
                                            ৳{product.price.toLocaleString()}
                                        </td>
                                        <td className="px-4 py-3">
                                            <span className="rounded-full bg-muted px-2.5 py-1 text-xs capitalize">
                                                {product.status}
                                            </span>
                                        </td>
                                        <td className="px-4 py-3 text-muted-foreground">
                                            {product.createdAt
                                                ? formatDate(
                                                      product.createdAt,
                                                  )
                                                : '—'}
                                        </td>
                                        <td className="px-4 py-3">
                                            <div className="flex justify-end gap-2">
                                                <Button
                                                    size="sm"
                                                    variant="outline"
                                                    onClick={() =>
                                                        setPreviewProduct(
                                                            product
                                                        )
                                                    }
                                                >
                                                    View
                                                </Button>

                                                {product.status ===
                                                    'rejected' && (
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        onClick={() =>
                                                            setReasonProduct(
                                                                product,
                                                            )
                                                        }
                                                    >
                                                        View Reason
                                                    </Button>
                                                )}

                                                {product.status ===
                                                    'pending' && (
                                                    <>
                                                        <button
                                                            disabled={
                                                                isUpdating
                                                            }
                                                            onClick={() =>
                                                                openReviewDialog(
                                                                    product,
                                                                    'approved',
                                                                )
                                                            }
                                                            className="inline-flex items-center gap-1 rounded-lg bg-green-600 px-3 py-2 text-xs font-medium text-white disabled:opacity-50"
                                                        >
                                                            <Check size={14} />{' '}
                                                            Approve
                                                        </button>

                                                        <button
                                                            disabled={
                                                                isUpdating
                                                            }
                                                            onClick={() =>
                                                                openReviewDialog(
                                                                    product,
                                                                    'rejected',
                                                                )
                                                            }
                                                            className="inline-flex items-center gap-1 rounded-lg border border-red-500/30 px-3 py-2 text-xs font-medium text-red-600 disabled:opacity-50"
                                                        >
                                                            <X size={14} />{' '}
                                                            Reject
                                                        </button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })
                        )}
                    </tbody>
                </table>
                <ProductPreviewDialog
                    product={previewProduct}
                    onClose={() => setPreviewProduct(null)}
                />

                <RejectionReasonDialog
                    product={reasonProduct}
                    onClose={() => setReasonProduct(null)}
                />
                <AlertDialog
                    open={Boolean(selectedProduct && reviewAction)}
                    onOpenChange={(open) => {
                        if (!open && !updatingId) {
                            setSelectedProduct(null);
                            setReviewAction(null);
                            setRejectionReason('');
                        }
                    }}
                >
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>
                                {reviewAction === 'approved'
                                    ? 'Approve this product?'
                                    : 'Reject this product?'}
                            </AlertDialogTitle>

                            <AlertDialogDescription>
                                {selectedProduct?.title}
                                {reviewAction === 'approved'
                                    ? ' will become publicly available in the marketplace.'
                                    : ' will not be published. Please provide a rejection reason.'}
                            </AlertDialogDescription>
                        </AlertDialogHeader>

                        {reviewAction === 'rejected' && (
                            <textarea
                                value={rejectionReason}
                                onChange={(e) =>
                                    setRejectionReason(e.target.value)
                                }
                                placeholder="Explain why this product is rejected..."
                                rows={4}
                                maxLength={500}
                                className="w-full resize-none rounded-lg border bg-background p-3 text-sm outline-none focus:ring-2 focus:ring-primary"
                            />
                        )}

                        <AlertDialogFooter>
                            <AlertDialogCancel disabled={Boolean(updatingId)}>
                                Cancel
                            </AlertDialogCancel>

                            <AlertDialogAction
                                disabled={
                                    Boolean(updatingId) ||
                                    (reviewAction === 'rejected' &&
                                        rejectionReason.trim().length < 5)
                                }
                                onClick={(e) => {
                                    e.preventDefault();
                                    void handleReview();
                                }}
                                className={
                                    reviewAction === 'rejected'
                                        ? 'bg-destructive text-destructive-foreground hover:bg-destructive/90'
                                        : ''
                                }
                            >
                                {updatingId
                                    ? 'Processing...'
                                    : reviewAction === 'approved'
                                      ? 'Approve Product'
                                      : 'Reject Product'}
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </div>

            <div className="flex items-center justify-between text-sm">
                <p className="text-muted-foreground">
                    Page {page} of {Math.max(totalPages, 1)}
                </p>
                <div className="flex gap-2">
                    <button
                        disabled={page <= 1 || loading}
                        onClick={() => setPage((p) => p - 1)}
                        className="rounded-lg border px-3 py-2 disabled:opacity-40"
                    >
                        Previous
                    </button>
                    <button
                        disabled={page >= totalPages || loading}
                        onClick={() => setPage((p) => p + 1)}
                        className="rounded-lg border px-3 py-2 disabled:opacity-40"
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}
