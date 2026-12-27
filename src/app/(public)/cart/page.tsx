'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Loader2, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { toast } from 'sonner';

import { cartService, type Cart } from '@/services/cart.service';
import { apiPost } from '@/lib/api';
import { formatBDT } from '@/lib/money';

interface CheckoutResponse {
    success: boolean;
    message: string;
    data: {
        orderId: string;
        checkoutUrl: string;
    };
}

export default function CartPage() {
    const [cart, setCart] = useState<Cart | null>(null);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState<string | null>(null);
    const [checkoutLoading, setCheckoutLoading] = useState(false);

    const loadCart = useCallback(async () => {
        try {
            const result = await cartService.getCart();
            setCart(result);
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : 'Failed to load cart.',
            );
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        void loadCart();
    }, [loadCart]);

    const updateQuantity = async (productId: string, quantity: number) => {
        if (quantity < 1 || quantity > 10) return;

        try {
            setUpdating(productId);
            await cartService.updateItem(productId, quantity);
            await loadCart();
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : 'Update failed.',
            );
        } finally {
            setUpdating(null);
        }
    };

    const removeItem = async (productId: string) => {
        try {
            setUpdating(productId);
            await cartService.removeItem(productId);
            await loadCart();
            toast.success('Item removed from cart.');
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : 'Remove failed.',
            );
        } finally {
            setUpdating(null);
        }
    };

    const handleCheckout = async () => {
        try {
            setCheckoutLoading(true);

            const response = await apiPost<CheckoutResponse>(
                '/api/orders/checkout',
                {},
            );

            window.location.assign(response.data.checkoutUrl);
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : 'Checkout could not be started.',
            );
            setCheckoutLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-[50vh] items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin" />
            </div>
        );
    }

    if (!cart?.items.length) {
        return (
            <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
                <ShoppingBag className="mb-4 h-14 w-14 text-muted-foreground" />
                <h1 className="text-2xl font-bold">Your cart is empty</h1>
                <p className="mt-2 text-muted-foreground">
                    Explore our marketplace and find something useful.
                </p>
                <Link
                    href="/products"
                    className="mt-6 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground"
                >
                    Browse Products
                </Link>
            </div>
        );
    }

    return (
        <main className="mx-auto max-w-6xl px-4 py-10">
            <h1 className="mb-8 text-3xl font-bold">Shopping Cart</h1>

            <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
                <div className="space-y-4">
                    {cart.items.map((item) => (
                        <div
                            key={item.productId}
                            className="flex flex-wrap items-center gap-4 rounded-xl border p-4"
                        >
                            {item.imageUrl ? (
                                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
                                    <Image
                                        src={item.imageUrl}
                                        alt={item.title}
                                        fill
                                        sizes="80px"
                                        className="object-cover"
                                    />
                                </div>
                            ) : (
                                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-muted">
                                    <ShoppingBag className="h-8 w-8" />
                                </div>
                            )}

                            <div className="min-w-0 flex-1">
                                <Link
                                    href={`/products/${item.slug}`}
                                    className="font-semibold hover:underline"
                                >
                                    {item.title}
                                </Link>
                                <p className="mt-1 text-sm text-muted-foreground">
                                    {formatBDT(item.price)}
                                </p>
                                <p className="mt-1 font-semibold">
                                    {formatBDT(item.itemTotal)}
                                </p>
                            </div>

                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    disabled={
                                        updating === item.productId ||
                                        item.quantity <= 1
                                    }
                                    onClick={() =>
                                        void updateQuantity(
                                            item.productId,
                                            item.quantity - 1,
                                        )
                                    }
                                    className="rounded-md border p-2 disabled:opacity-40"
                                    aria-label="Decrease quantity"
                                >
                                    <Minus className="h-4 w-4" />
                                </button>

                                <span className="min-w-6 text-center">
                                    {item.quantity}
                                </span>

                                <button
                                    type="button"
                                    disabled={
                                        updating === item.productId ||
                                        item.quantity >= 10
                                    }
                                    onClick={() =>
                                        void updateQuantity(
                                            item.productId,
                                            item.quantity + 1,
                                        )
                                    }
                                    className="rounded-md border p-2 disabled:opacity-40"
                                    aria-label="Increase quantity"
                                >
                                    <Plus className="h-4 w-4" />
                                </button>

                                <button
                                    type="button"
                                    disabled={updating === item.productId}
                                    onClick={() =>
                                        void removeItem(item.productId)
                                    }
                                    className="ml-2 rounded-md p-2 text-destructive hover:bg-destructive/10"
                                    aria-label="Remove item"
                                >
                                    <Trash2 className="h-4 w-4" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                <aside className="h-fit rounded-xl border p-6">
                    <h2 className="text-xl font-bold">Order Summary</h2>

                    <div className="mt-6 flex justify-between">
                        <span className="text-muted-foreground">
                            Items ({cart.totalItems})
                        </span>
                        <span>{formatBDT(cart.subtotal)}</span>
                    </div>

                    <div className="my-4 border-t" />

                    <div className="flex justify-between text-lg font-bold">
                        <span>Total</span>
                        <span>{formatBDT(cart.subtotal)}</span>
                    </div>

                    <button
                        type="button"
                        onClick={() => void handleCheckout()}
                        disabled={checkoutLoading}
                        className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground disabled:opacity-50"
                    >
                        {checkoutLoading && (
                            <Loader2 className="h-5 w-5 animate-spin" />
                        )}
                        {checkoutLoading
                            ? 'Redirecting...'
                            : 'Proceed to Checkout'}
                    </button>

                    <Link
                        href="/products"
                        className="mt-4 block text-center text-sm text-muted-foreground hover:underline"
                    >
                        Continue Shopping
                    </Link>
                </aside>
            </div>
        </main>
    );
}
