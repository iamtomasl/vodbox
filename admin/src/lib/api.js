import { cookies } from 'next/headers';
import { SUPPORTED_LOCALES, DEFAULT_LOCALE } from '@/i18n/request';

const BACKEND_URL = process.env.BACKEND_API_URL ?? "http://localhost:8000";

export class ApiError extends Error {
    constructor(status, errors, message) {
        super(message ?? 'Request failed');
        this.status = status;
        this.errors = errors ?? {};
    }
}

async function resolveLocale() {
    const cookieStore = await cookies();
    const cookieLocale = cookieStore.get('NEXT_LOCALE')?.value;
    return SUPPORTED_LOCALES.includes(cookieLocale) ? cookieLocale : DEFAULT_LOCALE;
}

export async function apiFetch(path, { method = 'GET', body, token, cache = 'no-store' } = {}) {
    const locale = await resolveLocale();

    const headers = {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'Accept-Language': locale,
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