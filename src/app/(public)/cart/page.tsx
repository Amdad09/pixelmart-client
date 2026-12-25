/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { toast } from 'sonner';

import CartItem from '@/features/cart/CartItem';
import CartSummary from '@/features/cart/CartSummary';
import { cartService, type CartData } from '@/services/cart.service';

const emptyCart: CartData = {
    items: [],
    totalItems: 0,
    subtotal: 0,
};

export default function CartPage() {
    
    const [cart, setCart] = useState<CartData>(emptyCart);
    const [isLoading, setIsLoading] = useState(true);
    const [busyProductId, setBusyProductId] = useState<string | null>(null);

    const loadCart = useCallback(async () => {
        try {
            const data = await cartService.getCart();
            setCart(data);
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : 'Failed to load cart',
            );
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        void loadCart();
    }, [loadCart]);

    const handleQuantityChange = async (
        productId: string,
        quantity: number,
    ) => {
        setBusyProductId(productId);

        try {
            const data = await cartService.updateItem(productId, quantity);
            setCart(data);
            toast.success('Cart updated');
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : 'Failed to update cart',
            );
        } finally {
            setBusyProductId(null);
        }
    };

    const handleRemove = async (productId: string) => {
        setBusyProductId(productId);

        try {
            const data = await cartService.removeItem(productId);
            setCart(data);
            toast.success('Item removed from cart');
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : 'Failed to remove item',
            );
        } finally {
            setBusyProductId(null);
        }
    };

    if (isLoading) {
        return (
            <div className="mx-auto max-w-6xl px-4 py-20 text-center">
                Loading cart...
            </div>
        );
    }

    return (
        <main className="mx-auto min-h-[60vh] max-w-6xl px-4 py-10">
            <h1 className="text-3xl font-bold">Shopping Cart</h1>
            <p className="mt-2 text-muted-foreground">
                {cart.totalItems} item(s) in your cart
            </p>

            {cart.items.length === 0 ? (
                <div className="mt-10 rounded-xl border px-5 py-16 text-center">
                    <h2 className="text-xl font-semibold">
                        Your cart is empty
                    </h2>
                    <p className="mt-2 text-muted-foreground">
                        Explore our marketplace and find something you like.
                    </p>

                    <Link
                        href="/products"
                        className="mt-6 inline-flex rounded-lg bg-primary px-5 py-3 text-primary-foreground hover:opacity-90"
                    >
                        Browse Products
                    </Link>
                </div>
            ) : (
                <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
                    <div className="space-y-4">
                        {cart.items.map((item) => (
                            <CartItem
                                key={item.productId}
                                item={item}
                                disabled={busyProductId === item.productId}
                                onQuantityChange={(quantity) =>
                                    handleQuantityChange(
                                        item.productId,
                                        quantity,
                                    )
                                }
                                onRemove={() => handleRemove(item.productId)}
                            />
                        ))}
                    </div>

                    <CartSummary
                        totalItems={cart.totalItems}
                        subtotal={cart.subtotal}
                    />
                </div>
            )}
        </main>
    );
}
