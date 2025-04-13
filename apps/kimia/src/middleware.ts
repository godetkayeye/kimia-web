import {NextRequest, NextResponse} from "next/server";
import {withAuth} from "next-auth/middleware";
import createMiddleware from "next-intl/middleware";
import {routing} from "./i18n/routing";
import {routes, protectedRoutes, selfRoutes} from "@/config/routes";
import {getToken} from "next-auth/jwt";
import {jwtDecode} from "jwt-decode";
import {organizationCookiesKey} from "@/config/constants";
import type {Project} from "@/types";

// Constants
const PUBLIC_PAGES = [
    routes.auth.login,
    routes.auth.register,
    routes.auth.otp,
    routes.auth.forgotPassword,
    '/access-denied',
    "/not-found",
    "/maintenance",
    "/coming-soon",
    "/welcome",
    "",
];

const BYPASS_ROUTES = [
    '/api',
    '/_next',
    '/static',
];

// Helper function to build URL with locale
function buildUrl(req: NextRequest, path: string, forceLocale?: string): string {
    const locale = forceLocale || req.nextUrl.pathname.split('/')[1] || routing.defaultLocale;
    return `${process.env.NEXT_PUBLIC_APP_URL}/${locale}${path}`;
}

// Helper function to check if locale exists
function isValidLocale(locale): boolean {
    return routing.locales.includes(locale);
}

// Helper function to get path without locale
function getPathWithoutLocale(pathname: string): { path: string; locale: string | null } {
    const segments = pathname.split('/');
    const potentialLocale = segments[1];
    
    if (isValidLocale(potentialLocale)) {
        return {
            locale: potentialLocale,
            path: '/' + segments.slice(2).join('/')
        };
    }
    
    return {
        locale: null,
        path: pathname
    };
}

// Middleware configurations
const intlMiddleware = createMiddleware({
    ...routing,
});

const authMiddleware = withAuth(
    function onSuccess(req) {
        return intlMiddleware(req);
    },
    {
        callbacks: {
            authorized: ({token}) => token !== null,
        },
        pages: {
            signIn: routes.auth.login,
        },
    }
);

// Helper functions
function isPublicPath(pathname: string): boolean {
    // Remove locale from pathname if present
    const pathWithoutLocale = pathname.replace(new RegExp(`^/(${routing.locales.join('|')})`), '');

    return PUBLIC_PAGES.some(page =>
        pathWithoutLocale === page || pathWithoutLocale === `${page}/`
    );
}

function shouldBypassAuth(pathname: string): boolean {
    return BYPASS_ROUTES.some(route => pathname.startsWith(route));
}

function matchRoute(pathname: string, routes: Array<any>) {
    // Remove locale from pathname if present
    const pathWithoutLocale = pathname.replace(new RegExp(`^/(${routing.locales.join('|')})`), '');

    return routes.find((route) => {
        if (!route || typeof route.path !== 'string') {
            return false;
        }

        try {
            // Convert route path to regex pattern
            const pattern = route.path
                .replace(/:[^/]+\*/g, '.*') // Replace :param* with .*
                .replace(/:[^/]+/g, '[^/]+'); // Replace :param with [^/]+
            return new RegExp(`^${pattern}$`).test(pathWithoutLocale);
        } catch (error) {
            console.error('Error matching route:', error);
            return false;
        }
    });
}

async function refreshToken(token: string) {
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

        if (!response.ok) return null;
        return await response.json();
    } catch (error) {
        return null;
    }
}

// Main middleware
export default async function middleware(req: NextRequest) {
    const { pathname, search } = req.nextUrl;
    
    // Handle locale validation and redirection
    const { locale, path } = getPathWithoutLocale(pathname);
    
    // If no locale in URL or invalid locale, redirect to default locale
    if (!locale || !isValidLocale(locale)) {
        const defaultLocalePath = buildUrl(req, `${path}${search}`, routing.defaultLocale);
        return NextResponse.redirect(new URL(defaultLocalePath));
    }

    // Skip middleware for specific routes
    if (shouldBypassAuth(pathname)) {
        return NextResponse.next();
    }

    // Handle public pages
    if (isPublicPath(pathname)) {
        return intlMiddleware(req);
    }

    // Get authentication token
    const token = await getToken({req, secret: process.env.NEXTAUTH_SECRET});

    // Handle token refresh
    if (token?.accessToken) {
        const decodedToken = jwtDecode(token.accessToken as string);
        const tokenExpiration = decodedToken.exp * 1000;

        if (Date.now() >= tokenExpiration - 60 * 1000) {
            const newToken = await refreshToken(token.refreshToken as string);
            if (!newToken) {
                return NextResponse.redirect(buildUrl(req, routes.auth.login));
            }
        }
    }

    // Get project data
    const projectCookie = req.cookies.get(organizationCookiesKey);
    const projectToken = projectCookie?.value ? JSON.parse(projectCookie.value) as Project : undefined;

    // Authentication state
    const isSignedIn = !!token;
    const isProjectSignedIn = !!projectToken?.token;
    const userRoles = token?.role ? [token.role] : [];

    // Handle self routes
    const matchedSelfRoute = matchRoute(pathname, selfRoutes);
    if (matchedSelfRoute) {
        if (!isSignedIn) {
            return NextResponse.redirect(buildUrl(req, routes.auth.login));
        }
        return NextResponse.next();
    }

    // Handle protected routes
    const matchedProtectedRoute: any = matchRoute(pathname, protectedRoutes);
    if (matchedProtectedRoute) {
        if (!isSignedIn) {
            return NextResponse.redirect(buildUrl(req, routes.auth.login));
        }

        if (!isProjectSignedIn && !pathname.startsWith('/app/self')) {
            return NextResponse.redirect(buildUrl(req, routes.self.index));
        }

        const allowedRoles = matchedProtectedRoute.permissions || [];
        if (allowedRoles.length > 0) {
            const hasPermission = userRoles.some(role => allowedRoles.includes(role));
            if (!hasPermission) {
                return NextResponse.redirect(buildUrl(req, '/access-denied'));
            }
        }
    }

    // Default to auth middleware
    return (authMiddleware as any)(req);
}

export const config = {
    matcher: ["/((?!api|_next|.*\\..*).*)"],
};