import { NextRequest, NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';
import { protectedRoutes } from '@/config/routes';

export async function middleware(req: NextRequest) {
    const { pathname } = req.nextUrl;

    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    const isSignedIn = !!token;

    const authorizations = token?.role ? [token.role] : [];

    if (['/', '/access-denied'].includes(pathname)) {
        return NextResponse.next();
    }

    const matchedProtectedRoute = protectedRoutes.find((route) =>
        new RegExp(`^${route.path.replace(':path\\*', '.*')}$`).test(pathname)
    );

    if (matchedProtectedRoute) {
        if (!isSignedIn) {
            return NextResponse.redirect(new URL('/', req.url));
        }

        const allowedRoles = matchedProtectedRoute.permissions || [];
        if (allowedRoles.length > 0) {
            const hasPermission = authorizations.some((role) =>
                allowedRoles.includes(role)
            );

            if (!hasPermission) {
                return NextResponse.redirect(new URL('/access-denied', req.url));
            }
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/app/:path*'],
};