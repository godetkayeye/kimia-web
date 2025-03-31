import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery} from "@/services/baseQuery.ts";

export const organizationQuery = createApi({
    reducerPath: 'organizationQuery',
    baseQuery,
    tagTypes: ['Organizations', 'Organization'],
    endpoints: (builder) => ({
        getOrganizations: builder.query({
            query: () => '/organizations',
            providesTags: ['Organizations']
        }),
        connectOrganization: builder.mutation({
            query: (data) => ({
                url: '/organizations/connect',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Organization']
        }),
        connectOrganizationBySlug: builder.mutation({
            query: (data) => ({
                url: '/organizations/connect/slug',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Organization']
        })
    }),
});

export const {
    useGetOrganizationsQuery,
    useConnectOrganizationMutation,
    useConnectOrganizationBySlugMutation
} = organizationQuery;