import { apiGet, apiPost } from '@/lib/api';

export interface OrderItem {
    productId: string;
    title: string;
    description: string;
    imageUrl?: string;
    sellerId: string;
    unitPrice: number;
    quantity: number;
    subtotal: number;
}

export interface Order {
    _id: string;
    items: OrderItem[];
    totalAmount: number;
    currency: string;
    status: string;
    paymentStatus: string;
    createdAt: string;
    paidAt?: string;
}

interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

export const ordersService = {
    checkout: () =>
        apiPost<ApiResponse<{ orderId: string; checkoutUrl: string }>>(
            '/api/orders/checkout',
        ),

    getMyOrders: async () => {
        const response = await apiGet<ApiResponse<Order[]>>(
            '/api/orders/my-orders',
        );

        return response.data;
    },

    getById: async (id: string) => {
        const response = await apiGet<ApiResponse<Order>>(`/api/orders/${id}`);

        return response.data;
    },
};
