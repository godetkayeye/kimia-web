import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery} from "@core/services/baseQuery";
import {Organization} from "@core/types/organization";

interface ConnectBySlugResponse {
    token: string;
    organization: Organization;
}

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
        connectOrganizationBySlug: builder.mutation<ConnectBySlugResponse, string>({
            query: (slug) => ({
                url: `/organizations/connect/slug/${slug}`,
                method: 'POST',
                headers: {
                    skipApplicationToken: 'true',
                    skipAuthorizationToken: 'true',
                }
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