import { z } from 'zod';

export const productSchema = z
    .object({
        title: z.string().trim().min(3, 'At least 3 characters').max(100),
        shortDescription: z
            .string()
            .trim()
            .min(10, 'At least 10 characters')
            .max(250),
        description: z
            .string()
            .trim()
            .min(20, 'At least 20 characters')
            .max(5000),
        price: z
            .number()
            .positive('Price must be greater than zero')
            .max(1000000),
        discountPrice: z.number().positive().max(1000000).optional(),
        categoryId: z.string().min(1, 'Select a category'),
        imageUrl: z.string().url('Upload a thumbnail'),
        imagePublicId: z.string().min(1, 'Thumbnail is required'),
        previewImages: z.array(z.string().url()).max(4),
        tags: z.array(z.string().min(1)).max(10),
        productType: z.enum([
            'course',
            'source-code',
            'template',
            'ebook',
            'digital-asset',
        ]),
        file: z
            .object({
                fileName: z.string().min(1),
                fileType: z.string().min(1),
                fileSize: z.number().positive(),
                storageKey: z.string().min(1),
            })
            .optional(),
        courseDetails: z
            .object({
                level: z.string().optional(),
                language: z.string().optional(),
                duration: z.string().optional(),
                learningOutcomes: z.array(z.string()),
                requirements: z.array(z.string()),
                modules: z.array(
                    z.object({
                        title: z.string().min(1),
                        lessons: z.array(
                            z.object({
                                title: z.string().min(1),
                                duration: z.string().optional(),
                                isPreview: z.boolean().optional(),
                            }),
                        ),
                    }),
                ),
            })
            .optional(),
    })
    .refine(
        (data) =>
            data.discountPrice === undefined || data.discountPrice < data.price,
        {
            message: 'Discount price must be lower than regular price',
            path: ['discountPrice'],
        },
    )
    .refine((data) => Boolean(data.file), {
        message: 'Upload your digital product file',
        path: ['file'],
    })
    .refine(
        (data) => data.productType !== 'course' || Boolean(data.courseDetails),
        {
            message: 'Course details are required',
            path: ['courseDetails'],
        },
    );

export type ProductFormValues = z.infer<typeof productSchema>;
