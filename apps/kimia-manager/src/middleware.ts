import { NextRequest } from "next/server";
import { withAuth } from "next-auth/middleware";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

// Pages accessibles sans authentification
const publicPages = [
  "/",
  "/login",
  "/access-denied",
];

// Middleware d'internationalisation
const intlMiddleware = createMiddleware({
  ...routing,
});

// Middleware d'authentification avec redirection vers la page de login
const authMiddleware = withAuth(
    function onSuccess(req) {
      return intlMiddleware(req);
    },
    {
      callbacks: {
        authorized: ({ token }) => token !== null,
      },
      pages: {
        signIn: "/login", // Chemin relatif sans locale
      },
    }
);

export default function middleware(req: NextRequest) {
  /*// Extraction de la locale depuis l'URL
  const locale = req.nextUrl.pathname.split('/')[1];
  const isValidLocale = routing.locales.includes(locale);*/

  // Construction d'une regex pour identifier les pages publiques
  const publicPathnameRegex = RegExp(
      `^(/(${routing.locales.join("|")}))?(${publicPages
          .flatMap((p) => (p === "/" ? ["", "/"] : p))
          .join("|")})/?$`,
      "i"
  );
  const isPublicPage = publicPathnameRegex.test(req.nextUrl.pathname);

  if (isPublicPage) {
    // Pour les pages publiques, appliquer uniquement l'internationalisation
    return intlMiddleware(req);
  } else {
    // Pour les pages protégées, appliquer l'authentification
    // qui appliquera ensuite l'internationalisation en cas de succès
    return (authMiddleware as any)(req);
  }
}

// Configuration du matcher pour exclure les fichiers statiques et les API
export const config = {
  matcher: ["/((?!api|_next|static|images|assets|favicon\\.ico|.*\\..*).*)", "/"],
};