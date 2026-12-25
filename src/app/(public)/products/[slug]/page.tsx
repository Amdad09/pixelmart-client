import { Suspense } from 'react';
import ProductDetailsClient from './ProductDetailsClient';

interface ProductPageProps {
    params: Promise<{
        slug: string;
    }>;
}

async function ProductDetailsContent({ params }: ProductPageProps) {
    const { slug } = await params;

    return <ProductDetailsClient slug={slug} />;
}

export default function ProductDetailsPage({ params }: ProductPageProps) {
    return (
        <Suspense
            fallback={
                <div className="py-24 text-center text-muted-foreground">
                    Loading product...
                </div>
            }
        >
            <ProductDetailsContent params={params} />
        </Suspense>
    );
}
