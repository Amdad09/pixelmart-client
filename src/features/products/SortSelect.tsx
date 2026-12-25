interface SortSelectProps {
    value: 'latest' | 'price-low' | 'price-high';
    onChange: (value: 'latest' | 'price-low' | 'price-high') => void;
}

export default function SortSelect({ value, onChange }: SortSelectProps) {
    return (
        <select
            value={value}
            onChange={(event) =>
                onChange(event.target.value as SortSelectProps['value'])
            }
            className="rounded-lg border bg-background px-4 py-2.5 outline-none"
        >
            <option value="latest">Latest</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
        </select>
    );
}
