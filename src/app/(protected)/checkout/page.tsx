'use client';

import { useState } from 'react';
import { toast } from 'sonner';
import { ordersService } from '@/services/orders.service';

export default function CheckoutPage() {
    const [loading, setLoading] = useState(false);

    const handleCheckout = async () => {
        try {
            setLoading(true);

            const response = await ordersService.checkout();

            window.location.assign(response.data.checkoutUrl);
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : 'Unable to start checkout',
            );
            setLoading(false);
        }
    };

    return (
        <main className="mx-auto max-w-3xl px-4 py-12">
            <h1 className="text-3xl font-bold">Checkout</h1>

            <p className="mt-3 text-muted-foreground">
                Your final product prices and order total will be verified
                securely by our server.
            </p>

            <div className="mt-8 rounded-xl border p-6">
                <h2 className="font-semibold">Payment</h2>

                <p className="mt-2 text-sm text-muted-foreground">
                    You will be redirected to Stripe to complete your payment
                    securely.
                </p>

                <button
                    type="button"
                    onClick={handleCheckout}
                    disabled={loading}
                    className="mt-6 w-full rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground disabled:opacity-50"
                >
                    {loading ? 'Redirecting...' : 'Continue to Payment'}
                </button>
            </div>
        </main>
    );
}
