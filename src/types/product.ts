export type ProductStatus = 'pending' | 'approved' | 'rejected';

export interface Product {
    _id: string;
    title: string;
    slug: string;
    description: string;
    price: number;
    categoryId: string;
    imageUrl: string;
    imagePublicId: string;
    status: ProductStatus;
    rejectionReason?: string;
    sellerId: string;
    createdAt: string;
    updatedAt: string;
}

export interface ProductInput {
    title: string;
    description: string;
    price: number;
    categoryId: string;
    imageUrl: string;
    imagePublicId: string;
}
