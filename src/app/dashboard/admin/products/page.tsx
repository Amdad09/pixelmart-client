import AdminProductsTable from '@/features/admin/AdminProductsTable';

export default function AdminProductsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold tracking-tight">
                    Product Moderation
                </h1>
                <p className="mt-1 text-sm text-muted-foreground">
                    Review submitted products and manage marketplace listings.
                </p>
            </div>

            <AdminProductsTable />
        </div>
    );
}
