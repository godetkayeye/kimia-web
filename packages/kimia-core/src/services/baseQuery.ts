import { fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { getCookie } from "cookies-next";
import { organizationCookiesKey, tokenCookiesKey } from "@core/config/constants";
import { Organization } from "@core/types/organization";

export const baseQuery = fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_ENDPOINT,
    credentials: 'include',
    prepareHeaders: async (headers, { getState }) => {
        const token = getCookie(tokenCookiesKey);
        const organization = getCookie(organizationCookiesKey);
        const currentOrganization = organization ? JSON.parse(organization) as Organization : undefined;

        // En-têtes de base
        headers.set('Accept', 'application/json');
        //headers.set('Content-Type', 'application/json');
        
        // Ajouter l'origine explicitement
        headers.set('Origin', typeof window !== 'undefined' ? window.location.origin : '');
        
        // Ajouter le token d'authentification
        if (token && !headers.get('skipAuthorizationToken')) {
            headers.set('Authorization', `Bearer ${token}`);
        }

        // Ajouter le token d'application
        if (currentOrganization && !headers.get('skipApplicationToken')) {
            headers.set('X-Application-Token', currentOrganization.token as string);
        }

        // Supprimer les en-têtes de skip
        headers.delete('skipAuthorizationToken');
        headers.delete('skipApplicationToken');

        return headers;
    },
    /*// Ajouter une fonction fetchFn personnalisée pour gérer les problèmes CORS
    fetchFn: async (input, init) => {
        // Créer une copie des en-têtes pour éviter les problèmes de mutation
        const headers = new Headers(init?.headers || {});

        // S'assurer que les en-têtes CORS sont correctement configurés
        if (!headers.has('mode')) {
            init = { ...init, mode: 'cors' };
        }

        // Ajouter des en-têtes pour le preflight
        if (typeof input === 'string' && input.includes('/api/')) {
            // Pour les requêtes OPTIONS, s'assurer que les en-têtes sont correctement configurés
            if (init?.method === 'OPTIONS') {
                headers.set('Access-Control-Request-Headers', 'authorization, x-application-token, content-type');
                init.headers = headers;
            }
        }

        // Utiliser la fonction fetch native
        return fetch(input, init);
    }*/
});

export function buildQueryParams(defaultFilters: Record<string, any>, filters?: Record<string, any>) {
    const mergedFilters = {...defaultFilters, ...filters};
    return new URLSearchParams(
        Object.entries(mergedFilters).filter(([_, value]) => value !== undefined)
    ).toString();
}