'use client';

import Image from 'next/image';
import Link from 'next/link';

import type { CartItem as CartItemType } from '@/services/cart.service';
import { useRouter } from 'next/navigation';

interface Props {
    item: CartItemType;
    disabled?: boolean;
    onQuantityChange: (quantity: number) => void;
    onRemove: () => void;
}

export default function CartItem({
    item,
    disabled = false,
    onQuantityChange,
    onRemove,
}: Props) {
    const router = useRouter();
    return (
        <div className="flex flex-col gap-4 rounded-xl border p-4 sm:flex-row sm:items-center">
            <Link
                href={`/products/${item.slug}`}
                className="relative h-28 w-full shrink-0 overflow-hidden rounded-lg bg-muted sm:w-32"
            >
                {item.imageUrl && (
                    <Image
                        src={item.imageUrl}
                        alt={item.title}
                        fill
                        unoptimized
                        className="object-cover"
                        sizes="128px"
                    />
                )}
            </Link>

            <div className="min-w-0 flex-1">
                <Link
                    href={`/products/${item.slug}`}
                    className="font-semibold hover:text-primary"
                >
                    {item.title}
                </Link>

                <p className="mt-1 text-sm text-muted-foreground">
                    ${item.price.toFixed(2)} each
                </p>

                <button type="button" onClick={() => router.push('/checkout')}>
                    Proceed to Checkout
                </button>

                <button
                    type="button"
                    disabled={disabled}
                    onClick={onRemove}
                    className="mt-3 text-sm text-destructive hover:underline disabled:opacity-50"
                >
                    Remove
                </button>
            </div>

            <div className="flex items-center justify-between gap-5 sm:flex-col sm:items-end">
                <div className="flex items-center rounded-lg border">
                    <button
                        type="button"
                        disabled={disabled || item.quantity <= 1}
                        onClick={() => onQuantityChange(item.quantity - 1)}
                        className="px-3 py-2 disabled:opacity-40"
                    >
                        −
                    </button>

                    <span className="min-w-8 text-center text-sm">
                        {item.quantity}
                    </span>

                    <button
                        type="button"
                        disabled={disabled || item.quantity >= 10}
                        onClick={() => onQuantityChange(item.quantity + 1)}
                        className="px-3 py-2 disabled:opacity-40"
                    >
                        +
                    </button>
                </div>

                <p className="font-semibold">${item.itemTotal.toFixed(2)}</p>
            </div>
        </div>
    );
}
