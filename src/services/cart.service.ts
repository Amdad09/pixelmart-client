import { apiGet, apiPost, apiPatch, apiDelete } from '@/lib/api';

export interface CartItem {
    productId: string;
    title: string;
    slug: string;
    price: number;
    imageUrl?: string;
    sellerId: string;
    quantity: number;
    itemTotal: number;
}

export interface Cart {
    items: CartItem[];
    totalItems: number;
    subtotal: number;
}

interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

export const cartService = {
    getCart: async () => {
        const response = await apiGet<ApiResponse<Cart>>('/api/cart');
        return response.data;
    },

    addItem: (productId: string, quantity = 1) =>
        apiPost<ApiResponse<Cart>>('/api/cart/items', {
            productId,
            quantity,
        }),

    updateItem: (productId: string, quantity: number) =>
        apiPatch<ApiResponse<Cart>>(`/api/cart/items/${productId}`, {
            quantity,
        }),

    removeItem: (productId: string) =>
        apiDelete<ApiResponse<Cart>>(`/api/cart/items/${productId}`),

    clearCart: () => apiDelete<ApiResponse<Cart>>('/api/cart'),
};
