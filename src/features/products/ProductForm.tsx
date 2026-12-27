'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';

import { apiGet } from '@/lib/api';
import type { ApiResponse, Category } from '@/types/category';
import { productService } from '@/services/products.service';
import {
    uploadService,
    type UploadedImage,
    type UploadedProductFile,
} from '@/services/uploads.service';
import type { Product, ProductType } from '@/types/product';

import { productSchema, type ProductFormValues } from './product.schema';
import ImageUpload from '@/components/shared/ImageUpload';

interface ProductFormProps {
    product?: Product;
}

const inputClass =
    'w-full rounded-xl border border-border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20';

const labelClass = 'mb-2 block text-sm font-medium';

const allowedFileExtensions = [
    '.zip',
    '.pdf',
    '.epub',
    '.docx',
    '.pptx',
    '.xlsx',
    '.psd',
    '.ai',
    '.fig',
    '.sketch',
    '.txt',
];

const MAX_FILE_SIZE = 50 * 1024 * 1024;

const formatFileSize = (bytes: number) => {
    if (bytes < 1024 * 1024) {
        return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

export default function ProductForm({ product }: ProductFormProps) {
    const router = useRouter();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const previewInputRef = useRef<HTMLInputElement>(null);

    const [categories, setCategories] = useState<Category[]>([]);
    const [loadingCategories, setLoadingCategories] = useState(true);
    const [image, setImage] = useState<UploadedImage | null>(
        product
            ? {
                  url: product.imageUrl,
                  publicId: product.imagePublicId ?? '',
              }
            : null,
    );

    const [previewImages, setPreviewImages] = useState<string[]>(
        product?.previewImages ?? [],
    );
    const [uploadedFile, setUploadedFile] =
        useState<UploadedProductFile | null>(
            product?.file?.storageKey
                ? {
                      fileName: product.file.fileName,
                      fileType: product.file.fileType,
                      fileSize: product.file.fileSize,
                      storageKey: product.file.storageKey,
                  }
                : null,
        );

    const [uploadingFile, setUploadingFile] = useState(false);
    const [uploadingPreview, setUploadingPreview] = useState(false);
    const [tagsInput, setTagsInput] = useState(product?.tags?.join(', ') ?? '');
    const [outcomesInput, setOutcomesInput] = useState(
        product?.courseDetails?.learningOutcomes?.join('\n') ?? '',
    );
    const [requirementsInput, setRequirementsInput] = useState(
        product?.courseDetails?.requirements?.join('\n') ?? '',
    );
    const [modulesInput, setModulesInput] = useState(
        product?.courseDetails?.modules
            ?.map(
                (module) =>
                    `${module.title}\n${module.lessons
                        .map((lesson) => `- ${lesson.title}`)
                        .join('\n')}`,
            )
            .join('\n\n') ?? '',
    );

    const {
        register,
        handleSubmit,
        watch,
        setValue,
        formState: { errors, isSubmitting },
    } = useForm<ProductFormValues>({
        resolver: zodResolver(productSchema),
        defaultValues: {
            title: product?.title ?? '',
            shortDescription: product?.shortDescription ?? '',
            description: product?.description ?? '',
            price: product?.price ?? undefined,
            discountPrice: product?.discountPrice ?? undefined,
            categoryId: product?.categoryId ?? '',
            imageUrl: product?.imageUrl ?? '',
            imagePublicId: product?.imagePublicId ?? '',
            previewImages: product?.previewImages ?? [],
            tags: product?.tags ?? [],
            productType: product?.productType ?? 'digital-asset',
            file: product?.file?.storageKey
                ? {
                      fileName: product.file.fileName,
                      fileType: product.file.fileType,
                      fileSize: product.file.fileSize,
                      storageKey: product.file.storageKey,
                  }
                : undefined,
            courseDetails: product?.courseDetails
                ? {
                      ...product.courseDetails,
                      learningOutcomes:
                          product.courseDetails.learningOutcomes ?? [],
                      requirements: product.courseDetails.requirements ?? [],
                      modules: product.courseDetails.modules ?? [],
                  }
                : undefined,
        },
    });

    const productType = watch('productType');
    const selectedFile = watch('file');

    useEffect(() => {
        const loadCategories = async () => {
            try {
                const response =
                    await apiGet<ApiResponse<Category[]>>('/api/categories');

                setCategories(
                    response.data.filter((category) => category.isActive),
                );
            } catch (error) {
                toast.error(
                    error instanceof Error
                        ? error.message
                        : 'Could not load categories',
                );
            } finally {
                setLoadingCategories(false);
            }
        };

        void loadCategories();
    }, []);

    const handleImageChange = (uploaded: UploadedImage | null) => {
        setImage(uploaded);

        setValue('imageUrl', uploaded?.url ?? '', {
            shouldValidate: true,
        });

        setValue('imagePublicId', uploaded?.publicId ?? '', {
            shouldValidate: true,
        });
    };

    const handlePreviewUpload = async (files: FileList | null) => {
        if (!files?.length) return;

        const remaining = 4 - previewImages.length;

        if (remaining <= 0) {
            toast.error('Maximum 4 preview images allowed');
            return;
        }

        const selected = Array.from(files).slice(0, remaining);

        for (const file of selected) {
            if (
                !['image/jpeg', 'image/png', 'image/webp'].includes(file.type)
            ) {
                toast.error(`${file.name}: Only JPG, PNG and WebP are allowed`);
                return;
            }

            if (file.size > 5 * 1024 * 1024) {
                toast.error(`${file.name}: Image must be smaller than 5 MB`);
                return;
            }
        }

        setUploadingPreview(true);

        try {
            const uploaded = await Promise.all(
                selected.map((file) => uploadService.uploadProductImage(file)),
            );

            const nextImages = [
                ...previewImages,
                ...uploaded.map((item) => item.url),
            ];

            setPreviewImages(nextImages);
            setValue('previewImages', nextImages, {
                shouldValidate: true,
            });

            toast.success('Preview images uploaded');
        } catch (error) {
            toast.error(
                error instanceof Error
                    ? error.message
                    : 'Preview upload failed',
            );
        } finally {
            setUploadingPreview(false);

            if (previewInputRef.current) {
                previewInputRef.current.value = '';
            }
        }
    };

    const removePreview = (index: number) => {
        const nextImages = previewImages.filter(
            (_, imageIndex) => imageIndex !== index,
        );

        setPreviewImages(nextImages);
        setValue('previewImages', nextImages);
    };

    const handleFileUpload = async (file?: File) => {
        if (!file) return;

        const extension = `.${file.name.split('.').pop()?.toLowerCase()}`;

        if (!allowedFileExtensions.includes(extension)) {
            toast.error('This file type is not supported');
            return;
        }

        if (file.size === 0 || file.size > MAX_FILE_SIZE) {
            toast.error('File must be between 1 byte and 50 MB');
            return;
        }

        setUploadingFile(true);

        try {
            const uploaded = await uploadService.uploadProductFile(file);

            setUploadedFile(uploaded);
            setValue('file', uploaded, {
                shouldValidate: true,
            });

            toast.success('Private product file uploaded');
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : 'File upload failed',
            );
        } finally {
            setUploadingFile(false);

            if (fileInputRef.current) {
                fileInputRef.current.value = '';
            }
        }
    };

    const parseLines = (value: string) =>
        value
            .split('\n')
            .map((line) => line.trim())
            .filter(Boolean);

    const parseModules = () => {
        const blocks = modulesInput
            .split(/\n\s*\n/)
            .map((block) => block.trim())
            .filter(Boolean);

        return blocks.map((block) => {
            const lines = block
                .split('\n')
                .map((line) => line.trim())
                .filter(Boolean);

            return {
                title: lines[0],
                lessons: lines
                    .slice(1)
                    .map((line) => ({
                        title: line.replace(/^-\s*/, ''),
                        isPreview: false,
                    }))
                    .filter((lesson) => lesson.title.length > 0),
            };
        });
    };

    const onSubmit = async (values: ProductFormValues) => {
        try {
            const payload: ProductFormValues = {
                ...values,
                tags: tagsInput
                    .split(',')
                    .map((tag) => tag.trim())
                    .filter(Boolean)
                    .slice(0, 10),
                previewImages,
                file: uploadedFile ?? values.file,
                ...(values.productType === 'course'
                    ? {
                          courseDetails: {
                              level: values.courseDetails?.level ?? '',
                              language: values.courseDetails?.language ?? '',
                              duration: values.courseDetails?.duration ?? '',
                              learningOutcomes: parseLines(outcomesInput),
                              requirements: parseLines(requirementsInput),
                              modules: parseModules(),
                          },
                      }
                    : {
                          courseDetails: undefined,
                      }),
            };

            if (!payload.file) {
                toast.error('Please upload your digital product file');
                return;
            }

            if (product) {
                await productService.update(product._id, payload);
                toast.success('Product updated successfully');
            } else {
                await productService.create(payload);
                toast.success('Product submitted for admin approval');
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
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <section className="space-y-5">
                <div>
                    <h2 className="text-lg font-semibold">
                        Product information
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Tell buyers what makes your digital product valuable.
                    </p>
                </div>

                <div>
                    <label className={labelClass}>Product name</label>
                    <input
                        {...register('title')}
                        placeholder="e.g. Complete React Dashboard UI Kit"
                        className={inputClass}
                    />
                    {errors.title && (
                        <p className="mt-1 text-xs text-red-500">
                            {errors.title.message}
                        </p>
                    )}
                </div>

                <div>
                    <label className={labelClass}>Product type</label>
                    <select {...register('productType')} className={inputClass}>
                        <option value="digital-asset">Digital Asset</option>
                        <option value="course">Online Course</option>
                        <option value="source-code">Source Code</option>
                        <option value="template">Template</option>
                        <option value="ebook">eBook</option>
                    </select>
                </div>

                <div>
                    <label className={labelClass}>Category</label>
                    <select
                        {...register('categoryId')}
                        disabled={loadingCategories}
                        className={inputClass}
                    >
                        <option value="">
                            {loadingCategories
                                ? 'Loading categories...'
                                : 'Choose a category'}
                        </option>
                        {categories.map((category) => (
                            <option key={category._id} value={category._id}>
                                {category.name}
                            </option>
                        ))}
                    </select>
                    {errors.categoryId && (
                        <p className="mt-1 text-xs text-red-500">
                            {errors.categoryId.message}
                        </p>
                    )}
                </div>

                <div>
                    <label className={labelClass}>Short description</label>
                    <textarea
                        {...register('shortDescription')}
                        rows={2}
                        maxLength={250}
                        placeholder="A short summary shown on product cards..."
                        className={inputClass}
                    />
                    {errors.shortDescription && (
                        <p className="mt-1 text-xs text-red-500">
                            {errors.shortDescription.message}
                        </p>
                    )}
                </div>

                <div>
                    <label className={labelClass}>Full description</label>
                    <textarea
                        {...register('description')}
                        rows={6}
                        placeholder="Explain the features, contents and benefits..."
                        className={inputClass}
                    />
                    {errors.description && (
                        <p className="mt-1 text-xs text-red-500">
                            {errors.description.message}
                        </p>
                    )}
                </div>

                <div>
                    <label className={labelClass}>Tags</label>
                    <input
                        value={tagsInput}
                        onChange={(event) => setTagsInput(event.target.value)}
                        placeholder="react, dashboard, nextjs, ui kit"
                        className={inputClass}
                    />
                    <p className="mt-1 text-xs text-muted-foreground">
                        Separate tags with commas. Maximum 10 tags.
                    </p>
                </div>
            </section>

            <section className="space-y-5 border-t border-border pt-7">
                <div>
                    <h2 className="text-lg font-semibold">Product images</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        Add a clear thumbnail and up to four preview images.
                    </p>
                </div>

                <div>
                    <label className={labelClass}>Thumbnail image</label>
                    <ImageUpload
                        value={image}
                        uploadType="product"
                        onChange={handleImageChange}
                        disabled={isSubmitting}
                    />
                    {errors.imageUrl && (
                        <p className="mt-1 text-xs text-red-500">
                            {errors.imageUrl.message}
                        </p>
                    )}
                </div>

                <div>
                    <label className={labelClass}>Preview images</label>
                    <input
                        ref={previewInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp"
                        multiple
                        hidden
                        onChange={(event) =>
                            void handlePreviewUpload(event.target.files)
                        }
                    />

                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                        {previewImages.map((src, index) => (
                            <div
                                key={`${src}-${index}`}
                                className="group relative aspect-square overflow-hidden rounded-xl border border-border"
                            >
                                <Image
                                    src={src}
                                    alt={`Product preview ${index + 1}`}
                                    fill
                                    unoptimized
                                    sizes="160px"
                                    className="object-cover"
                                />
                                <button
                                    type="button"
                                    onClick={() => removePreview(index)}
                                    className="absolute right-2 top-2 rounded-lg bg-black/75 px-2 py-1 text-xs text-white"
                                >
                                    Remove
                                </button>
                            </div>
                        ))}

                        {previewImages.length < 4 && (
                            <button
                                type="button"
                                disabled={uploadingPreview}
                                onClick={() => previewInputRef.current?.click()}
                                className="flex aspect-square flex-col items-center justify-center rounded-xl border-2 border-dashed border-border text-sm text-muted-foreground transition hover:border-primary hover:text-primary disabled:opacity-50"
                            >
                                <span className="text-3xl">+</span>
                                {uploadingPreview
                                    ? 'Uploading...'
                                    : 'Add image'}
                            </button>
                        )}
                    </div>
                </div>
            </section>

            <section className="space-y-5 border-t border-border pt-7">
                <div>
                    <h2 className="text-lg font-semibold">
                        Digital product file
                    </h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        This file is stored privately and is available to
                        eligible buyers after purchase.
                    </p>
                </div>

                <input
                    ref={fileInputRef}
                    type="file"
                    hidden
                    accept={allowedFileExtensions.join(',')}
                    onChange={(event) =>
                        void handleFileUpload(event.target.files?.[0])
                    }
                />

                <div className="rounded-xl border border-dashed border-border bg-background p-5">
                    {uploadedFile ? (
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="min-w-0">
                                <p className="truncate font-medium">
                                    {uploadedFile.fileName}
                                </p>
                                <p className="mt-1 text-xs text-muted-foreground">
                                    {uploadedFile.fileType} ·{' '}
                                    {formatFileSize(uploadedFile.fileSize)}
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => {
                                    setUploadedFile(null);
                                    setValue('file', undefined, {
                                        shouldValidate: true,
                                    });
                                }}
                                className="text-sm text-red-500 hover:underline"
                            >
                                Remove
                            </button>
                        </div>
                    ) : (
                        <div className="text-center">
                            <p className="font-medium">
                                {uploadingFile
                                    ? 'Uploading securely...'
                                    : 'Upload your digital file'}
                            </p>
                            <p className="mt-1 text-xs text-muted-foreground">
                                ZIP, PDF, EPUB, DOCX, PPTX, XLSX, PSD, AI, FIG,
                                SKETCH, TXT · Max 50 MB
                            </p>
                            <button
                                type="button"
                                disabled={uploadingFile}
                                onClick={() => fileInputRef.current?.click()}
                                className="mt-4 rounded-xl border border-border px-5 py-2 text-sm font-semibold transition hover:border-primary hover:text-primary disabled:opacity-50"
                            >
                                {uploadingFile
                                    ? 'Please wait...'
                                    : 'Choose file'}
                            </button>
                        </div>
                    )}
                </div>

                {errors.file && (
                    <p className="text-xs text-red-500">
                        {errors.file.message}
                    </p>
                )}
                {selectedFile && !uploadedFile && (
                    <p className="text-xs text-muted-foreground">
                        Existing file metadata is available.
                    </p>
                )}
            </section>

            <section className="space-y-5 border-t border-border pt-7">
                <div>
                    <h2 className="text-lg font-semibold">Pricing</h2>
                    <p className="mt-1 text-sm text-muted-foreground">
                        All prices are in Bangladeshi Taka (৳).
                    </p>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                        <label className={labelClass}>Regular price (৳)</label>
                        <input
                            type="number"
                            min="1"
                            step="0.01"
                            {...register('price', { valueAsNumber: true })}
                            placeholder="1500"
                            className={inputClass}
                        />
                        {errors.price && (
                            <p className="mt-1 text-xs text-red-500">
                                {errors.price.message}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className={labelClass}>Discount price (৳)</label>
                        <input
                            type="number"
                            min="1"
                            step="0.01"
                            {...register('discountPrice', {
                                setValueAs: (value) =>
                                    value === '' ? undefined : Number(value),
                            })}
                            placeholder="Optional"
                            className={inputClass}
                        />
                        {errors.discountPrice && (
                            <p className="mt-1 text-xs text-red-500">
                                {errors.discountPrice.message}
                            </p>
                        )}
                    </div>
                </div>
            </section>

            {productType === 'course' && (
                <section className="space-y-5 border-t border-border pt-7">
                    <div>
                        <h2 className="text-lg font-semibold">
                            Course curriculum
                        </h2>
                        <p className="mt-1 text-sm text-muted-foreground">
                            Add course information and organize lessons into
                            modules.
                        </p>
                    </div>

                    <div className="grid gap-5 sm:grid-cols-3">
                        <div>
                            <label className={labelClass}>Level</label>
                            <select
                                {...register('courseDetails.level')}
                                className={inputClass}
                            >
                                <option value="">Choose level</option>
                                <option value="Beginner">Beginner</option>
                                <option value="Intermediate">
                                    Intermediate
                                </option>
                                <option value="Advanced">Advanced</option>
                                <option value="All levels">All levels</option>
                            </select>
                        </div>

                        <div>
                            <label className={labelClass}>Language</label>
                            <input
                                {...register('courseDetails.language')}
                                placeholder="English"
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <label className={labelClass}>Duration</label>
                            <input
                                {...register('courseDetails.duration')}
                                placeholder="e.g. 12 hours"
                                className={inputClass}
                            />
                        </div>
                    </div>

                    <div>
                        <label className={labelClass}>Learning outcomes</label>
                        <textarea
                            value={outcomesInput}
                            onChange={(event) =>
                                setOutcomesInput(event.target.value)
                            }
                            rows={4}
                            placeholder={
                                'One outcome per line\nBuild real-world projects\nUnderstand the fundamentals'
                            }
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label className={labelClass}>Requirements</label>
                        <textarea
                            value={requirementsInput}
                            onChange={(event) =>
                                setRequirementsInput(event.target.value)
                            }
                            rows={3}
                            placeholder={
                                'One requirement per line\nBasic computer knowledge'
                            }
                            className={inputClass}
                        />
                    </div>

                    <div>
                        <label className={labelClass}>
                            Modules and lessons
                        </label>
                        <textarea
                            value={modulesInput}
                            onChange={(event) =>
                                setModulesInput(event.target.value)
                            }
                            rows={9}
                            placeholder={
                                'Module 1: Introduction\n- Welcome lesson\n- Getting started\n\nModule 2: Core concepts\n- First concept\n- Practical example'
                            }
                            className={inputClass}
                        />
                        <p className="mt-2 text-xs text-muted-foreground">
                            Separate modules with a blank line. First line is
                            the module title; lines beginning with - are
                            lessons.
                        </p>
                    </div>
                </section>
            )}

            <div className="border-t border-border pt-6">
                <div className="mb-5 rounded-xl border border-primary/20 bg-primary/5 p-4">
                    <p className="text-sm font-semibold">
                        Admin approval required
                    </p>
                    <p className="mt-1 text-xs text-muted-foreground">
                        Your product will be submitted as Pending. It becomes
                        publicly available only after admin approval.
                    </p>
                </div>

                <button
                    type="submit"
                    disabled={
                        isSubmitting ||
                        loadingCategories ||
                        uploadingFile ||
                        uploadingPreview
                    }
                    className="w-full rounded-xl bg-primary px-6 py-4 font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    {isSubmitting
                        ? 'Submitting product...'
                        : product
                          ? 'Save product changes'
                          : 'Submit product for approval'}
                </button>
            </div>
        </form>
    );
}
