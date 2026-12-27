import { Suspense } from 'react';
import CheckoutCancelClient from './CheckoutCancelClient';

export default function CheckoutCancelPage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[65vh] items-center justify-center">
                    Loading...
                </div>
            }
        >
            <CheckoutCancelClient />
        </Suspense>
    );
}
