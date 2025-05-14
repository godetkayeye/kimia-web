import {createApi} from '@reduxjs/toolkit/query/react';
import {baseQuery, buildQueryParams} from "@core/services/baseQuery.ts";
import {Cost} from "@core/types";

export const costQuery = createApi({
    reducerPath: 'costQuery',
    baseQuery,
    tagTypes: ['Costs', 'Cost', 'CostStatistics', 'TaskStatistics', 'TaskCalendar'],
    endpoints: (builder) => ({
        getCosts: builder.query<any, { filters?: Record<string, any> }>({
            query: ({filters}) => {
                const defaultFilters = {}
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/costs?${queryParams}`
            },
            providesTags: ['Costs'],
        }),
        getCost: builder.query<Cost, string>({
            query: (id) => `/costs/${id}`,
            providesTags: ['Costs'],
        }),
        getCostTaskStatistics: builder.query({
            query: () => '/costs/statistics',
            providesTags: ['CostStatistics'],
        }),
        createCost: builder.mutation({
            query: (data) => ({
                url: '/costs',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['Costs']
        })
    }),
});

export const {
    useGetCostsQuery,
    useGetCostQuery,
    useGetCostTaskStatisticsQuery,
    useCreateCostMutation
} = costQuery;