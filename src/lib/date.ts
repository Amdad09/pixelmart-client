const DATE_LOCALE = 'en-GB';
const DATE_TIME_ZONE = 'Asia/Dhaka';

export function formatDate(
    value: string | Date | number | null | undefined,
): string {
    if (!value) return '—';

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return '—';

    return new Intl.DateTimeFormat(DATE_LOCALE, {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        timeZone: DATE_TIME_ZONE,
    }).format(date);
}

export function formatDateTime(
    value: string | Date | number | null | undefined,
): string {
    if (!value) return '—';

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return '—';

    return new Intl.DateTimeFormat(DATE_LOCALE, {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true,
        timeZone: DATE_TIME_ZONE,
    }).format(date);
}
