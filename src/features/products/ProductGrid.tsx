import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/types/product';

interface ProductGridProps {
    products: Product[];
    loading: boolean;
}

export default function ProductGrid({ products, loading }: ProductGridProps) {
    if (loading) {
        return (
            <p className="py-12 text-center text-muted-foreground">
                Loading products...
            </p>
        );
    }

    if (!products.length) {
        return (
            <p className="py-12 text-center text-muted-foreground">
                No products found.
            </p>
        );
    }

    return (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {products.map((product) => (
                <Link
                    key={product._id}
                    href={`/products/${product.slug}`}
                    className="group overflow-hidden rounded-xl border bg-card transition hover:-translate-y-1 hover:shadow-lg"
                >
                    <div className="relative aspect-4/3 overflow-hidden bg-muted">
                        <Image
                            src={product.imageUrl}
                            alt={product.title}
                            fill
                            unoptimized
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                            className="object-cover transition duration-300 group-hover:scale-105"
                        />
                    </div>

                    <div className="space-y-2 p-4">
                        <h3 className="line-clamp-2 font-semibold">
                            {product.title}
                        </h3>
                        <p className="text-lg font-bold text-primary">
                            ${product.price.toFixed(2)}
                        </p>
                    </div>
                </Link>
            ))}
        </div>
    );
}
