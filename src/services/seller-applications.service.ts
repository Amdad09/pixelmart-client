import { apiGet, apiPost, apiPatch } from '@/lib/api';

import type {
    ApiResponse,
    SellerApplication,
    SellerApplicationInput,
    ReviewApplicationInput,
} from '@/types/seller-application';

const BASE_URL = '/api/seller-applications';

export const sellerApplicationService = {
    getMyApplication: async () => {
        const response = await apiGet<ApiResponse<SellerApplication | null>>(
            `${BASE_URL}/me`,
        );

        return response.data;
    },

    create: async (payload: SellerApplicationInput) => {
        const response = await apiPost<ApiResponse<SellerApplication>>(
            BASE_URL,
            payload,
        );

        return response.data;
    },

    getAll: async () => {
        const response = await apiGet<ApiResponse<SellerApplication[]>>(
            `${BASE_URL}/admin/all`,
        );

        return response.data;
    },

    review: async (id: string, payload: ReviewApplicationInput) => {
        const response = await apiPatch<ApiResponse<SellerApplication>>(
            `${BASE_URL}/${id}/review`,
            payload,
        );

        return response.data;
    },
};
