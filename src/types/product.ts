export type ProductStatus = 'pending' | 'approved' | 'rejected';

export type ProductType =
    | 'course'
    | 'source-code'
    | 'template'
    | 'ebook'
    | 'digital-asset';

export interface ProductFile {
    fileName: string;
    fileType: string;
    fileSize: number;
    storageKey?: string;
}

export interface CourseLesson {
    title: string;
    duration?: string;
    isPreview?: boolean;
    muxPlaybackId?: string;
    resources?: {
        title: string;
        url?: string;
    }[];
}

export interface CourseModule {
    title: string;
    lessons: CourseLesson[];
}

export interface CourseDetails {
    level?: string;
    language?: string;
    duration?: string;
    learningOutcomes?: string[];
    requirements?: string[];
    modules?: CourseModule[];
}

export interface Product {
    _id: string;
    title: string;
    slug: string;
    shortDescription?: string;
    description: string;
    price: number;
    discountPrice?: number;
    categoryId?: string;
    category?: string;
    imageUrl: string;
    imagePublicId?: string;
    previewImages?: string[];
    tags?: string[];
    productType?: ProductType;
    file?: ProductFile;
    courseDetails?: CourseDetails;
    status: ProductStatus;
    rejectionReason?: string | null;
    sellerId: string;
    createdAt: string;
    updatedAt: string;
}

export interface ProductInput {
    title: string;
    shortDescription?: string;
    description: string;
    price: number;
    discountPrice?: number;
    categoryId: string;
    imageUrl: string;
    imagePublicId?: string;
    previewImages?: string[];
    tags?: string[];
    productType: ProductType;
    file?: ProductFile;
    courseDetails?: CourseDetails;
}

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}
