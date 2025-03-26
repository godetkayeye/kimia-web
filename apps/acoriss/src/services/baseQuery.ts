import {fetchBaseQuery} from "@reduxjs/toolkit/query/react";
import {getCookie} from "cookies-next";
import {organizationCookiesKey, tokenCookiesKey} from "@/config/constants.ts";
import {Organization} from "@/types";

export const baseQuery = fetchBaseQuery({
    baseUrl: process.env.NEXT_PUBLIC_API_ENDPOINT,
    prepareHeaders: async (headers, {getState}) => {
        const token = getCookie(tokenCookiesKey)
        const organization = getCookie(organizationCookiesKey)
        const currentOrganization = organization ? JSON.parse(organization) as Organization : undefined

        if (token)
            headers.set('Authorization', `Bearer ${token}`);

        if (currentOrganization)
            headers.set('X-Application-Token', currentOrganization.token);

        headers.set('Accept', 'application/json');

        return headers;
    },
});

export function buildQueryParams(defaultFilters: Record<string, any>, filters?: Record<string, any>) {
    const mergedFilters = {...defaultFilters, ...filters};
    return new URLSearchParams(
        Object.entries(mergedFilters).filter(([_, value]) => value !== undefined)
    ).toString();
}