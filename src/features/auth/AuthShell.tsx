import Link from 'next/link';
import type { ReactNode } from 'react';

type AuthShellProps = {
    title: string;
    description: string;
    children: ReactNode;
    footerText: string;
    footerLinkText: string;
    footerLink: string;
};

export default function AuthShell({
    title,
    description,
    children,
    footerText,
    footerLinkText,
    footerLink,
}: AuthShellProps) {
    return (
        <main className="grid min-h-screen bg-background lg:grid-cols-2">
            <section className="flex items-center justify-center px-5 py-12 sm:px-8">
                <div className="w-full max-w-md">
                    <Link href="/" className="mb-10 inline-block">
                        <span className="text-2xl font-bold tracking-tight">
                            Pixel<span className="text-primary">Mart</span>
                        </span>
                    </Link>

                    <div className="mb-8">
                        <h1 className="text-3xl font-bold tracking-tight">
                            {title}
                        </h1>
                        <p className="mt-2 text-sm text-muted-foreground">
                            {description}
                        </p>
                    </div>

                    {children}

                    <p className="mt-7 text-center text-sm text-muted-foreground">
                        {footerText}{' '}
                        <Link
                            href={footerLink}
                            className="font-semibold text-primary hover:underline"
                        >
                            {footerLinkText}
                        </Link>
                    </p>
                </div>
            </section>

            <aside className="relative hidden overflow-hidden bg-[#172016] p-12 text-white lg:flex lg:flex-col lg:justify-between">
                <div className="absolute -right-24 -top-24 h-96 w-96 rounded-full bg-lime-400/10 blur-3xl" />
                <div className="absolute -bottom-32 -left-24 h-96 w-96 rounded-full bg-lime-400/10 blur-3xl" />
                <Link href="/">
                    <p className="relative text-xl font-bold">
                        Pixel<span className="text-lime-400">Mart</span>
                    </p>
                </Link>

                <div className="relative max-w-lg">
                    <span className="mb-5 inline-block rounded-full border border-lime-400/30 px-4 py-1.5 text-xs font-medium text-lime-300">
                        YOUR DIGITAL MARKETPLACE
                    </span>

                    <h2 className="text-5xl font-bold leading-tight">
                        Create. Discover.
                        <span className="block text-lime-400">
                            Grow Together.
                        </span>
                    </h2>

                    <p className="mt-6 max-w-md leading-7 text-white/60">
                        Discover digital products, share your creativity and
                        build something valuable with PixelMart.
                    </p>
                </div>

                <p className="relative text-xs text-white/40">
                    © 2027 PixelMart. All rights reserved.
                    {/* © {new Date().getFullYear()} PixelMart. All rights reserved. */}
                </p>
            </aside>
        </main>
    );
}
