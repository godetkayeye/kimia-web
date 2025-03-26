import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery, buildQueryParams} from "@/services/baseQuery.ts";

export const teamQuery = createApi({
    reducerPath: 'teamQuery',
    baseQuery,
    tagTypes: ['TeamUsers', 'TeamUser'],
    endpoints: (builder) => ({
        getTeamUsers: builder.query<any, { filters?: Record<string, any> }>({
            query: ({filters}) => {
                const defaultFilters = {}
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/team_users?${queryParams}`
            },
            providesTags: ['TeamUsers'],
        }),
        inviteTeamUser: builder.mutation({
            query: (data) => ({
                url: '/team_users/invite',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['TeamUsers'],
        }),
    }),
});

export const {
    useGetTeamUsersQuery,
    useInviteTeamUserMutation
} = teamQuery;