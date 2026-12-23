'use client';

import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { toast } from 'sonner';

import { sellerApplicationService } from '@/services/seller-applications.service';

const applicationSchema = z.object({
    storeName: z
        .string()
        .trim()
        .min(3, 'Store name must be at least 3 characters')
        .max(60),
    description: z
        .string()
        .trim()
        .min(20, 'Description must be at least 20 characters')
        .max(1000),
});

export default function SellerApplicationForm() {
    const queryClient = useQueryClient();

    const [storeName, setStoreName] = useState('');
    const [description, setDescription] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});

    const { data: application, isLoading } = useQuery({
        queryKey: ['seller-application', 'me'],
        queryFn: sellerApplicationService.getMyApplication,
    });

    const mutation = useMutation({
        mutationFn: sellerApplicationService.create,
        onSuccess: (data) => {
            queryClient.setQueryData(['seller-application', 'me'], data);

            toast.success('Seller application submitted successfully');
            setErrors({});
        },
        onError: (error: Error) => {
            toast.error(error.message);
        },
    });

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const result = applicationSchema.safeParse({
            storeName,
            description,
        });

        if (!result.success) {
            const fieldErrors: Record<string, string> = {};

            result.error.issues.forEach((issue) => {
                const field = issue.path[0];

                if (field) {
                    fieldErrors[String(field)] = issue.message;
                }
            });

            setErrors(fieldErrors);
            return;
        }

        setErrors({});
        mutation.mutate(result.data);
    };

    if (isLoading) {
        return (
            <p className="text-sm text-muted-foreground">
                Loading application...
            </p>
        );
    }

    if (application?.status === 'approved') {
        return (
            <div className="rounded-xl border p-6">
                <h2 className="text-lg font-semibold">
                    Seller account approved
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                    Your seller application has been approved.
                </p>
            </div>
        );
    }

    if (application?.status === 'pending') {
        return (
            <div className="rounded-xl border p-6">
                <h2 className="text-lg font-semibold">
                    Application under review
                </h2>
                <p className="mt-2 text-sm text-muted-foreground">
                    Your application for {application.storeName} is pending. Our
                    admin team will review it soon.
                </p>
                <p className="mt-4 text-sm font-medium">Status: Pending</p>
            </div>
        );
    }

    return (
        <div className="max-w-2xl rounded-xl border p-6">
            <h1 className="text-2xl font-bold">Become a Seller</h1>

            <p className="mt-2 text-sm text-muted-foreground">
                Apply to start selling your digital products on PixelMart.
            </p>

            {application?.status === 'rejected' && (
                <div className="mt-5 rounded-lg border border-red-300 p-4">
                    <p className="font-medium text-red-600">
                        Your previous application was rejected.
                    </p>
                    <p className="mt-2 text-sm">
                        Reason:{' '}
                        {application.rejectionReason || 'No reason provided'}
                    </p>
                    <p className="mt-2 text-sm text-muted-foreground">
                        You can submit a new application.
                    </p>
                </div>
            )}

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div>
                    <label
                        htmlFor="storeName"
                        className="mb-2 block text-sm font-medium"
                    >
                        Store Name
                    </label>
                    <input
                        id="storeName"
                        value={storeName}
                        onChange={(e) => setStoreName(e.target.value)}
                        placeholder="Your store name"
                        className="w-full rounded-lg border bg-background px-3 py-2.5 outline-none focus:ring-2 focus:ring-primary"
                    />
                    {errors.storeName && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.storeName}
                        </p>
                    )}
                </div>

                <div>
                    <label
                        htmlFor="description"
                        className="mb-2 block text-sm font-medium"
                    >
                        Store Description
                    </label>
                    <textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        rows={5}
                        placeholder="Tell us about your store and the products you plan to sell..."
                        className="w-full resize-y rounded-lg border bg-background px-3 py-2.5 outline-none focus:ring-2 focus:ring-primary"
                    />
                    {errors.description && (
                        <p className="mt-1 text-sm text-red-500">
                            {errors.description}
                        </p>
                    )}
                </div>

                <button
                    type="submit"
                    disabled={mutation.isPending}
                    className="rounded-lg bg-primary px-5 py-2.5 font-medium text-primary-foreground disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {mutation.isPending
                        ? 'Submitting...'
                        : application?.status === 'rejected'
                          ? 'Resubmit Application'
                          : 'Submit Application'}
                </button>
            </form>
        </div>
    );
}
