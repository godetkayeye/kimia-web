import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery, buildQueryParams} from "@core/services/baseQuery";

export const goalQuery = createApi({
    reducerPath: 'goalQuery',
    baseQuery,
    tagTypes: ['Goals', 'Goal'],
    endpoints: (builder) => ({
        getGoals: builder.query<any, { filters?: Record<string, any> }>({
            query: ({filters}) => {
                const defaultFilters = {'order[createdAt]': 'asc'}
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/goals?${queryParams}`
            },
            providesTags: ['Goals'],
        }),
        getGoal: builder.query<any, any>({
            query: (id) => `/goals/${id}`,
            providesTags: ['Goal'],
        }),
        createGoal: builder.mutation({
            query: (data) => ({
                url: '/goals',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Goals']
        }),
        updateGoal: builder.mutation({
            query: ({id, data}) => ({
                url: `/goals/${id}`,
                method: 'PATCH',
                headers: {'Content-Type': 'application/merge-patch+json'},
                body: JSON.stringify(data),
            }),
            invalidatesTags: ['Goals', 'Goal'],
        }),
    }),
});

export const {
    useGetGoalsQuery,
    useGetGoalQuery,
    useCreateGoalMutation,
    useUpdateGoalMutation
} = goalQuery;
