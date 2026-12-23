import { z } from 'zod';

export const productSchema = z.object({
    title: z
        .string()
        .trim()
        .min(3, 'Title must be at least 3 characters')
        .max(100, 'Title cannot exceed 100 characters'),

    description: z
        .string()
        .trim()
        .min(20, 'Description must be at least 20 characters')
        .max(5000, 'Description is too long'),

    price: z
        .number()
        .positive('Price must be greater than zero')
        .max(1000000, 'Price is too high'),

    categoryId: z.string().min(1, 'Please select a category'),

    imageUrl: z.string().url('Please upload a product image'),

    imagePublicId: z.string().min(1, 'Product image is required'),
});

export type ProductFormValues = z.infer<typeof productSchema>;
