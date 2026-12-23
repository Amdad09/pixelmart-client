import { apiGet, apiPost, apiPatch } from '@/lib/api';
import type { ApiResponse, Category, CategoryInput } from '@/types/category';

const BASE_URL = '/api/categories';

export const categoryService = {
    getAll: async (): Promise<Category[]> => {
        const response = await apiGet<ApiResponse<Category[]>>(
            `${BASE_URL}/admin/all`,
        );
        return response.data;
    },

    create: async (payload: CategoryInput): Promise<Category> => {
        const response = await apiPost<ApiResponse<Category>>(
            BASE_URL,
            payload,
        );
        return response.data;
    },

    update: async (
        id: string,
        payload: Partial<CategoryInput>,
    ): Promise<Category> => {
        const response = await apiPatch<ApiResponse<Category>>(
            `${BASE_URL}/${id}`,
            payload,
        );
        return response.data;
    },

    updateStatus: async (id: string, isActive: boolean): Promise<Category> => {
        const response = await apiPatch<ApiResponse<Category>>(
            `${BASE_URL}/${id}/status`,
            { isActive },
        );
        return response.data;
    },
};
