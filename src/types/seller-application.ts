export type SellerApplicationStatus = 'pending' | 'approved' | 'rejected';

export interface SellerApplication {
    createdAt(createdAt: any): import("react").ReactNode;
    _id: string;
    userId: string;
    storeName: string;
    description: string;
    status: SellerApplicationStatus;
    rejectionReason?: string;
    submittedAt: string;
    reviewedAt?: string;
    reviewedBy?: string;
}

export interface SellerApplicationInput {
    storeName: string;
    description: string;
}

export type ReviewApplicationInput =
    | { status: 'approved' }
    | { status: 'rejected'; rejectionReason: string };

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
}
