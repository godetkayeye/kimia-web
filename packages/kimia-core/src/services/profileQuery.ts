import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery, buildQueryParams } from "@core/services/baseQuery";
import { Permission } from '@core/types/profile';
import { Profile } from '@core/types/profile';

export const profileQuery = createApi({
    reducerPath: 'profileQuery',
    baseQuery,
    tagTypes: ['Profiles', 'Permissions'],
    endpoints: (builder) => ({
        getProfiles: builder.query<Profile[], { filters?: Record<string, any> }>({
            query: ({filters}) => {
                const defaultFilters = {}
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/profiles?${queryParams}`
            },
            providesTags: ['Profiles'],
        }),
        getPermissions: builder.query<Permission[], void>({
            query: () => '/permissions',
            providesTags: ['Permissions'],
        }),
        createProfile: builder.mutation<Profile, Partial<Profile>>({
            query: (data) => ({
                url: '/profiles',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Profiles']
        }),
        updateProfile: builder.mutation({
            query: ({id, data}) => ({
                url: `/profiles/${id}`,
                method: 'PATCH',
                headers: {'Content-Type': 'application/merge-patch+json'},
                body: JSON.stringify(data),
            }),
            invalidatesTags: ['Profiles'],
        }),
        deleteProfile: builder.mutation<void, string>({
            query: (id) => ({
                url: `/profiles/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Profiles']
        }),
    }),
});

export const {
    useGetProfilesQuery,
    useGetPermissionsQuery,
    useCreateProfileMutation,
    useUpdateProfileMutation,
    useDeleteProfileMutation,
} = profileQuery;