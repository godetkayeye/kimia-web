import {
    BaseQueryApi,
    BaseQueryError,
    BaseQueryExtraOptions, BaseQueryMeta,
    createApi,
    QueryReturnValue
} from '@reduxjs/toolkit/query/react';
import {baseQuery, buildQueryParams} from "@/services/baseQuery";
import {Member, MemberInvitation} from "@/types/member.ts";

export const membersQuery = createApi({
    reducerPath: 'membersQuery',
    baseQuery,
    tagTypes: ['Members', 'Member', 'MemberInvitations'],
    endpoints: (builder) => ({
        // Members endpoints
        getMembers: builder.query<Member[], { filters?: Record<string, any> }>({
            query: ({filters}): any => {
                const queryParams = buildQueryParams({}, filters);
                return {
                    url: '/members',
                    method: 'GET',
                    params: queryParams,
                };
            },
            providesTags: ['Members']
        }),
        getMember: builder.query<Member, string>({
            query: (id) => `/members/${id}`,
            providesTags: ['Member'],
        }),
        getCurrentMember: builder.query<Member, void>({
            query: () => '/users/member',
            providesTags: ['Member'],
        }),
        createMember: builder.mutation({
            query: (data) => ({
                url: '/members',
                method: 'POST',
                body: data,
                formData: true, // Important pour que RTK Query ne transforme pas le FormData en JSON
            }),
            invalidatesTags: ['Members']
        }),
        updateMember: builder.mutation({
            query: ({id, data}) => ({
                url: `/members/${id}`,
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/merge-patch+json'
                },
                body: JSON.stringify(data), // Assurons-nous que les données sont bien stringifiées
            }),
            invalidatesTags: ['Members', 'Member']
        }),
        deleteMember: builder.mutation<void, string>({
            query: (id) => ({
                url: `/members/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['Members'],
        }),

    }),
});

export const {
    // Members hooks
    useGetMembersQuery,
    useGetMemberQuery,
    useGetCurrentMemberQuery,
    useCreateMemberMutation,
    useUpdateMemberMutation,
    useDeleteMemberMutation,
} = membersQuery;
