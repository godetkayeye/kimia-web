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

        headers.set('Accept', 'application/json');
        headers.set('Origin', typeof window !== 'undefined' ? window.location.origin : '');
        
        if (!headers.has('Content-Type') && !headers.has('x-is-formdata')) {
            headers.set('Content-Type', 'application/json');
        }

        if (token) {
            headers.set('Authorization', `Bearer ${token}`);
        }

        if (currentOrganization && !headers.get('skipApplicationToken')) {
            headers.set('X-Application-Token', <string>currentOrganization.token);
        }

        return headers;
    }
});

export function buildQueryParams(defaultFilters: Record<string, any>, filters?: Record<string, any>) {
    const mergedFilters = {...defaultFilters, ...filters};
    return new URLSearchParams(
        Object.entries(mergedFilters).filter(([_, value]) => value !== undefined)
    ).toString();
}