interface StatusBadgeProps {
    status: string;
    className?: string;
}

const statusStyles: Record<string, string> = {
    pending:
        'bg-amber-100 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
    approved:
        'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300',
    rejected: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300',
    active: 'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300',
    inactive: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300',
    blocked: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300',
    completed:
        'bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-300',
    cancelled: 'bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300',
};

export default function StatusBadge({
    status,
    className = '',
}: StatusBadgeProps) {
    const normalizedStatus = status.toLowerCase();
    const styles =
        statusStyles[normalizedStatus] ??
        'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300';

    return (
        <span
            className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium capitalize ${styles} ${className}`}
        >
            {status}
        </span>
    );
}
