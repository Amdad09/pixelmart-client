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

export const CART_UPDATED_EVENT = 'pixelmart-cart-updated';

const notifyCartUpdated = () => {
    if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event(CART_UPDATED_EVENT));
    }
};

export const cartService = {
    getCart: async () => {
        const response = await apiGet<ApiResponse<Cart>>('/api/cart');
        return response.data;
    },

    addItem: async (productId: string, quantity = 1) => {
        const response = await apiPost<ApiResponse<Cart>>('/api/cart/items', {
            productId,
            quantity,
        });

        notifyCartUpdated();
        return response;
    },

    updateItem: async (productId: string, quantity: number) => {
        const response = await apiPatch<ApiResponse<Cart>>(
            `/api/cart/items/${productId}`,
            {
                quantity,
            },
        );

        notifyCartUpdated();
        return response;
    },

    removeItem: async (productId: string) => {
        const response = await apiDelete<ApiResponse<Cart>>(
            `/api/cart/items/${productId}`,
        );

        notifyCartUpdated();
        return response;
    },

    clearCart: async () => {
        const response = await apiDelete<ApiResponse<Cart>>('/api/cart');

        notifyCartUpdated();
        return response;
    },
};
