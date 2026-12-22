
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

type RequestOptions = Omit<RequestInit, 'body'> & {
    body?: unknown;
};

export async function apiRequest<T>(
    endpoint: string,
    options: RequestOptions = {},
): Promise<T> {
    const { body, headers, ...rest } = options;

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...rest,
        credentials: 'include',
        headers: {
            ...(body ? { 'Content-Type': 'application/json' } : {}),
            ...headers,
        },
        body: body ? JSON.stringify(body) : undefined,
    });

    const result = await response.json();

    if (!response.ok) {
        throw new Error(result.message || 'Something went wrong');
    }

    return result as T;
}

export async function apiGet<T>(endpoint: string): Promise<T> {
    return apiRequest<T>(endpoint, { method: 'GET' });
}

export async function apiPost<T>(endpoint: string, body?: unknown): Promise<T> {
    return apiRequest<T>(endpoint, { method: 'POST', body });
}

export async function apiPatch<T>(
    endpoint: string,
    body?: unknown,
): Promise<T> {
    return apiRequest<T>(endpoint, { method: 'PATCH', body });
}

export async function apiDelete<T>(endpoint: string): Promise<T> {
    return apiRequest<T>(endpoint, { method: 'DELETE' });
}
