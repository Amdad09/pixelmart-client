'use client';

interface Props {
    totalItems: number;
    subtotal: number;
    disabled?: boolean;
}

export default function CartSummary({
    totalItems,
    subtotal,
    disabled = false,
}: Props) {
    return (
        <aside className="h-fit rounded-xl border p-5">
            <h2 className="text-lg font-semibold">Order Summary</h2>

            <div className="mt-5 space-y-3 text-sm">
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Items</span>
                    <span>{totalItems}</span>
                </div>

                <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                </div>

                <div className="flex justify-between">
                    <span className="text-muted-foreground">Platform fees</span>
                    <span>Calculated at checkout</span>
                </div>

                <div className="border-t pt-3">
                    <div className="flex justify-between font-semibold">
                        <span>Total</span>
                        <span>${subtotal.toFixed(2)}</span>
                    </div>
                </div>
            </div>

            <button
                type="button"
                disabled={disabled || totalItems === 0}
                className="mt-6 w-full rounded-lg bg-primary px-4 py-3 font-medium text-primary-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
                Proceed to Checkout
            </button>
        </aside>
    );
}
