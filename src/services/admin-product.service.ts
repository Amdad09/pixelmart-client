import { apiGet, apiPatch } from '@/lib/api';

export interface AdminProduct {
    _id: string;
    id?: string;
    title: string;
    slug: string;
    price: number;
    thumbnail?: string;
    images?: string[];
    status: 'pending' | 'approved' | 'rejected';
    rejectionReason?: string | null;
    sellerId?: string;
    sellerName?: string;
    createdAt?: string;
}

interface AdminProductsResponse {
    success: boolean;
    data: AdminProduct[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}

export const adminProductService = {
    getProducts: async (params: {
        status?: string;
        search?: string;
        page?: number;
        limit?: number;
    }) => {
        const query = new URLSearchParams();

        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== '') {
                query.set(key, String(value));
            }
        });

        return apiGet<AdminProductsResponse>(
            `/api/products/admin/all?${query.toString()}`,
        );
    },

    reviewProduct: async (
        id: string,
        payload:
            | { status: 'approved' }
            | { status: 'rejected'; rejectionReason: string },
    ) => {
        return apiPatch(`/api/products/admin/${id}/review`, payload);
    },
};
