import { apiDelete, apiGet, apiPatch, apiPost } from '@/lib/api';

export interface CartItem {
    productId: string;
    title: string;
    slug: string;
    price: number;
    imageUrl: string;
    sellerId: string;
    quantity: number;
    itemTotal: number;
}

export interface CartData {
    items: CartItem[];
    totalItems: number;
    subtotal: number;
}

interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

const BASE_URL = '/api/cart';

export const cartService = {
    getCart: async (): Promise<CartData> => {
        const response = await apiGet<ApiResponse<CartData>>(BASE_URL);
        return response.data;
    },

    addItem: async (productId: string, quantity = 1): Promise<CartData> => {
        const response = await apiPost<ApiResponse<CartData>>(
            `${BASE_URL}/items`,
            { productId, quantity },
        );
        return response.data;
    },

    updateItem: async (
        productId: string,
        quantity: number,
    ): Promise<CartData> => {
        const response = await apiPatch<ApiResponse<CartData>>(
            `${BASE_URL}/items/${productId}`,
            { quantity },
        );
        return response.data;
    },

    removeItem: async (productId: string): Promise<CartData> => {
        const response = await apiDelete<ApiResponse<CartData>>(
            `${BASE_URL}/items/${productId}`,
        );
        return response.data;
    },

    clearCart: async (): Promise<CartData> => {
        const response = await apiDelete<ApiResponse<CartData>>(BASE_URL);
        return response.data;
    },
};
