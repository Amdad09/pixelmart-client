'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

import { loginSchema, type LoginFormValues } from './auth.schema';

import { authClient } from '@/lib/auth-client';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Field, FieldLabel, FieldError } from '@/components/ui/field';
import GoogleSignInButton from './GoogleSignInButton';

export default function LoginForm() {
    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);
    const [serverError, setServerError] = useState('');

    const form = useForm<LoginFormValues>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: '',
            password: '',
        },
        mode: 'onTouched',
        reValidateMode: 'onChange',
    });

    const onSubmit = async (values: LoginFormValues) => {
        setServerError('');

        try {
            const { error } = await authClient.signIn.email({
                email: values.email,
                password: values.password,
            });

            if (error) {
                setServerError(error.message || 'Invalid email or password.');
                return;
            }

            const params = new URLSearchParams(window.location.search);
            const requestedPath = params.get('callbackUrl');

            const redirectTo =
                requestedPath?.startsWith('/') &&
                !requestedPath.startsWith('//') &&
                !requestedPath.includes('\\')
                    ? requestedPath
                    : '/';

            toast.success('Welcome back!');
            router.replace(redirectTo);
            router.refresh();
        } catch {
            toast.error('Something went wrong. Please try again.');
        }
    };

    const isSubmitting = form.formState.isSubmitting;

    return (
        <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="space-y-5"
            noValidate
        >
            <div className="space-y-4">
                <GoogleSignInButton />

                <div className="relative flex items-center">
                    <div className="flex-1 border-t border-border" />
                    <span className="px-4 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                        Or continue with email
                    </span>
                    <div className="flex-1 border-t border-border" />
                </div>
            </div>

            <Field data-invalid={!!form.formState.errors.email}>
                <FieldLabel htmlFor="login-email">Email address</FieldLabel>
                <Input
                    id="login-email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    aria-invalid={!!form.formState.errors.email}
                    disabled={isSubmitting}
                    {...form.register('email')}
                />
                <FieldError errors={[form.formState.errors.email]} />
            </Field>

            <Field data-invalid={!!form.formState.errors.password}>
                <div className="flex items-center justify-between">
                    <FieldLabel htmlFor="login-password">Password</FieldLabel>
                </div>

                <div className="relative">
                    <Input
                        id="login-password"
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Enter your password"
                        autoComplete="current-password"
                        aria-invalid={!!form.formState.errors.password}
                        disabled={isSubmitting}
                        className="pr-11"
                        {...form.register('password')}
                    />

                    <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                        aria-label={
                            showPassword ? 'Hide password' : 'Show password'
                        }
                    >
                        {showPassword ? (
                            <EyeOff className="size-4" />
                        ) : (
                            <Eye className="size-4" />
                        )}
                    </button>
                </div>

                <FieldError errors={[form.formState.errors.password]} />
            </Field>

            {serverError && (
                <p
                    role="alert"
                    className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive"
                >
                    {serverError}
                </p>
            )}

            <Button type="submit" className="w-full" disabled={isSubmitting}>
                {isSubmitting && (
                    <Loader2 className="mr-2 size-4 animate-spin" />
                )}
                {isSubmitting ? 'Signing in...' : 'Sign in'}
            </Button>
        </form>
    );
}
