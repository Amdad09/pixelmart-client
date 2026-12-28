import { apiPost } from '@/lib/api';

interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

export interface AIProduct {
    id: string;
    title: string;
    shortDescription: string;
    price: number;
    discountPrice: number | null;
    imageUrl: string;
    slug: string;
    productType: string;
}

export interface AIChatResponse {
    reply: string;
    products: AIProduct[];
}

export const aiService = {
    chat: async (message: string): Promise<AIChatResponse> => {
        const response = await apiPost<ApiResponse<AIChatResponse>>(
            '/api/ai/chat',
            { message },
        );

        return response.data;
    },
};