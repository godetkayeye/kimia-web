import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery, buildQueryParams} from "@core/services/baseQuery";

export const planningQuery = createApi({
    reducerPath: 'planningQuery',
    baseQuery,
    tagTypes: ['Plannings', 'Planning'],
    endpoints: (builder) => ({
        getPlannings: builder.query<any, { filters?: Record<string, any> }>({
            query: ({filters}) => {
                const defaultFilters = {'order[createdAt]': 'asc'}
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/plannings?${queryParams}`
            },
            providesTags: ['Plannings'],
        }),
        getPlanning: builder.query<any, any>({
            query: (id) => `/plannings/${id}`,
            providesTags: ['Planning'],
        }),
        createPlanning: builder.mutation({
            query: (data) => ({
                url: '/plannings',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Plannings']
        }),
        updatePlanning: builder.mutation({
            query: ({id, data}) => ({
                url: `/plannings/${id}`,
                method: 'PATCH',
                headers: {'Content-Type': 'application/merge-patch+json'},
                body: JSON.stringify(data),
            }),
            invalidatesTags: ['Plannings']
        }),
    }),
});

export const {
    useGetPlanningsQuery,
    useGetPlanningQuery,
    useCreatePlanningMutation,
    useUpdatePlanningMutation
} = planningQuery;
