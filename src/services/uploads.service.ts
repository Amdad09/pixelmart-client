import { apiUpload } from '@/lib/api';

export interface UploadedImage {
    url: string;
    publicId: string;
}

interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

export const uploadService = {
    uploadCategoryImage: async (file: File): Promise<UploadedImage> => {
        const response = await apiUpload<ApiResponse<UploadedImage>>(
            '/api/categories/upload-image',
            file,
        );

        return response.data;
    },

    uploadProductImage: async (file: File): Promise<UploadedImage> => {
        const response = await apiUpload<ApiResponse<UploadedImage>>(
            '/api/products/upload-image',
            file,
        );

        return response.data;
    },
};
