import { apiDelete, apiGet, apiPost } from '@/lib/api';

interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

export interface Review {
    _id: string;
    productId: string;
    buyerId: string;
    productTitle: string;
    productSlug: string;
    productImageUrl?: string;
    rating: number;
    comment: string;
    createdAt: string;
    updatedAt: string;
}

export interface CreateReviewPayload {
    productId: string;
    rating: number;
    comment: string;
}

export interface AdminReviewsResponse {
    reviews: Review[];
    pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}

export const reviewsService = {
    getMyReviews: async (): Promise<Review[]> => {
        const response = await apiGet<ApiResponse<Review[]>>(
            '/api/reviews/my-reviews',
        );

        return response.data;
    },

    getProductReviews: async (productId: string) => {
        const response = await apiGet<
            ApiResponse<{
                reviews: Review[];
                summary: {
                    averageRating: number;
                    totalReviews: number;
                };
            }>
        >(`/api/reviews/product/${productId}`);

        return response.data;
    },

    createReview: async (payload: CreateReviewPayload): Promise<Review> => {
        const response = await apiPost<ApiResponse<Review>>(
            '/api/reviews',
            payload,
        );

        return response.data;
    },

    getAllReviews: async (params: {
        page?: number;
        limit?: number;
        search?: string;
        rating?: number;
    }): Promise<AdminReviewsResponse> => {
        const query = new URLSearchParams();

        if (params.page) query.set('page', String(params.page));
        if (params.limit) query.set('limit', String(params.limit));
        if (params.search) query.set('search', params.search);
        if (params.rating) query.set('rating', String(params.rating));

        const response = await apiGet<ApiResponse<AdminReviewsResponse>>(
            `/api/reviews/admin/all?${query.toString()}`,
        );

        return response.data;
    },

    deleteReview: async (reviewId: string): Promise<void> => {
        await apiDelete<ApiResponse<{ deleted: boolean }>>(
            `/api/reviews/admin/${reviewId}`,
        );
    },
};
