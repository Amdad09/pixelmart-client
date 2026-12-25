import { apiGet, apiPost, apiPatch } from '@/lib/api';
import type { ApiResponse } from '@/types/category';
import type { Product, ProductInput } from '@/types/product';

const BASE_URL = '/api/products';

export interface PublicProductQuery {
    page?: number;
    limit?: number;
    search?: string;
    categoryId?: string;
    sort?: 'latest' | 'price-low' | 'price-high';
}

export interface PublicProductsResponse {
    products: Product[];
    pagination: {
        currentPage: number;
        limit: number;
        totalProducts: number;
        totalPages: number;
    };
}

export const productService = {
    getMyProducts: async (): Promise<Product[]> => {
        const response = await apiGet<ApiResponse<Product[]>>(
            `${BASE_URL}/seller/my-products`,
        );

        return response.data;
    },

    getById: async (id: string): Promise<Product> => {
        const response = await apiGet<ApiResponse<Product>>(
            `${BASE_URL}/${id}`,
        );

        return response.data;
    },

    create: async (payload: ProductInput): Promise<Product> => {
        const response = await apiPost<ApiResponse<Product>>(BASE_URL, payload);

        return response.data;
    },

    update: async (
        id: string,
        payload: Partial<ProductInput>,
    ): Promise<Product> => {
        const response = await apiPatch<ApiResponse<Product>>(
            `${BASE_URL}/${id}`,
            payload,
        );

        return response.data;
    },

    getPublicProducts: async (query: PublicProductQuery) => {
        const params = new URLSearchParams();

        Object.entries(query).forEach(([key, value]) => {
            if (value !== undefined && value !== '') {
                params.set(key, String(value));
            }
        });

        const response = await apiGet<ApiResponse<PublicProductsResponse>>(
            `${BASE_URL}?${params.toString()}`,
        );

        return response.data;
    },

    getPublicBySlug: async (slug: string) =>
        (
            await apiGet<ApiResponse<Product>>(
                `${BASE_URL}/public/${encodeURIComponent(slug)}`,
            )
        ).data,
};
