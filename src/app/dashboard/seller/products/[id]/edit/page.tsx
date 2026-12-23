'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { toast } from 'sonner';

import ProductForm from '@/features/products/ProductForm';
import { productService } from '@/services/products.service';
import type { Product } from '@/types/product';

export default function EditProductPage() {
    const params = useParams<{ id: string }>();
    const router = useRouter();

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadProduct = async () => {
            try {
                const data = await productService.getById(params.id);
                setProduct(data);
            } catch (error) {
                toast.error(
                    error instanceof Error
                        ? error.message
                        : 'Failed to load product',
                );
                router.push('/dashboard/seller/products');
            } finally {
                setLoading(false);
            }
        };

        void loadProduct();
    }, [params.id, router]);

    if (loading) {
        return <p className="py-10 text-center">Loading product...</p>;
    }

    if (!product) return null;

    return (
        <section className="mx-auto max-w-3xl space-y-6">
            <h1 className="text-2xl font-bold">Edit Product</h1>

            <div className="rounded-xl border border-border bg-card p-6">
                <ProductForm product={product} />
            </div>
        </section>
    );
}
