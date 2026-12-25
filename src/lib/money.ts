export function formatBDT(amount: number): string {
    return `৳${new Intl.NumberFormat('en-BD', {
        maximumFractionDigits: 0,
    }).format(amount)}`;
}
