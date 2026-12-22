import { z } from 'zod';

export const registerSchema = z
    .object({
        name: z
            .string()
            .trim()
            .min(1, 'Full name is required.')
            .min(2, 'Name must be at least 2 characters.'),

        email: z
            .string()
            .trim()
            .min(1, 'Email address is required.')
            .email('Please enter a valid email address.'),

        password: z
            .string()
            .min(1, 'Password is required.')
            .min(6, 'Password must be at least 6 characters.')
            .regex(/[A-Z]/, 'Include at least one uppercase letter.')
            .regex(/[a-z]/, 'Include at least one lowercase letter.'),

        confirmPassword: z.string().min(1, 'Please confirm your password.'),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: 'Passwords do not match.',
        path: ['confirmPassword'],
    });

export const loginSchema = z.object({
    email: z
        .string()
        .trim()
        .min(1, 'Email address is required.')
        .email('Please enter a valid email address.'),

    password: z.string().min(1, 'Password is required.'),
});

export type RegisterFormValues = z.infer<typeof registerSchema>;
export type LoginFormValues = z.infer<typeof loginSchema>;
