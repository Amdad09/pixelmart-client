
'use client';

import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Loader2, RefreshCw, XCircle } from 'lucide-react';
import { toast } from 'sonner';

import { orderService } from '@/services/orders.service';

export default function CheckoutCancelClient() {
    const searchParams = useSearchParams();
    const orderId = searchParams.get('order_id');

    const [loading, setLoading] = useState(false);

    const handleRetry = async () => {
        if (!orderId) {
            toast.error('Order information not found');
            return;
        }

        try {
            setLoading(true);

            const result = await orderService.retryPayment(orderId);

            if (!result.checkoutUrl) {
                throw new Error('Checkout URL not found');
            }

            window.location.assign(result.checkoutUrl);
        } catch {
            toast.error('Unable to restart checkout. Check your purchases.');
            setLoading(false);
        }
    };

    return (
        <div className="flex min-h-[65vh] items-center justify-center px-4">
            <div className="w-full max-w-md rounded-2xl border bg-card p-8 text-center">
                <XCircle className="mx-auto mb-4 h-14 w-14 text-destructive" />

                <h1 className="text-2xl font-bold">
                    Payment Cancelled
                </h1>

                <p className="mt-2 text-sm text-muted-foreground">
                    Your checkout was cancelled. You have not completed
                    this purchase.
                </p>

                <div className="mt-7 flex flex-col gap-3">
                    {orderId && (
                        <button
                            type="button"
                            onClick={() => void handleRetry()}
                            disabled={loading}
                            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground disabled:opacity-60"
                        >
                            {loading ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <RefreshCw className="h-4 w-4" />
                            )}
                            Try Payment Again
                        </button>
                    )}

                    <Link
                        href="/dashboard/buyer/purchases"
                        className="rounded-lg border px-5 py-2.5 text-sm font-medium transition hover:bg-muted"
                    >
                        View Purchases
                    </Link>

                    <Link
                        href="/cart"
                        className="text-sm text-muted-foreground hover:underline"
                    >
                        Back to Cart
                    </Link>
                </div>
            </div>
        </div>
    );
}
