import { NextResponse } from 'next/server';

const PUBLIC_PATHS = ['/login', '/forgot-password', '/reset-password'];

export function proxy(request) {
    const { pathname } = request.nextUrl;
    const hasToken = request.cookies.has('admin_token');
    const isPublicPath = PUBLIC_PATHS.some((path) => pathname.startsWith(path));

    if (!hasToken && !isPublicPath) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    if (hasToken && isPublicPath) {
        return NextResponse.redirect(new URL('/dashboard', request.url));
    }

    const response = NextResponse.next();

    if (isPublicPath) {
        response.headers.set('Cache-Control', 'no-store');
    }

    return response;
}

export const config = {
    matcher: ['/((?!_next|api|.*\\..*).*)'],
};