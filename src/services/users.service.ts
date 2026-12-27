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

export type UserRole = 'buyer' | 'seller' | 'admin';

export interface UserProfile {
    id: string;
    name: string;
    email: string;
    image?: string;
    phone?: string;
    bio?: string;
    role: UserRole;
    createdAt?: string;
}

export interface SellerProfile {
    userId: string;
    storeName: string;
    storeDescription: string;
    storeLogo: string;
}

export interface UpdateUserProfile {
    name: string;
    image: string;
    phone: string;
    bio: string;
}

export interface UpdateSellerProfile {
    storeName: string;
    storeDescription: string;
    storeLogo: string;
}

interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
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

    getMyProfile: async () => {
        return apiGet<ApiResponse<UserProfile>>('/api/users/me');
    },

    updateMyProfile: async (payload: UpdateUserProfile) => {
        return apiPatch<ApiResponse<UserProfile>>('/api/users/me', payload);
    },

    getSellerProfile: async () => {
        return apiGet<ApiResponse<SellerProfile>>('/api/users/seller-profile');
    },

    updateSellerProfile: async (payload: UpdateSellerProfile) => {
        return apiPatch<ApiResponse<SellerProfile>>(
            '/api/users/seller-profile',
            payload,
        );
    },
};
