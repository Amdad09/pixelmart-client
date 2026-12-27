'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { ImagePlus, Loader2, Trash2, Upload } from 'lucide-react';
import { toast } from 'sonner';

import { uploadsService, type UploadedImage } from '@/services/uploads.service';

type UploadType = 'category' | 'product' | 'profile' | 'storeLogo';

interface ImageUploadProps {
    value: UploadedImage | null;
    onChange: (image: UploadedImage | null) => void;
    uploadType: UploadType;
    disabled?: boolean;
}

const uploadLabels: Record<UploadType, string> = {
    category: 'Category Image',
    product: 'Product Image',
    profile: 'Profile Photo',
    storeLogo: 'Store Logo',
};

export default function ImageUpload({
    value,
    onChange,
    uploadType,
    disabled = false,
}: ImageUploadProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [isUploading, setIsUploading] = useState(false);

    const handleUpload = async (file?: File) => {
        if (!file) return;

        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
            toast.error('Only JPEG, PNG and WebP images are allowed');
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error('Image size must be less than 5 MB');
            return;
        }

        setIsUploading(true);

        try {
            let uploadedImage: UploadedImage;

            switch (uploadType) {
                case 'category':
                    uploadedImage =
                        await uploadsService.uploadCategoryImage(file);
                    break;

                case 'product':
                    uploadedImage =
                        await uploadsService.uploadProductImage(file);
                    break;

                case 'profile':
                    uploadedImage =
                        await uploadsService.uploadProfileImage(file);
                    break;

                case 'storeLogo':
                    uploadedImage = await uploadsService.uploadStoreLogo(file);
                    break;
            }

            onChange(uploadedImage);
            toast.success(`${uploadLabels[uploadType]} uploaded successfully`);
        } catch (error) {
            toast.error(
                error instanceof Error ? error.message : 'Image upload failed',
            );
        } finally {
            setIsUploading(false);

            if (inputRef.current) {
                inputRef.current.value = '';
            }
        }
    };

    const handleRemove = () => {
        onChange(null);
        toast.success('Image removed');
    };

    return (
        <div className="space-y-3">
            <input
                ref={inputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                disabled={disabled || isUploading}
                onChange={(event) => handleUpload(event.target.files?.[0])}
            />

            {value?.url ? (
                <div className="relative w-fit">
                    <div className="relative size-32 overflow-hidden rounded-2xl border bg-muted">
                        <Image
                            src={value.url}
                            alt={uploadLabels[uploadType]}
                            fill
                            unoptimized
                            className="object-cover"
                            sizes="128px"
                        />
                    </div>

                    {!disabled && (
                        <button
                            type="button"
                            onClick={handleRemove}
                            disabled={isUploading}
                            className="absolute -right-2 -top-2 flex size-8 items-center justify-center rounded-full border bg-background text-destructive shadow-sm transition hover:bg-destructive hover:text-white disabled:opacity-50"
                            aria-label="Remove image"
                        >
                            <Trash2 className="size-4" />
                        </button>
                    )}
                </div>
            ) : (
                <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    disabled={disabled || isUploading}
                    className="flex size-32 flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-muted-foreground/30 bg-muted/30 text-muted-foreground transition hover:border-primary hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
                >
                    <ImagePlus className="size-7" />
                    <span className="text-xs font-medium">Add Image</span>
                </button>
            )}

            {!disabled && (
                <div className="space-y-2">
                    <button
                        type="button"
                        onClick={() => inputRef.current?.click()}
                        disabled={isUploading}
                        className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition hover:bg-muted disabled:opacity-50"
                    >
                        {isUploading ? (
                            <Loader2 className="size-4 animate-spin" />
                        ) : (
                            <Upload className="size-4" />
                        )}

                        {isUploading
                            ? 'Uploading...'
                            : value
                              ? 'Change Image'
                              : 'Upload Image'}
                    </button>

                    <p className="text-xs text-muted-foreground">
                        JPEG, PNG or WebP. Maximum size 5 MB.
                    </p>
                </div>
            )}
        </div>
    );
}
