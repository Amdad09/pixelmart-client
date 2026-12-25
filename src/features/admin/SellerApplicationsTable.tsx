'use client';

import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { sellerApplicationService } from '@/services/seller-applications.service';
import type { ReviewApplicationInput } from '@/types/seller-application';
import { formatDateTime } from '@/lib/date';

export default function SellerApplicationsTable() {
    const queryClient = useQueryClient();
    const [viewId, setViewId] = useState<string | null>(null);
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [rejectionReason, setRejectionReason] = useState('');

    const {
        data: applications = [],
        isLoading,
        isError,
    } = useQuery({
        queryKey: ['seller-applications', 'admin'],
        queryFn: sellerApplicationService.getAll,
    });

    const mutation = useMutation({
        mutationFn: ({
            id,
            payload,
        }: {
            id: string;
            payload: ReviewApplicationInput;
        }) => sellerApplicationService.review(id, payload),

        onSuccess: () => {
            toast.success('Application reviewed successfully');
            setSelectedId(null);
            setRejectionReason('');

            queryClient.invalidateQueries({
                queryKey: ['seller-applications', 'admin'],
            });
        },

        onError: (error: Error) => {
            toast.error(error.message);
        },
    });

    const handleReview = (id: string, payload: ReviewApplicationInput) => {
        mutation.mutate({ id, payload });
    };

    if (isLoading) {
        return <p>Loading applications...</p>;
    }

    if (isError) {
        return (
            <p className="text-sm text-red-500">Failed to load applications.</p>
        );
    }

    return (
        <div className="space-y-5">
            <div>
                <h1 className="text-2xl font-bold">Seller Applications</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    Review and manage seller requests.
                </p>
            </div>

            {applications.length === 0 ? (
                <div className="rounded-xl border p-8 text-center text-muted-foreground">
                    No seller applications found.
                </div>
            ) : (
                <div className="overflow-x-auto rounded-xl border">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-muted/50">
                            <tr>
                                <th className="p-4">Store</th>
                                <th className="p-4">Description</th>
                                <th className="p-4">Status</th>
                                <th className="p-4">Submitted</th>
                                <th className="p-4">Actions</th>
                            </tr>
                        </thead>

                        <tbody className="divide-y">
                            {applications.map((application) => (
                                <tr key={application._id}>
                                    <td className="p-4 font-medium">
                                        {application.storeName}
                                    </td>

                                    <td className="max-w-xs p-4">
                                        {application.description}
                                    </td>

                                    <td className="p-4">
                                        <span className="rounded-full border px-3 py-1 text-xs capitalize">
                                            {application.status}
                                        </span>
                                    </td>

                                    <td className="whitespace-nowrap p-4">
                                        {formatDateTime(
                                            application.submittedAt,
                                        )}
                                    </td>

                                    <td className="min-w-52 p-4">
                                        {application.status === 'pending' ? (
                                            <div className="flex flex-wrap gap-2">
                                                <button
                                                    onClick={() =>
                                                        setViewId(
                                                            application._id,
                                                        )
                                                    }
                                                    className="rounded-md border px-3 py-1.5 hover:bg-muted"
                                                >
                                                    View
                                                </button>
                                                <button
                                                    onClick={() =>
                                                        handleReview(
                                                            application._id,
                                                            {
                                                                status: 'approved',
                                                            },
                                                        )
                                                    }
                                                    disabled={
                                                        mutation.isPending
                                                    }
                                                    className="rounded-md bg-green-600 px-3 py-1.5 text-white disabled:opacity-50"
                                                >
                                                    Approve
                                                </button>

                                                <button
                                                    onClick={() => {
                                                        setSelectedId(
                                                            application._id,
                                                        );
                                                        setRejectionReason('');
                                                    }}
                                                    disabled={
                                                        mutation.isPending
                                                    }
                                                    className="rounded-md bg-red-600 px-3 py-1.5 text-white disabled:opacity-50"
                                                >
                                                    Reject
                                                </button>
                                            </div>
                                        ) : (
                                            <>
                                                <span className="mr-3 text-muted-foreground">
                                                    Reviewed
                                                </span>
                                                <button
                                                    onClick={() =>
                                                        setViewId(
                                                            application._id,
                                                        )
                                                    }
                                                    className="rounded-md border px-3 py-1.5 hover:bg-muted"
                                                >
                                                    View
                                                </button>
                                            </>
                                        )}

                                        {selectedId === application._id && (
                                            <div className="mt-3 space-y-2">
                                                <textarea
                                                    value={rejectionReason}
                                                    onChange={(e) =>
                                                        setRejectionReason(
                                                            e.target.value,
                                                        )
                                                    }
                                                    placeholder="Reason for rejection..."
                                                    rows={3}
                                                    className="w-full rounded-md border bg-background p-2"
                                                />

                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() =>
                                                            handleReview(
                                                                application._id,
                                                                {
                                                                    status: 'rejected',
                                                                    rejectionReason,
                                                                },
                                                            )
                                                        }
                                                        disabled={
                                                            mutation.isPending ||
                                                            rejectionReason.trim()
                                                                .length < 5
                                                        }
                                                        className="rounded-md bg-red-600 px-3 py-1.5 text-white disabled:opacity-50"
                                                    >
                                                        Confirm Reject
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            setSelectedId(null)
                                                        }
                                                        className="rounded-md border px-3 py-1.5"
                                                    >
                                                        Cancel
                                                    </button>
                                                </div>
                                            </div>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            {viewId &&
                (() => {
                    const application = applications.find(
                        (item) => item._id === viewId,
                    );

                    if (!application) return null;

                    return (
                        <div
                            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
                            onClick={() => setViewId(null)}
                        >
                            <div
                                role="dialog"
                                aria-modal="true"
                                aria-labelledby="seller-details-title"
                                className="w-full max-w-xl space-y-5 rounded-xl border bg-background p-6 shadow-xl"
                                onClick={(e) => e.stopPropagation()}
                            >
                                <div className="flex items-center justify-between">
                                    <h2
                                        id="seller-details-title"
                                        className="text-xl font-bold"
                                    >
                                        Seller Application Details
                                    </h2>

                                    <button
                                        onClick={() => setViewId(null)}
                                        className="rounded-md border px-3 py-1"
                                    >
                                        Close
                                    </button>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <p className="text-sm text-muted-foreground">
                                            Store Name
                                        </p>
                                        <p className="font-semibold">
                                            {application.storeName}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-muted-foreground">
                                            Description
                                        </p>
                                        <p className="whitespace-pre-wrap">
                                            {application.description}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-muted-foreground">
                                            Application Status
                                        </p>
                                        <p className="font-medium capitalize">
                                            {application.status}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="text-sm text-muted-foreground">
                                            Submitted Date
                                        </p>
                                        <p>
                                            {new Date(
                                                application.submittedAt,
                                            ).toLocaleString()}
                                        </p>
                                    </div>

                                    {application.rejectionReason && (
                                        <div className="rounded-lg border border-red-500/30 bg-red-500/5 p-4">
                                            <p className="font-semibold text-red-600">
                                                Rejection Reason
                                            </p>
                                            <p className="mt-2 whitespace-pre-wrap text-sm">
                                                {application.rejectionReason}
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    );
                })()}
        </div>
    );
}
