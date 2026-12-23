import { apiGet, apiPost, apiPatch } from '@/lib/api';
import type { ApiResponse } from '@/types/category';
import type { Product, ProductInput } from '@/types/product';

const BASE_URL = '/api/products';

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
};
