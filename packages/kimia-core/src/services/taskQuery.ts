import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery, buildQueryParams} from "@core/services/baseQuery.ts";
import {Task} from "@/types";

export const taskQuery = createApi({
    reducerPath: 'taskQuery',
    baseQuery,
    tagTypes: ['Tasks', 'Task', 'TaskStatistics', 'TaskCalendar', 'TaskSummary'],
    endpoints: (builder) => ({
        getTasks: builder.query<any, { filters?: Record<string, any> }>({
            query: ({filters}) => {
                const defaultFilters = {}
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/tasks?${queryParams}`
            },
            providesTags: ['Tasks'],
        }),
        getTask: builder.query<Task, string>({
            query: (id) => `/tasks/${id}`,
            providesTags: ['Task'],
        }),
        getTaskStatistics: builder.query<any, string>({
            query: (period) => `/tasks/statistics?period=${period}`,
            providesTags: ['TaskStatistics'],
        }),
        getTaskSummary: builder.query<any, void>({
            query: () => '/tasks/summary',
            providesTags: ['TaskSummary'],
        }),
        getTaskCalendar: builder.query({
            query: () => `/tasks/calendar`,
            providesTags: ['TaskCalendar'],
        }),
        createTask: builder.mutation({
            query: (data) => ({
                url: '/tasks',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Tasks', 'TaskStatistics', 'TaskSummary', 'TaskCalendar']
        }),
        updateTask: builder.mutation({
            query: ({id, data}) => ({
                url: `/tasks/${id}`,
                method: 'PUT',
                body: data,
            }),
            invalidatesTags: ['Tasks', 'Task', 'TaskStatistics', 'TaskSummary', 'TaskCalendar']
        }),
        updateTaskStatus: builder.mutation({
            query: ({id, data}: { id: number; data: { status: string | number } }) => ({
                url: `/tasks/${id}/update/status`,
                method: 'PATCH',
                headers: {'Content-Type': 'application/merge-patch+json'},
                body: JSON.stringify(data),
            }),
            invalidatesTags: ['Tasks', 'Task', 'TaskStatistics', 'TaskSummary', 'TaskCalendar']
        })
    }),
});

export const {
    useGetTasksQuery,
    useGetTaskQuery,
    useGetTaskStatisticsQuery,
    useGetTaskSummaryQuery,
    useGetTaskCalendarQuery,
    useCreateTaskMutation,
    useUpdateTaskMutation,
    useUpdateTaskStatusMutation
} = taskQuery;