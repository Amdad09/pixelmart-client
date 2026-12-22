import Link from 'next/link';
import { ShieldAlert } from 'lucide-react';

export default function UnauthorizedPage() {
    return (
        <main className="flex min-h-screen items-center justify-center px-5">
            <div className="max-w-md text-center">
                <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-destructive/10 text-destructive">
                    <ShieldAlert size={32} />
                </div>

                <h1 className="text-3xl font-bold tracking-tight">
                    Access Denied
                </h1>

                <p className="mt-3 text-muted-foreground">
                    You don&apos;t have permission to access this page. Please
                    contact the administrator if you believe this is a mistake.
                </p>

                <Link
                    href="/"
                    className="mt-7 inline-flex rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
                >
                    Back to Home
                </Link>
            </div>
        </main>
    );
}
