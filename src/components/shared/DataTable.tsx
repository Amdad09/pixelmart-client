import type { ReactNode } from 'react';

export interface DataTableColumn<T> {
    key: string;
    header: string;
    render: (row: T) => ReactNode;
    className?: string;
}

interface DataTableProps<T> {
    columns: DataTableColumn<T>[];
    data: T[];
    getRowKey: (row: T) => string;
    emptyMessage?: string;
}

export default function DataTable<T>({
    columns,
    data,
    getRowKey,
    emptyMessage = 'No data found.',
}: DataTableProps<T>) {
    return (
        <div className="w-full overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-left text-sm">
                <thead className="bg-muted/50">
                    <tr>
                        {columns.map((column) => (
                            <th
                                key={column.key}
                                className={`px-4 py-3 font-semibold text-foreground ${column.className ?? ''}`}
                            >
                                {column.header}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody className="divide-y divide-border">
                    {data.length > 0 ? (
                        data.map((row) => (
                            <tr
                                key={getRowKey(row)}
                                className="transition-colors hover:bg-muted/30"
                            >
                                {columns.map((column) => (
                                    <td
                                        key={column.key}
                                        className={`px-4 py-3 text-muted-foreground ${column.className ?? ''}`}
                                    >
                                        {column.render(row)}
                                    </td>
                                ))}
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td
                                colSpan={columns.length}
                                className="px-4 py-10 text-center text-muted-foreground"
                            >
                                {emptyMessage}
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
