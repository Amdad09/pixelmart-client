'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { productService } from '@/services/products.service';
import type { Product } from '@/types/product';
import { formatBDT } from '@/lib/money';
import AddToCartButton from '@/features/cart/AddToCartButton';
import { authClient } from '@/lib/auth-client';

interface ProductDetailsPageProps {
    slug: string;
}

export default function ProductDetailsClient({
    slug,
}: ProductDetailsPageProps) {
    const { data: session } = authClient.useSession();

    const isBuyer =
        (session?.user as { role?: string } | undefined)?.role === 'buyer';

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;

        const loadProduct = async () => {
            try {
                setLoading(true);
                setError('');

                const result = await productService.getPublicBySlug(slug);

                if (active) setProduct(result);
            } catch (error) {
                if (active) {
                    setError('Product not found or unavailable.');
                    console.error(error);
                }
            } finally {
                if (active) setLoading(false);
            }
        };

        loadProduct();

        return () => {
            active = false;
        };
    }, [slug]);

    if (loading) {
        return (
            <div className="py-24 text-center text-muted-foreground">
                Loading product...
            </div>
        );
    }

    if (error || !product) {
        return (
            <div className="space-y-4 py-24 text-center">
                <h1 className="text-2xl font-bold">Product unavailable</h1>
                <p className="text-muted-foreground">{error}</p>
                <Link
                    href="/products"
                    className="inline-block rounded-lg bg-primary px-5 py-2.5 text-primary-foreground"
                >
                    Browse Products
                </Link>
            </div>
        );
    }

    return (
        <main className="mx-auto max-w-6xl px-4 py-12">
            <Link
                href="/products"
                className="mb-8 inline-block text-sm text-muted-foreground hover:text-primary"
            >
                ← Back to products
            </Link>

            <div className="grid gap-10 md:grid-cols-2">
                <div className="relative aspect-square overflow-hidden rounded-2xl border bg-muted">
                    <Image
                        src={product.imageUrl}
                        alt={product.title}
                        fill
                        priority
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 50vw"
                        className="object-cover"
                    />
                </div>

                <div className="flex flex-col justify-center gap-6">
                    <div className="space-y-3">
                        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
                            {product.title}
                        </h1>

                        <p className="text-3xl font-bold text-primary">
                            {formatBDT(product.price)}
                        </p>
                    </div>

                    <div className="space-y-2 border-t pt-6">
                        <h2 className="font-semibold">Product Description</h2>
                        <p className="whitespace-pre-wrap leading-7 text-muted-foreground">
                            {product.description}
                        </p>
                    </div>

                    <div className="border-t pt-6">
                        <p className="text-sm text-muted-foreground">
                            Digital product
                        </p>
                    </div>

                    <AddToCartButton
                        productId={product._id}
                        isBuyer={isBuyer}
                    />
                </div>
            </div>
        </main>
    );
}
