'use client';

import { useState } from 'react';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import { categoryService } from '@/services/categories.service';
import type { Category, CategoryInput } from '@/types/category';
import type { UploadedImage } from '@/services/uploads.service';
import ImageUpload from '@/components/shared/ImageUpload';
import Image from 'next/image';

const initialForm: CategoryInput = {
    name: '',
    description: '',
    imageUrl: '',
    imagePublicId: '',
};

export default function CategoriesManagement() {
    const queryClient = useQueryClient();

    const [form, setForm] = useState<CategoryInput>(initialForm);
    const [image, setImage] = useState<UploadedImage | null>(null);
    const [editingCategory, setEditingCategory] = useState<Category | null>(
        null,
    );
    const [formError, setFormError] = useState('');

    const {
        data: categories = [],
        isLoading,
        isError,
        refetch,
    } = useQuery<Category[], Error>({
        queryKey: ['categories', 'admin'],
        queryFn: categoryService.getAll,
    });

    const refreshCategories = () =>
        queryClient.invalidateQueries({
            queryKey: ['categories', 'admin'],
        });

    const resetForm = () => {
        setForm(initialForm);
        setImage(null);
        setEditingCategory(null);
        setFormError('');
    };

    const createMutation = useMutation<Category, Error, CategoryInput>({
        mutationFn: categoryService.create,
        onSuccess: () => {
            toast.success('Category created successfully');
            resetForm();
            refreshCategories();
        },
        onError: (error) => {
            toast.error(error.message);
        },
    });

    const updateMutation = useMutation<
        Category,
        Error,
        { id: string; payload: CategoryInput }
    >({
        mutationFn: ({ id, payload }) => categoryService.update(id, payload),
        onSuccess: () => {
            toast.success('Category updated successfully');
            resetForm();
            refreshCategories();
        },
        onError: (error) => {
            toast.error(error.message);
        },
    });

    const statusMutation = useMutation<
        Category,
        Error,
        { id: string; isActive: boolean }
    >({
        mutationFn: ({ id, isActive }) =>
            categoryService.updateStatus(id, isActive),
        onSuccess: () => {
            toast.success('Category status updated');
            refreshCategories();
        },
        onError: (error) => {
            toast.error(error.message);
        },
    });

    const handleEdit = (category: Category) => {
        setEditingCategory(category);

        setForm({
            name: category.name,
            description: category.description,
            imageUrl: category.imageUrl,
            imagePublicId: category.imagePublicId ?? '',
        });

        setImage(
            category.imagePublicId
                ? {
                      url: category.imageUrl,
                      publicId: category.imagePublicId,
                  }
                : null,
        );

        setFormError('');
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const name = form.name.trim();

        if (name.length < 2) {
            setFormError('Category name must contain at least 2 characters');
            return;
        }

        if (!image) {
            setFormError('Please upload a category image');
            return;
        }

        const payload: CategoryInput = {
            name,
            description: form.description.trim(),
            imageUrl: image.url,
            imagePublicId: image.publicId,
        };

        setFormError('');

        if (editingCategory) {
            updateMutation.mutate({
                id: editingCategory._id,
                payload,
            });
        } else {
            createMutation.mutate(payload);
        }
    };

    const isSaving = createMutation.isPending || updateMutation.isPending;

    if (isLoading) {
        return (
            <p className="py-10 text-center text-sm text-muted-foreground">
                Loading categories...
            </p>
        );
    }

    if (isError) {
        return (
            <div className="rounded-xl border p-6 text-center">
                <p className="text-sm text-destructive">
                    Failed to load categories.
                </p>

                <button
                    type="button"
                    onClick={() => refetch()}
                    className="mt-3 text-sm font-medium underline"
                >
                    Try again
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-8">
            {/* Page Header */}
            <div>
                <h1 className="text-2xl font-bold tracking-tight">
                    Categories
                </h1>

                <p className="mt-1 text-sm text-muted-foreground">
                    Manage the categories available in PixelMart.
                </p>
            </div>

            {/* Category Form */}
            <form
                onSubmit={handleSubmit}
                className="space-y-5 rounded-xl border bg-card p-5"
            >
                <div>
                    <h2 className="font-semibold">
                        {editingCategory ? 'Edit Category' : 'Create Category'}
                    </h2>

                    <p className="mt-1 text-sm text-muted-foreground">
                        Add category information below.
                    </p>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">
                            Category Name
                        </label>

                        <input
                            value={form.name}
                            onChange={(event) =>
                                setForm({
                                    ...form,
                                    name: event.target.value,
                                })
                            }
                            placeholder="e.g. Web Templates"
                            maxLength={50}
                            className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">
                            Description
                        </label>

                        <input
                            value={form.description}
                            onChange={(event) =>
                                setForm({
                                    ...form,
                                    description: event.target.value,
                                })
                            }
                            placeholder="Short category description"
                            className="w-full rounded-lg border bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary"
                        />
                    </div>
                </div>

                {/* Image Upload */}
                <div className="space-y-2">
                    <label className="text-sm font-medium">
                        Category Image
                    </label>

                    <ImageUpload
                        value={image}
                        uploadType="category"
                        onChange={(uploadedImage) => {
                            setImage(uploadedImage);

                            setForm((previous) => ({
                                ...previous,
                                imageUrl: uploadedImage?.url ?? '',
                                imagePublicId: uploadedImage?.publicId ?? '',
                            }));

                            setFormError('');
                        }}
                    />
                </div>

                {formError && (
                    <p className="text-sm text-destructive">{formError}</p>
                )}

                <div className="flex flex-wrap gap-2">
                    <button
                        type="submit"
                        disabled={isSaving}
                        className="rounded-lg bg-primary px-5 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-50"
                    >
                        {isSaving
                            ? 'Saving...'
                            : editingCategory
                              ? 'Save Changes'
                              : 'Create Category'}
                    </button>

                    {editingCategory && (
                        <button
                            type="button"
                            onClick={resetForm}
                            disabled={isSaving}
                            className="rounded-lg border px-5 py-2 text-sm font-medium disabled:opacity-50"
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>

            {/* Category List */}
            <div className="overflow-hidden rounded-xl border">
                <div className="flex items-center justify-between border-b p-5">
                    <div>
                        <h2 className="font-semibold">All Categories</h2>

                        <p className="text-sm text-muted-foreground">
                            {categories.length} categories
                        </p>
                    </div>
                </div>

                {categories.length === 0 ? (
                    <p className="p-8 text-center text-sm text-muted-foreground">
                        No categories found. Create your first category.
                    </p>
                ) : (
                    <div className="divide-y">
                        {categories.map((category) => (
                            <div
                                key={category._id}
                                className="flex flex-wrap items-center gap-4 p-4"
                            >
                                <Image
                                    src={category.imageUrl}
                                    alt={category.name}
                                    width={48}
                                    height={48}
                                    className="rounded-md object-cover"
                                />

                                <div className="min-w-0 flex-1">
                                    <p className="truncate font-medium">
                                        {category.name}
                                    </p>

                                    <p className="mt-1 truncate text-sm text-muted-foreground">
                                        {category.description || category.slug}
                                    </p>
                                </div>

                                <span
                                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                                        category.isActive
                                            ? 'bg-green-500/10 text-green-600'
                                            : 'bg-muted text-muted-foreground'
                                    }`}
                                >
                                    {category.isActive ? 'Active' : 'Inactive'}
                                </span>

                                <div className="flex gap-2">
                                    <button
                                        type="button"
                                        onClick={() => handleEdit(category)}
                                        className="rounded-lg border px-3 py-2 text-xs font-medium"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        type="button"
                                        disabled={statusMutation.isPending}
                                        onClick={() =>
                                            statusMutation.mutate({
                                                id: category._id,
                                                isActive: !category.isActive,
                                            })
                                        }
                                        className="rounded-lg border px-3 py-2 text-xs font-medium disabled:opacity-50"
                                    >
                                        {category.isActive
                                            ? 'Deactivate'
                                            : 'Activate'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
