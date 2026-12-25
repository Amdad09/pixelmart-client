import { apiGet, apiPatch } from '@/lib/api';

export interface AdminUser {
    id: string;
    name: string;
    email: string;
    image?: string;
    role: 'buyer' | 'seller' | 'admin';
    isBlocked?: boolean;
    createdAt?: string;
}

interface UsersResponse {
    success: boolean;
    data: AdminUser[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}

export const usersService = {
    getUsers: async (params: {
        search?: string;
        role?: string;
        status?: string;
        page?: number;
        limit?: number;
    }) => {
        const query = new URLSearchParams();

        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== '') {
                query.set(key, String(value));
            }
        });

        return apiGet<UsersResponse>(`/api/users?${query.toString()}`);
    },

    updateBlockStatus: async (id: string, isBlocked: boolean) => {
        return apiPatch(`/api/users/${id}/block-status`, { isBlocked });
    },
};
