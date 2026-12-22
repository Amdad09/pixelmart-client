import { NextRequest, NextResponse } from 'next/server';

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;

    const sessionCookie =
        request.cookies.get('better-auth.session_token') ??
        request.cookies.get('__Secure-better-auth.session_token');

    const isProtectedRoute =
        pathname.startsWith('/dashboard') ||
        pathname === '/cart' ||
        pathname === '/checkout' ||
        pathname === '/profile' ||
        pathname === '/wishlist' ||
        pathname === '/compare';

    if (isProtectedRoute && !sessionCookie) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/dashboard/:path*',
        '/cart',
        '/checkout',
        '/profile',
        '/wishlist',
        '/compare',
    ],
};
