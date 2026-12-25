/* eslint-disable react-hooks/set-state-in-effect */
'use client';

import { useRef, useState, useEffect } from 'react';
import { toast } from 'sonner';
import { uploadService, type UploadedImage } from '@/services/uploads.service';

interface ImageUploadProps {
    value: UploadedImage | null;
    onChange: (image: UploadedImage | null) => void;
    uploadType: 'category' | 'product';
    disabled?: boolean;
}

export default function ImageUpload({
    value,
    onChange,
    uploadType,
}: ImageUploadProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState('');
    const [isUploading, setIsUploading] = useState(false);

    useEffect(() => {
        if (!value) {
            setPreview('');
        }
    }, [value]);

    const handleUpload = async (file?: File) => {
        if (!file) return;

        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
            toast.error('Only JPG, PNG and WebP images are allowed');
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            toast.error('Image must be smaller than 5 MB');
            return;
        }

        const localPreview = URL.createObjectURL(file);
        setPreview(localPreview);
        setIsUploading(true);

        try {
            const uploaded =
                uploadType === 'category'
                    ? await uploadService.uploadCategoryImage(file)
                    : await uploadService.uploadProductImage(file);
            onChange(uploaded);
            toast.success('Image uploaded successfully');
        } catch (error) {
            URL.revokeObjectURL(localPreview);
            setPreview('');
            toast.error(
                error instanceof Error ? error.message : 'Upload failed',
            );
        } finally {
            setIsUploading(false);
        }
    };

    const handleRemove = () => {
        onChange(null);
        setPreview('');

        if (inputRef.current) {
            inputRef.current.value = '';
        }
    };

    return (
        <div className="space-y-3">
            <input
                ref={inputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                hidden
                onChange={(e) => handleUpload(e.target.files?.[0])}
            />

            {value ? (
                <div className="relative w-fit">
                    <img
                        src={value.url}
                        alt="Uploaded image"
                        className="h-32 w-32 rounded-xl border object-cover"
                    />

                    <button
                        type="button"
                        onClick={handleRemove}
                        className="absolute -right-2 -top-2 rounded-full bg-destructive px-2 py-1 text-xs text-white"
                    >
                        Remove
                    </button>
                </div>
            ) : preview ? (
                <div className="relative w-fit">
                    <img
                        src={preview}
                        alt="Image preview"
                        className="h-32 w-32 rounded-xl border object-cover"
                    />
                    {isUploading && (
                        <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-black/50 text-sm text-white">
                            Uploading...
                        </div>
                    )}
                </div>
            ) : (
                <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    disabled={isUploading}
                    className="flex h-32 w-full flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed text-sm text-muted-foreground hover:border-primary"
                >
                    <span className="text-2xl">＋</span>
                    <span>Click to upload image</span>
                    <span className="text-xs">JPG, PNG or WebP · Max 5 MB</span>
                </button>
            )}
        </div>
    );
}
