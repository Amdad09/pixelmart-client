interface CategoryOption {
    _id: string;
    name: string;
}

interface ProductFiltersProps {
    search: string;
    categoryId: string;
    categories: CategoryOption[];
    onSearchChange: (value: string) => void;
    onCategoryChange: (value: string) => void;
}

export default function ProductFilters({
    search,
    categoryId,
    categories,
    onSearchChange,
    onCategoryChange,
}: ProductFiltersProps) {
    return (
        <div className="flex flex-col gap-3 sm:flex-row">
            <input
                type="search"
                value={search}
                onChange={(event) => onSearchChange(event.target.value)}
                placeholder="Search products..."
                className="w-full rounded-lg border bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-primary"
            />

            <select
                value={categoryId}
                onChange={(event) => onCategoryChange(event.target.value)}
                className="rounded-lg border bg-background px-4 py-3 outline-none"
            >
                <option value="">All categories</option>
                {categories.map((category) => (
                    <option key={category._id} value={category._id}>
                        {category.name}
                    </option>
                ))}
            </select>
        </div>
    );
}
