'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';

import { productService } from '@/services/products.service';
import type { Product } from '@/types/product';
import type { DataTableColumn } from '@/components/shared/DataTable';
import DataTable from '@/components/shared/DataTable';
import StatusBadge from '@/components/shared/StatusBadge';

export default function SellerProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadProducts = async () => {
            try {
                const data = await productService.getMyProducts();
                setProducts(data);
            } catch (error) {
                toast.error(
                    error instanceof Error
                        ? error.message
                        : 'Failed to load products',
                );
            } finally {
                setLoading(false);
            }
        };

        void loadProducts();
    }, []);

    const columns: DataTableColumn<Product>[] = [
        {
            key: 'title',
            header: 'Product',
            render: (product) => (
                <span className="font-medium text-foreground">
                    {product.title}
                </span>
            ),
        },
        {
            key: 'price',
            header: 'Price',
            render: (product) => <span>${product.price.toFixed(2)}</span>,
        },
        {
            key: 'status',
            header: 'Status',
            render: (product) => <StatusBadge status={product.status} />,
        },
        {
            key: 'actions',
            header: 'Actions',
            render: (product) => (
                <Link
                    href={`/dashboard/seller/products/${product._id}/edit`}
                    className="font-medium text-primary hover:underline"
                >
                    Edit
                </Link>
            ),
        },
    ];

    return (
        <section className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h2 className="text-2xl font-bold text-foreground">
                        My Products
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Manage your marketplace products.
                    </p>
                </div>

                <Link
                    href="/dashboard/seller/products/add"
                    className="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:opacity-90"
                >
                    Add Product
                </Link>
            </div>

            {loading ? (
                <p className="py-10 text-center text-muted-foreground">
                    Loading products...
                </p>
            ) : (
                <DataTable
                    columns={columns}
                    data={products}
                    getRowKey={(product) => product._id}
                    emptyMessage="You haven't added any products yet."
                />
            )}
        </section>
    );
}
