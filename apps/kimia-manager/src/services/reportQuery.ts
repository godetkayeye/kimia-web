import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery, buildQueryParams} from "@core/services/baseQuery";

export const reportQuery = createApi({
    reducerPath: 'reportQuery',
    baseQuery,
    tagTypes: ['Reports', 'Report'],
    endpoints: (builder) => ({
        getReports: builder.query<any, { filters?: Record<string, any> }>({
            query: ({filters}) => {
                const defaultFilters = {'order[createdAt]': 'desc'}
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/reports?${queryParams}`
            },
            providesTags: ['Reports'],
        }),
        getReport: builder.query<any, any>({
            query: (id) => `/reports/${id}`,
            providesTags: ['Report'],
        }),
        createReport: builder.mutation({
            query: (data) => ({
                url: '/export_activities',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Reports']
        }),
        updateReport: builder.mutation({
            query: ({id, data}) => ({
                url: `/reports/${id}`,
                method: 'PATCH',
                headers: {'Content-Type': 'application/merge-patch+json'},
                body: JSON.stringify(data),
            }),
            invalidatesTags: ['Reports']
        }),
    }),
});

export const {
    useGetReportsQuery,
    useGetReportQuery,
    useCreateReportMutation,
    useUpdateReportMutation
} = reportQuery;
