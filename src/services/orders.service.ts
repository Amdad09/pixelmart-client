import { apiGet, apiPost } from '@/lib/api';

interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

export interface OrderItem {
    productId: string;
    title: string;
    slug?: string;
    imageUrl?: string;
    sellerId?: string;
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
    stripeSessionId?: string | null;
    createdAt: string;
}

export interface AdminOrder extends Order {
    buyerId: string;
    paidAt?: string;
    updatedAt?: string;
    stripePaymentIntentId?: string | null;
}

export interface OrderPagination {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
}

export interface AdminOrdersResponse {
    orders: AdminOrder[];
    pagination: OrderPagination;
}

export interface CheckoutResult {
    orderId: string;
    checkoutUrl: string;
}

export interface SellerOrder {
    _id: string;
    items: OrderItem[];
    currency: string;
    status: string;
    paymentStatus: string;
    createdAt: string;
    paidAt?: string;
}

export interface SellerEarnings {
    totalRevenue: number;
    totalItems: number;
    totalOrders: number;
}

export interface SellerSalesResponse {
    orders: SellerOrder[];
    earnings: SellerEarnings;
}

export const orderService = {
    checkout: async (productId?: string): Promise<CheckoutResult> => {
        const response = await apiPost<ApiResponse<CheckoutResult>>(
            '/api/orders/checkout',
            productId ? { productId } : {},
        );

        return response.data;
    },

    getMyOrders: async (): Promise<Order[]> => {
        const response = await apiGet<ApiResponse<Order[]>>(
            '/api/orders/my-orders',
        );

        return response.data;
    },

    retryPayment: async (orderId: string): Promise<CheckoutResult> => {
        const response = await apiPost<ApiResponse<CheckoutResult>>(
            `/api/orders/${orderId}/retry-payment`,
            {},
        );

        return response.data;
    },

    getSellerSales: async (): Promise<SellerSalesResponse> => {
        const response = await apiGet<ApiResponse<SellerSalesResponse>>(
            '/api/orders/seller/sales',
        );

        return response.data;
    },

    getAllOrders: async (params: {
        page?: number;
        limit?: number;
        search?: string;
        status?: string;
        paymentStatus?: string;
    }): Promise<AdminOrdersResponse> => {
        const query = new URLSearchParams();

        Object.entries(params).forEach(([key, value]) => {
            if (value !== undefined && value !== '') {
                query.set(key, String(value));
            }
        });

        const response = await apiGet<ApiResponse<AdminOrdersResponse>>(
            `/api/orders/admin/all?${query.toString()}`,
        );

        return response.data;
    },
};
