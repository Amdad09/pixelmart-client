import { Suspense } from 'react';
import CheckoutSuccessClient from './CheckoutSuccessClient';

export default function CheckoutSuccessPage() {
    return (
        <Suspense
            fallback={
                <div className="flex min-h-[65vh] items-center justify-center">
                    Loading payment status...
                </div>
            }
        >
            <CheckoutSuccessClient />
        </Suspense>
    );
}
