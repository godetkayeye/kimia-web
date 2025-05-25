import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/auth-options";
import { protectedRoutes } from "@core/config/routes";

export async function POST(req: NextRequest) {
    try {
        const { pathname } = await req.json();
        
        // Récupérer la session
        const session = await getServerSession(authOptions);
        const token = session?.user;
        
        // Vérifier si l'utilisateur est connecté
        const isSignedIn = !!token;
        if (!isSignedIn) {
            return NextResponse.json({ hasPermission: false, reason: "not_signed_in" });
        }
        
        // Récupérer les rôles de l'utilisateur
        const userRoles = token?.role ? [token.role] : [];
        
        // Trouver la route protégée correspondante
        const matchedRoute = protectedRoutes.find((route: any) => {
            if (!route || typeof route.path !== 'string') {
                return false;
            }

            try {
                // Convertir le chemin de la route en motif regex
                const pattern = route.path
                    .replace(/:[^/]+\*/g, '.*') // Remplacer :param* par .*
                    .replace(/:[^/]+/g, '[^/]+'); // Remplacer :param par [^/]+
                return new RegExp(`^${pattern}$`).test(pathname);
            } catch (error) {
                console.error('Error matching route:', error);
                return false;
            }
        });
        
        // Si aucune route protégée ne correspond, l'accès est autorisé
        if (!matchedRoute) {
            return NextResponse.json({ hasPermission: true });
        }
        
        // Vérifier les permissions
        const allowedRoles = matchedRoute.permissions || [];
        if (allowedRoles.length === 0) {
            return NextResponse.json({ hasPermission: true });
        }
        
        // Vérifier si l'utilisateur a un rôle autorisé
        const hasPermission = userRoles.some(role => allowedRoles.includes(role));
        
        return NextResponse.json({ 
            hasPermission, 
            reason: hasPermission ? null : "insufficient_permissions" 
        });
    } catch (error: any) {
        console.error("Error checking permission:", error);
        return NextResponse.json({ 
            hasPermission: false, 
            reason: "server_error",
            error: error.message 
        }, { status: 500 });
    }
}