import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQuery, buildQueryParams } from "@core/services/baseQuery";
import { CardType } from '@core/types/card';

export const cardTypeQuery = createApi({
    reducerPath: 'cardTypeQuery',
    baseQuery,
    tagTypes: ['CardTypes', 'CardType'],
    endpoints: (builder) => ({
        getCardTypes: builder.query<CardType[], { filters?: Record<string, any> }>({
            query: ({ filters } = {}) => {
                const defaultFilters = { 'order[name]': 'asc' };
                const queryParams = buildQueryParams(defaultFilters, filters);
                return `/card_types?${queryParams}`;
            },
            providesTags: ['CardTypes'],
        }),
        getCardType: builder.query<CardType, string | number>({
            query: (id) => `/card_types/${id}`,
            providesTags: (result, error, id) => [{ type: 'CardType', id }],
        }),
        createCardType: builder.mutation<CardType, Partial<CardType>>({
            query: (data) => ({
                url: '/card_types',
                method: 'POST',
                body: data,
            }),
            invalidatesTags: ['CardTypes'],
        }),
        updateCardType: builder.mutation<CardType, { id: string | number; data: Partial<CardType> }>({
            query: ({ id, data }) => ({
                url: `/card_types/${id}`,
                method: 'PUT',
                body: data,
            }),
            invalidatesTags: (result, error, { id }) => [
                { type: 'CardType', id },
                'CardTypes',
            ],
        }),
        deleteCardType: builder.mutation<void, string | number>({
            query: (id) => ({
                url: `/card_types/${id}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['CardTypes'],
        }),
    }),
});

export const {
    useGetCardTypesQuery,
    useGetCardTypeQuery,
    useCreateCardTypeMutation,
    useUpdateCardTypeMutation,
    useDeleteCardTypeMutation,
} = cardTypeQuery;