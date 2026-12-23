const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

type RequestOptions = Omit<RequestInit, 'body'> & {
    body?: unknown;
};

export async function apiRequest<T>(
    endpoint: string,
    options: RequestOptions = {},
): Promise<T> {
    const { body, headers, ...rest } = options;

    const isFormData =
        typeof FormData !== 'undefined' && body instanceof FormData;

    const requestHeaders = new Headers(headers);

    // FormData-এর Content-Type browser নিজে boundary-সহ তৈরি করবে।
    if (body !== undefined && body !== null && !isFormData) {
        if (!requestHeaders.has('Content-Type')) {
            requestHeaders.set('Content-Type', 'application/json');
        }
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...rest,
        credentials: 'include',
        headers: requestHeaders,
        body:
            body === undefined || body === null
                ? undefined
                : isFormData
                  ? (body as FormData)
                  : JSON.stringify(body),
    });

    // 204 No Content অথবা empty response handle করা।
    if (response.status === 204) {
        if (!response.ok) {
            throw new Error('Request failed');
        }

        return undefined as T;
    }

    const responseText = await response.text();

    let result: unknown = null;

    if (responseText) {
        try {
            result = JSON.parse(responseText);
        } catch {
            if (!response.ok) {
                throw new Error(responseText || 'Something went wrong');
            }

            throw new Error('Invalid server response');
        }
    }

    if (!response.ok) {
        const message =
            typeof result === 'object' &&
            result !== null &&
            'message' in result &&
            typeof result.message === 'string'
                ? result.message
                : 'Something went wrong';

        throw new Error(message);
    }

    return result as T;
}

export async function apiGet<T>(endpoint: string): Promise<T> {
    return apiRequest<T>(endpoint, {
        method: 'GET',
    });
}

export async function apiPost<T>(endpoint: string, body?: unknown): Promise<T> {
    return apiRequest<T>(endpoint, {
        method: 'POST',
        body,
    });
}

export async function apiPatch<T>(
    endpoint: string,
    body?: unknown,
): Promise<T> {
    return apiRequest<T>(endpoint, {
        method: 'PATCH',
        body,
    });
}

export async function apiDelete<T>(endpoint: string): Promise<T> {
    return apiRequest<T>(endpoint, {
        method: 'DELETE',
    });
}

export async function apiUpload<T>(
    endpoint: string,
    file: File,
    fieldName = 'image',
): Promise<T> {
    const formData = new FormData();
    formData.append(fieldName, file);

    return apiRequest<T>(endpoint, {
        method: 'POST',
        body: formData,
    });
}
