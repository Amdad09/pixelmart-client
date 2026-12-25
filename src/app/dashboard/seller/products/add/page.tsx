import ProductForm from '@/features/products/ProductForm';

export default function AddProductPage() {
    return (
        <section className="mx-auto max-w-3xl space-y-6">
            <div>
                <h1 className="text-2xl font-bold">Add New Product</h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    Add your digital product to PixelMart.
                </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-6">
                <ProductForm />
            </div>
        </section>
    );
}
