'use client';

import { useState } from 'react';
import { ShoppingCart, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

import { cartService } from '@/services/cart.service';

interface AddToCartButtonProps {
    productId: string;
    isBuyer: boolean;
}

export default function AddToCartButton({
    productId,
    isBuyer,
}: AddToCartButtonProps) {
    const [loading, setLoading] = useState(false);

    if (!isBuyer) return null;

    const handleAddToCart = async () => {
        try {
            setLoading(true);
            await cartService.addItem(productId);
            toast.success('Product added to cart!');
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : 'Could not add product to cart.',
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <button
            type="button"
            onClick={handleAddToCart}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-50"
        >
            {loading ? (
                <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
                <ShoppingCart className="h-5 w-5" />
            )}
            {loading ? 'Adding...' : 'Add to Cart'}
        </button>
    );
}
