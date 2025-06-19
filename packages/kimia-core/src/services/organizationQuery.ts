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
        }),
        createOrganization: builder.mutation<Organization, any>({
            query: (data) => ({
                url: '/organizations',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Organizations']
        }),
        updateOrganization: builder.mutation<Organization, { id: string; data: any }>({
            query: ({ id, data }) => ({
                url: `organizations/${id}`,
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/merge-patch+json',
                },
                body: data,
            }),
            invalidatesTags: (result, error, { id }) => [{ type: 'Organization', id }],
        }),
        generateOrganizationSlug: builder.mutation<{ slug: string }, { name: string }>({
            query: (data) => ({
                url: 'organizations/generate-slug',
                method: 'POST',
                body: data,
            }),
        }),
    }),
});

export const {
    useGetOrganizationsQuery,
    useConnectOrganizationMutation,
    useConnectOrganizationBySlugMutation,
    useCreateOrganizationMutation,
    useUpdateOrganizationMutation,
    useGenerateOrganizationSlugMutation,
} = organizationQuery;