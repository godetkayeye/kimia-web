import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery, buildQueryParams } from "@core/services/baseQuery";
import { Rate, CreateRateDto, UpdateRateDto, RateFilters } from '@core/types/rate';

export const rateQuery = createApi({
    reducerPath: 'ratesQuery',
    baseQuery,
    tagTypes: ['Rates', 'Rate'],
    endpoints: (builder) => ({
        getRates: builder.query<Rate[], { filters?: RateFilters }>({
            query: ({ filters }) => {
                const defaultFilters = { 'order[createdAt]': 'desc' };
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/rates?${queryParams}`;
            },
            providesTags: (result) => 
                result
                    ? [
                        ...result.map(({ id }) => ({ type: 'Rate' as const, id })),
                        { type: 'Rates', id: 'LIST' }
                    ]
                    : [{ type: 'Rates', id: 'LIST' }],
        }),

        getRate: builder.query<Rate, string>({
            query: (id) => `/rates/${id}`,
            providesTags: (result, error, id) => [{ type: 'Rate', id }],
        }),

        createRate: builder.mutation<Rate, CreateRateDto>({
            query: (data) => ({
                url: '/rates',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: [{ type: 'Rates', id: 'LIST' }],
        }),

        updateRate: builder.mutation<Rate, { id: string; data: UpdateRateDto }>({
            query: ({ id, data }) => ({
                url: `/rates/${id}`,
                method: 'PATCH',
                headers: { 'Content-Type': 'application/merge-patch+json' },
                body: data,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'Rates', id: 'LIST' },
                { type: 'Rate', id }
            ],
        }),

        deleteRate: builder.mutation<void, string>({
            query: (id) => ({
                url: `/rates/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: [{ type: 'Rates', id: 'LIST' }],
        }),
    }),
});

export const {
    useGetRatesQuery,
    useGetRateQuery,
    useCreateRateMutation,
    useUpdateRateMutation,
    useDeleteRateMutation,
} = rateQuery;
