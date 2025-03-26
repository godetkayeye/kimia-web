import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery} from "@/services/baseQuery";

export const membersQuery = createApi({
    reducerPath: 'membersQuery',
    baseQuery,
    tagTypes: ['Members', 'Member'],
    endpoints: (builder) => ({
        getMembers: builder.query({
            query: (params) => ({
                url: '/members',
                method: 'GET',
                params,
            }),
        }),
        getMember: builder.query<any, string>({
            query: (id) => `/members/${id}`,
            providesTags: ['Member'],
        }),
        getCurrentMember: builder.query({
            query: () => '/users/member',
            providesTags: ['Member'],
        }),
        createMember: builder.mutation({
            query: (data) => ({
                url: '/members',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Members'],
        }),
        deleteMember: builder.mutation({
            query: (id) => ({
                url: `/members/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Members'],
        }),
    }),
});

export const {
    useGetMembersQuery,
    useGetMemberQuery,
    useGetCurrentMemberQuery,
    useCreateMemberMutation,
    useDeleteMemberMutation,
} = membersQuery;
