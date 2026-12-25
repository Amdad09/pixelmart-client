'use client';

import { useEffect, useState } from 'react';
import { apiGet } from '@/lib/api';
import type { ApiResponse } from '@/types/category';
import {
    productService,
    type PublicProductsResponse,
} from '@/services/products.service';
import ProductFilters from '@/features/products/ProductFilters';
import SortSelect from '@/features/products/SortSelect';
import ProductGrid from '@/features/products/ProductGrid';

interface CategoryOption {
    _id: string;
    name: string;
}

export default function ProductsPage() {
    const [products, setProducts] = useState<
        PublicProductsResponse['products']
    >([]);
    const [categories, setCategories] = useState<CategoryOption[]>([]);
    const [search, setSearch] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [sort, setSort] = useState<'latest' | 'price-low' | 'price-high'>(
        'latest',
    );
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [totalProducts, setTotalProducts] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const loadCategories = async () => {
            try {
                const response =
                    await apiGet<ApiResponse<CategoryOption[]>>(
                        '/api/categories',
                    );

                setCategories(response.data);
            } catch (error) {
                console.error('Failed to load categories:', error);
            }
        };

        loadCategories();
    }, []);

    useEffect(() => {
        let active = true;

        const timer = setTimeout(async () => {
            try {
                setLoading(true);
                setError('');

                const result = await productService.getPublicProducts({
                    page,
                    limit: 12,
                    search,
                    categoryId,
                    sort,
                });

                if (!active) return;

                setProducts(result.products);
                setTotalPages(result.pagination.totalPages);
                setTotalProducts(result.pagination.totalProducts);
            } catch (error) {
                if (!active) return;

                console.error('Failed to load products:', error);
                setError('Failed to load products. Please try again.');
            } finally {
                if (active) setLoading(false);
            }
        }, 300);

        return () => {
            active = false;
            clearTimeout(timer);
        };
    }, [page, search, categoryId, sort]);

    const handleSearchChange = (value: string) => {
        setSearch(value);
        setPage(1);
    };

    const handleCategoryChange = (value: string) => {
        setCategoryId(value);
        setPage(1);
    };

    const handleSortChange = (value: typeof sort) => {
        setSort(value);
        setPage(1);
    };

    return (
        <main className="mx-auto min-h-screen max-w-7xl space-y-8 px-4 py-10">
            <div className="space-y-2">
                <h1 className="text-3xl font-bold">Explore Products</h1>
                <p className="text-muted-foreground">
                    Discover digital products from talented creators.
                </p>
            </div>

            <ProductFilters
                search={search}
                categoryId={categoryId}
                categories={categories}
                onSearchChange={handleSearchChange}
                onCategoryChange={handleCategoryChange}
            />

            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <p className="text-sm text-muted-foreground">
                    {totalProducts} products found
                </p>

                <SortSelect value={sort} onChange={handleSortChange} />
            </div>

            {error ? (
                <p className="py-12 text-center text-destructive">{error}</p>
            ) : (
                <ProductGrid products={products} loading={loading} />
            )}

            {totalPages > 1 && (
                <div className="flex items-center justify-center gap-4 pt-6">
                    <button
                        disabled={page <= 1 || loading}
                        onClick={() => setPage((current) => current - 1)}
                        className="rounded-lg border px-4 py-2 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        Previous
                    </button>

                    <span className="text-sm">
                        Page {page} of {totalPages}
                    </span>

                    <button
                        disabled={page >= totalPages || loading}
                        onClick={() => setPage((current) => current + 1)}
                        className="rounded-lg border px-4 py-2 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                        Next
                    </button>
                </div>
            )}
        </main>
    );
}
