import { apiUpload } from '@/lib/api';

export interface UploadedImage {
    url: string;
    publicId: string;
}

export interface UploadedProductFile {
    fileName: string;
    fileType: string;
    fileSize: number;
    storageKey: string;
}

interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}

const uploadImage = async (
    endpoint: string,
    file: File,
): Promise<UploadedImage> => {
    const response = await apiUpload<ApiResponse<UploadedImage>>(
        endpoint,
        file,
    );

    return response.data;
};

const uploadProductFile = async (file: File): Promise<UploadedProductFile> => {
    const response = await apiUpload<ApiResponse<UploadedProductFile>>(
        '/api/products/upload-file',
        file,
        'file',
    );

    return response.data;
};

export const uploadsService = {
    uploadCategoryImage: (file: File) =>
        uploadImage('/api/categories/upload-image', file),

    uploadProductImage: (file: File) =>
        uploadImage('/api/products/upload-image', file),

    uploadProfileImage: (file: File) =>
        uploadImage('/api/users/upload-profile-image', file),

    uploadStoreLogo: (file: File) =>
        uploadImage('/api/users/upload-store-logo', file),

    uploadProductFile,
};

// Backward compatibility for existing components.
export const uploadService = uploadsService;
