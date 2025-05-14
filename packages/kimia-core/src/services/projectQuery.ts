import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery, buildQueryParams} from "@core/services/baseQuery.ts";

export const projectQuery = createApi({
    reducerPath: 'projectQuery',
    baseQuery,
    tagTypes: ['Projects', 'Project', 'ProjectStatistics', 'TaskStatistics', 'TaskCalendar'],
    endpoints: (builder) => ({
        getProjects: builder.query<any, { filters?: Record<string, any> }>({
            query: ({filters}) => {
                const defaultFilters = {}
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/projects?${queryParams}`
            },
            providesTags: ['Projects'],
        }),
        getProjectTaskStatistics: builder.query({
            query: () => '/projects/statistics',
            providesTags: ['ProjectStatistics'],
        }),
        createProject: builder.mutation({
            query: (data) => ({
                url: '/projects',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Projects']
        }),
        connectProject: builder.mutation({
            query: (data) => ({
                url: '/projects/connect',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Projects', 'Project', 'ProjectStatistics', 'TaskStatistics', 'TaskCalendar']
        })
    }),
});

export const {
    useGetProjectsQuery,
    useGetProjectTaskStatisticsQuery,
    useCreateProjectMutation,
    useConnectProjectMutation
} = projectQuery;