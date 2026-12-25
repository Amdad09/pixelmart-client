'use client';

import Image from 'next/image';
import { X, ImageOff } from 'lucide-react';
import { formatDateTime } from '@/lib/date';

export interface AdminProductPreview {
    id?: string;
    _id?: string;
    title: string;
    description?: string;
    price: number;
    thumbnail?: string;
    images?: string[];
    category?: string;
    categoryName?: string;
    sellerName?: string;
    sellerId?: string;
    status: 'pending' | 'approved' | 'rejected';
    rejectionReason?: string | null;
    createdAt?: string;
}

interface DialogProps {
    product: AdminProductPreview | null;
    onClose: () => void;
}

function DialogShell({
    title,
    onClose,
    children,
}: {
    title: string;
    onClose: () => void;
    children: React.ReactNode;
}) {
    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl border bg-background p-5 shadow-xl"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="mb-5 flex items-center justify-between">
                    <h2 className="text-lg font-semibold">{title}</h2>
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-md p-2 hover:bg-muted"
                        aria-label="Close dialog"
                    >
                        <X size={20} />
                    </button>
                </div>
                {children}
            </div>
        </div>
    );
}

export function ProductPreviewDialog({ product, onClose }: DialogProps) {
    if (!product) return null;

    const image = product.thumbnail || product.images?.[0];

    return (
        <DialogShell title="Product Details" onClose={onClose}>
            <div className="space-y-5">
                <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-lg bg-muted">
                    {image ? (
                        <Image
                            src={image}
                            alt={product.title}
                            fill
                            unoptimized
                            className="object-contain"
                            sizes="(max-width: 768px) 100vw, 672px"
                        />
                    ) : (
                        <ImageOff className="text-muted-foreground" size={40} />
                    )}
                </div>

                {product.images && product.images.length > 1 && (
                    <div className="flex gap-2 overflow-x-auto">
                        {product.images.map((src, index) => (
                            <div
                                key={`${src}-${index}`}
                                className="relative h-16 w-20 shrink-0 overflow-hidden rounded-md bg-muted"
                            >
                                <Image
                                    src={src}
                                    alt={`${product.title} ${index + 1}`}
                                    fill
                                    unoptimized
                                    className="object-cover"
                                    sizes="80px"
                                />
                            </div>
                        ))}
                    </div>
                )}

                <div>
                    <h3 className="text-xl font-semibold">{product.title}</h3>
                    <p className="mt-1 text-2xl font-bold text-primary">
                        ৳{product.price.toLocaleString('en-BD')}
                    </p>
                </div>

                <div className="grid grid-cols-2 gap-4 rounded-lg bg-muted/50 p-4">
                    <div>
                        <p className="text-sm text-muted-foreground">
                            Category
                        </p>
                        <p className="font-medium">
                            {product.categoryName || product.category || 'N/A'}
                        </p>
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground">Seller</p>
                        <p className="font-medium">
                            {product.sellerName || product.sellerId || 'N/A'}
                        </p>
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground">Status</p>
                        <p className="font-medium capitalize">
                            {product.status}
                        </p>
                    </div>
                    <div>
                        <p className="text-sm text-muted-foreground">Created</p>
                        <p className="font-medium">
                            {product.createdAt
                                ? formatDateTime(
                                      product.createdAt,
                                  )
                                : 'N/A'}
                        </p>
                    </div>
                </div>

                <div>
                    <h4 className="mb-2 font-semibold">Description</h4>
                    <p className="whitespace-pre-wrap text-sm leading-6 text-muted-foreground">
                        {product.description || 'No description provided.'}
                    </p>
                </div>

                {product.status === 'rejected' && (
                    <div className="rounded-lg border border-red-500/30 bg-red-500/5 p-4">
                        <h4 className="font-semibold text-red-600">
                            Rejection Reason
                        </h4>
                        <p className="mt-2 whitespace-pre-wrap text-sm">
                            {product.rejectionReason ||
                                'No rejection reason provided.'}
                        </p>
                    </div>
                )}
            </div>
        </DialogShell>
    );
}

export function RejectionReasonDialog({ product, onClose }: DialogProps) {
    if (!product) return null;

    return (
        <DialogShell title="Rejection Reason" onClose={onClose}>
            <div className="space-y-3">
                <p className="font-medium">{product.title}</p>
                <div className="rounded-lg border border-red-500/30 bg-red-500/5 p-4">
                    <p className="whitespace-pre-wrap text-sm leading-6">
                        {product.rejectionReason ||
                            'No rejection reason provided.'}
                    </p>
                </div>
                <p className="text-xs text-muted-foreground">
                    This is the reason provided by the admin during product
                    review.
                </p>
            </div>
        </DialogShell>
    );
}
