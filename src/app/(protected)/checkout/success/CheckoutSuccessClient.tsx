/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, Loader2, XCircle } from 'lucide-react';

import { orderService } from '@/services/orders.service';

type PaymentState = 'checking' | 'paid' | 'pending' | 'error';

export default function CheckoutSuccessClient() {
    const searchParams = useSearchParams();
    const sessionId = searchParams.get('session_id');

    const [status, setStatus] = useState<PaymentState>('checking');

    useEffect(() => {
        if (!sessionId) {
            setStatus('error');
            return;
        }

        let active = true;
        let attempts = 0;

        const checkPayment = async () => {
            try {
                const orders = await orderService.getMyOrders();

                if (!active) return;

                const order = orders.find(
                    (item) =>
                        (item as typeof item & { stripeSessionId?: string })
                            .stripeSessionId === sessionId,
                );

                if (order?.paymentStatus?.toLowerCase() === 'paid') {
                    setStatus('paid');
                    return;
                }

                attempts += 1;

                if (attempts >= 15) {
                    setStatus('pending');
                    return;
                }

                setTimeout(() => {
                    if (active) void checkPayment();
                }, 2000);
            } catch {
                if (active) setStatus('error');
            }
        };

        void checkPayment();

        return () => {
            active = false;
        };
    }, [sessionId]);

    return (
        <div className="flex min-h-[65vh] items-center justify-center px-4">
            <div className="w-full max-w-md rounded-2xl border bg-card p-8 text-center">
                {status === 'checking' && (
                    <>
                        <Loader2 className="mx-auto mb-4 h-12 w-12 animate-spin text-primary" />
                        <h1 className="text-xl font-bold">
                            Confirming your payment
                        </h1>
                        <p className="mt-2 text-sm text-muted-foreground">
                            Please wait while we verify your payment.
                        </p>
                    </>
                )}

                {status === 'paid' && (
                    <>
                        <CheckCircle2 className="mx-auto mb-4 h-14 w-14 text-green-600" />
                        <h1 className="text-2xl font-bold">
                            Payment Successful!
                        </h1>
                        <p className="mt-2 text-sm text-muted-foreground">
                            Your purchase has been confirmed.
                        </p>
                        <Link
                            href="/dashboard/buyer/purchases"
                            className="mt-6 inline-flex rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
                        >
                            View Purchases
                        </Link>
                    </>
                )}

                {status === 'pending' && (
                    <>
                        <Loader2 className="mx-auto mb-4 h-12 w-12 text-yellow-600" />
                        <h1 className="text-xl font-bold">
                            Payment is Processing
                        </h1>
                        <p className="mt-2 text-sm text-muted-foreground">
                            Your payment confirmation is taking longer than
                            expected. Check your purchases shortly.
                        </p>
                        <Link
                            href="/dashboard/buyer/purchases"
                            className="mt-6 inline-flex rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
                        >
                            View Purchases
                        </Link>
                    </>
                )}

                {status === 'error' && (
                    <>
                        <XCircle className="mx-auto mb-4 h-14 w-14 text-destructive" />
                        <h1 className="text-xl font-bold">
                            Unable to Verify Payment
                        </h1>
                        <p className="mt-2 text-sm text-muted-foreground">
                            Check your purchase history for the latest payment
                            status.
                        </p>
                        <Link
                            href="/dashboard/buyer/purchases"
                            className="mt-6 inline-flex rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground"
                        >
                            View Purchases
                        </Link>
                    </>
                )}
            </div>
        </div>
    );
}
