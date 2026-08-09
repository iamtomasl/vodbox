import { cookies } from 'next/headers';

const TOKEN_COOKIE = 'admin_token';
const LOCALE_COOKIE = 'NEXT_LOCALE';

const COOKIE_MAX_AGE = 60 * 60 * 24 * 400;

export async function setAdminSession({ token, locale }) {
    const cookieStore = await cookies();

    cookieStore.set(TOKEN_COOKIE, token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'lax',
        path: '/',
        maxAge: COOKIE_MAX_AGE,
    });

    if (locale) {
        cookieStore.set(LOCALE_COOKIE, locale, {
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            maxAge: COOKIE_MAX_AGE,
        });
    }
}

export async function clearAdminSession() {
    const cookieStore = await cookies();
    cookieStore.delete(TOKEN_COOKIE);
}

export async function getAdminToken() {
    const cookieStore = await cookies();
    return cookieStore.get(TOKEN_COOKIE)?.value ?? null;
}
