import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery, buildQueryParams} from "@core/services/baseQuery";

export const presenceQuery = createApi({
    reducerPath: 'presenceQuery',
    baseQuery,
    tagTypes: ['Presences'],
    endpoints: (builder) => ({
        getPresences: builder.query<any, { filters?: Record<string, any> }>({
            query: ({filters}) => {
                const defaultFilters = {'order[checkIn]': 'desc'}
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/presences?${queryParams}`
            },
            providesTags: ['Presences'],
        }),
        createPresence: builder.mutation({
            query: (data) => ({
                url: '/presences',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Presences'],
        }),
        updatePresence: builder.mutation({
            query: ({id, data}) => ({
                url: `/presences/${id}`,
                method: 'PATCH',
                headers: {'Content-Type': 'application/merge-patch+json'},
                body: JSON.stringify(data),
            }),
            invalidatesTags: ['Presences'],
        }),
    }),
});

export const {
    useGetPresencesQuery,
    useCreatePresenceMutation,
    useUpdatePresenceMutation,
} = presenceQuery;