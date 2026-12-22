import type { ReactNode } from 'react';

type FormFieldProps = {
    label: string;
    id: string;
    error?: string;
    hint?: string;
    children: ReactNode;
};

export default function FormField({
    label,
    id,
    error,
    hint,
    children,
}: FormFieldProps) {
    return (
        <div className="space-y-2">
            <label
                htmlFor={id}
                className="block text-sm font-medium text-foreground"
            >
                {label}
            </label>

            {children}

            {error ? (
                <p
                    id={`${id}-error`}
                    className="text-sm text-destructive"
                    role="alert"
                >
                    {error}
                </p>
            ) : hint ? (
                <p className="text-xs text-muted-foreground">{hint}</p>
            ) : null}
        </div>
    );
}

export const inputClass = (hasError: boolean) =>
    `w-full rounded-md border bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:ring-2 ${
        hasError
            ? 'border-destructive focus:border-destructive focus:ring-destructive/15'
            : 'border-input focus:border-primary focus:ring-primary/20'
    }`;
