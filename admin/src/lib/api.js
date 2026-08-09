const BACKEND_URL = process.env.BACKEND_API_URL ?? "http://localhost:8000";

export class ApiError extends Error {
    constructor(status, errors, message) {
        super(message ?? 'Request failed');
        this.status = status;
        this.errors = errors ?? {};
    }
}

export async function apiFetch(path, { method = 'GET', body, token, cache = 'no-store' } = {}) {
    const headers = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${BACKEND_URL}${path}`, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
        cache,
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
        throw new ApiError(response.status, data?.errors, data?.message);
    }

    return data;
}