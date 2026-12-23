
export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

export interface Category {
    _id: string;
    name: string;
    slug: string;
    description: string;
    imageUrl: string;
    imagePublicId?: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface CategoryInput {
    name: string;
    description: string;
    imageUrl: string;
    imagePublicId: string;
}