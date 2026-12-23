'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import type { UploadedImage } from '@/services/uploads.service';import { apiGet } from '@/lib/api';
import type { ApiResponse, Category } from '@/types/category';
import { productService } from '@/services/products.service';
import type { Product } from '@/types/product';

import { productSchema, type ProductFormValues } from './product.schema';
import ImageUpload from '@/components/shared/ImageUpload';

interface ProductFormProps {
    product?: Product;
}

export default function ProductForm({ product }: ProductFormProps) {
    const router = useRouter();

    const [categories, setCategories] = useState<Category[]>([]);
    const [image, setImage] = useState<UploadedImage | null>(
        product
            ? {
                  url: product.imageUrl,
                  publicId: product.imagePublicId,
              }
            : null,
    );
    const [loadingCategories, setLoadingCategories] = useState(true);

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm<ProductFormValues>({
        resolver: zodResolver(productSchema),
        defaultValues: {
            title: product?.title ?? '',
            description: product?.description ?? '',
            price: product?.price ?? 0,
            categoryId: product?.categoryId ?? '',
            imageUrl: product?.imageUrl ?? '',
            imagePublicId: product?.imagePublicId ?? '',
        },
    });

    useEffect(() => {
        const loadCategories = async () => {
            try {
                const response =
                    await apiGet<ApiResponse<Category[]>>('/api/categories');

                setCategories(response.data);
            } catch (error) {
                toast.error(
                    error instanceof Error
                        ? error.message
                        : 'Failed to load categories',
                );
            } finally {
                setLoadingCategories(false);
            }
        };

        void loadCategories();
    }, []);

    const handleImageChange = (uploadedImage: UploadedImage | null) => {
        setImage(uploadedImage);

        setValue('imageUrl', uploadedImage?.url ?? '', {
            shouldValidate: true,
        });

        setValue('imagePublicId', uploadedImage?.publicId ?? '', {
            shouldValidate: true,
        });
    };

    const onSubmit = async (values: ProductFormValues) => {
        try {
            if (product) {
                await productService.update(product._id, values);
                toast.success('Product updated successfully');
            } else {
                await productService.create(values);
                toast.success('Product submitted for approval');
            }

            router.push('/dashboard/seller/products');
            router.refresh();
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : 'Something went wrong',
            );
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
                <label htmlFor="title" className="text-sm font-medium">
                    Product Title
                </label>

                <input
                    id="title"
                    {...register('title')}
                    placeholder="Enter product title"
                    className="w-full rounded-md border border-border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
                />

                {errors.title && (
                    <p className="text-sm text-red-500">
                        {errors.title.message}
                    </p>
                )}
            </div>

            <div className="space-y-2">
                <label htmlFor="description" className="text-sm font-medium">
                    Description
                </label>

                <textarea
                    id="description"
                    {...register('description')}
                    rows={5}
                    placeholder="Describe your product..."
                    className="w-full rounded-md border border-border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
                />

                {errors.description && (
                    <p className="text-sm text-red-500">
                        {errors.description.message}
                    </p>
                )}
            </div>

            <div className="space-y-2">
                <label htmlFor="price" className="text-sm font-medium">
                    Price (USD)
                </label>

                <input
                    id="price"
                    type="number"
                    step="0.01"
                    min="0.01"
                    {...register('price', { valueAsNumber: true })}
                    placeholder="29.99"
                    className="w-full rounded-md border border-border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
                />

                {errors.price && (
                    <p className="text-sm text-red-500">
                        {errors.price.message}
                    </p>
                )}
            </div>

            <div className="space-y-2">
                <label htmlFor="categoryId" className="text-sm font-medium">
                    Category
                </label>

                <select
                    id="categoryId"
                    {...register('categoryId')}
                    disabled={loadingCategories}
                    className="w-full rounded-md border border-border bg-background px-3 py-2 outline-none focus:ring-2 focus:ring-primary"
                >
                    <option value="">
                        {loadingCategories
                            ? 'Loading categories...'
                            : 'Select a category'}
                    </option>

                    {categories.map((category) => (
                        <option key={category._id} value={category._id}>
                            {category.name}
                        </option>
                    ))}
                </select>

                {errors.categoryId && (
                    <p className="text-sm text-red-500">
                        {errors.categoryId.message}
                    </p>
                )}
            </div>

            <div className="space-y-2">
                <label className="text-sm font-medium">Product Image</label>

                <ImageUpload
                    value={image}
                    uploadType="category"
                    onChange={handleImageChange}
                    disabled={isSubmitting}
                />

                {errors.imageUrl && (
                    <p className="text-sm text-red-500">
                        {errors.imageUrl.message}
                    </p>
                )}
            </div>

            <button
                type="submit"
                disabled={isSubmitting || loadingCategories}
                className="w-full rounded-md bg-primary px-5 py-3 font-semibold text-primary-foreground hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
            >
                {isSubmitting
                    ? 'Saving...'
                    : product
                      ? 'Update Product'
                      : 'Submit for Approval'}
            </button>
        </form>
    );
}
