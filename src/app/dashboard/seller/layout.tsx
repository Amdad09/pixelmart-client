import Link from 'next/link';
import type { ReactNode } from 'react';

const navigation = [
    { label: 'Overview', href: '/dashboard/seller' },
    { label: 'My Products', href: '/dashboard/seller/products' },
    { label: 'Add Product', href: '/dashboard/seller/products/add' },
    { label: 'Orders & Earnings', href: '/dashboard/seller/orders' },
    { label: 'My Profile', href: '/dashboard/seller/profile' },
];

export default function SellerLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen bg-background">
            <div className="border-b border-border">
                <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-6 px-4 py-4">
                    <h1 className="text-lg font-bold text-foreground">
                        Seller Dashboard
                    </h1>

                    <nav className="flex flex-wrap gap-5">
                        {navigation.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>
                </div>
            </div>

            <main className="mx-auto max-w-7xl px-4 py-8">{children}</main>
        </div>
    );
}
