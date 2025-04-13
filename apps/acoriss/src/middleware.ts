import {NextRequest, NextResponse} from 'next/server';
import {getToken} from 'next-auth/jwt';
import {protectedRoutes, selfRoutes} from '@/config/routes';
import {cookies} from "next/headers";
import {organizationCookiesKey} from "@/config/constants.ts";
import {Project} from "@/types";
import { jwtDecode } from "jwt-decode";

async function refreshAccessToken(token: string) {
    try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/token/refresh`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                refresh_token: token
            }),
        });

        const refreshedTokens = await response.json();

        if (!response.ok) {
            throw refreshedTokens;
        }

        return {
            token,
            accessToken: refreshedTokens.token,
            refreshToken: refreshedTokens.refresh_token,
        };
    } catch (error) {
        return null;
    }
}

export async function middleware(req: NextRequest) {
    const {pathname} = req.nextUrl;
    const token = await getToken({req, secret: process.env.NEXTAUTH_SECRET});

    if (token?.accessToken) {
        const decodedToken = jwtDecode(token.accessToken as string);
        const tokenExpiration = decodedToken.exp * 1000;

        if (Date.now() >= tokenExpiration - 60 * 1000) { // Refresh 1 minute before expiration
            const newToken = await refreshAccessToken(token.refreshToken as string);
            if (!newToken) {
                return NextResponse.redirect(new URL('/sign-in', req.url));
            }
        }
    }
    const p = cookies().get(organizationCookiesKey)
    const projectToken = p?.value ? JSON.parse(p.value) as Project : undefined

    const isSignedIn = !!token;
    const isProjectSignedIn = !!projectToken?.token;

    const authorizations = token?.role ? [token.role] : [];

    if (['/sign-in', '/access-denied'].includes(pathname)) {
        return NextResponse.next();
    }

    const matchedSelfRoute = selfRoutes.find((route) =>
        new RegExp(`^${route.path.replace(':path\\*', '.*')}$`).test(pathname)
    );

    if (matchedSelfRoute) {
        if (!isSignedIn) {
            return NextResponse.redirect(new URL('/sign-in', req.url));
        }
        return NextResponse.next();
    }

    const matchedProtectedRoute = protectedRoutes.find((route) =>
        new RegExp(`^${route.path.replace(':path\\*', '.*')}$`).test(pathname)
    );

    if (matchedProtectedRoute) {
        if (!isSignedIn) {
            return NextResponse.redirect(new URL('/sign-in', req.url));
        }

        /*if (!isProjectSignedIn) {
            return NextResponse.redirect(new URL('/app/self', req.url));
        }*/

        const allowedRoles = matchedProtectedRoute.permissions || [];
        if (allowedRoles.length > 0) {
            const hasPermission = authorizations.some((role: any) =>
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
