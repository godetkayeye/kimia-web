import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery, buildQueryParams} from "@/services/baseQuery.ts";

export const roleQuery = createApi({
    reducerPath: 'roleQuery',
    baseQuery,
    tagTypes: ['Roles', 'Permissions', 'Role'],
    endpoints: (builder) => ({
        getRoles:builder.query<any, { filters?: Record<string, any> }>({
            query: ({filters}) => {
                const defaultFilters = {}
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/roles?${queryParams}`
            },
            providesTags: ['Roles'],
        }),
        getPermissions: builder.query<any, void>({
            query: () => '/permissions',
            providesTags: ['Permissions'],
        }),
        createRole: builder.mutation({
            query: (data) => ({
                url: '/roles',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Roles']
        }),
        updateRole: builder.mutation({
            query: ({id, data}) => ({
                url: `/roles/${id}`,
                method: 'PATCH',
                headers: {'Content-Type': 'application/merge-patch+json'},
                body: JSON.stringify(data),
            }),
            invalidatesTags: ['Roles'],
        })
    }),
});

export const {useGetRolesQuery, useGetPermissionsQuery, useCreateRoleMutation, useUpdateRoleMutation} = roleQuery;